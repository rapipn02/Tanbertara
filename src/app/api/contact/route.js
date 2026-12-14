import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { getClientIp, hit } from '@/lib/ratelimit';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Satu-satunya endpoint yang menulis ke database tanpa login. Tanpa batas,
// siapa pun bisa mengisi tabel pesan sampai disk penuh.
const MAX_PER_IP = 3;
const WINDOW_MS = 60 * 60 * 1000; // 3 pesan per jam per IP

const LIMITS = { nama: 100, email: 150, subjek: 200, pesan: 5000 };

export async function POST(request) {
  const ip = getClientIp(request);

  if (ip) {
    const attempt = hit(`contact:${ip}`, MAX_PER_IP, WINDOW_MS);
    if (!attempt.allowed) {
      return NextResponse.json(
        { error: 'Terlalu banyak pesan terkirim. Coba lagi nanti.' },
        { status: 429, headers: { 'Retry-After': String(attempt.retryAfterSec) } }
      );
    }
  }

  try {
    const data = await request.json();

    // Umpan bot: kolom ini disembunyikan dari mata pengguna, jadi hanya skrip
    // otomatis yang mengisinya. Balas seolah berhasil supaya bot tidak
    // mencoba-coba lagi, tapi jangan simpan apa pun.
    if (data.website) {
      console.warn('[CONTACT_BOT]', new Date().toISOString(), ip || '-');
      return NextResponse.json({ success: true, message: 'Pesan berhasil dikirim' }, { status: 201 });
    }

    if (!data.nama || !data.email || !data.pesan) {
      return NextResponse.json({ error: 'Nama, email, dan pesan wajib diisi' }, { status: 400 });
    }

    if (!EMAIL_RE.test(data.email)) {
      return NextResponse.json({ error: 'Format email tidak valid' }, { status: 400 });
    }

    for (const [field, max] of Object.entries(LIMITS)) {
      const value = data[field];
      if (typeof value === 'string' && value.length > max) {
        return NextResponse.json(
          { error: `Isian ${field} terlalu panjang (maksimal ${max} karakter)` },
          { status: 400 }
        );
      }
    }

    await prisma.contactMessage.create({
      data: {
        nama: data.nama,
        email: data.email,
        subjek: data.subjek || null,
        pesan: data.pesan,
      }
    });

    // Jangan kembalikan isi barisnya — pengirim anonim tidak perlu tahu id
    // maupun stempel waktu yang tersimpan.
    return NextResponse.json({ success: true, message: 'Pesan berhasil dikirim' }, { status: 201 });
  } catch (error) {
    console.error('Error creating contact message:', error);
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
  }
}

export async function GET(request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: 'desc' } });
    return NextResponse.json(messages);
  } catch (error) {
    console.error('Error fetching contact messages:', error);
    return NextResponse.json({ error: 'Failed to fetch messages' }, { status: 500 });
  }
}
