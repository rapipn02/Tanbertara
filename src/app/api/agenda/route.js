import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { isSafeOptionalAssetPath, INVALID_URL_MESSAGE } from '@/lib/validators';
import { getAgendaDisplayFields } from '@/lib/dateFormat';

function withDisplayFields(item) {
  const { hari, tglAngka, bulan } = getAgendaDisplayFields(item.tanggal);
  const now = new Date();
  const todayUTC = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const status = new Date(item.tanggal) >= todayUTC ? 'Akan Datang' : 'Selesai';
  return { ...item, hari, tglAngka, bulan, status };
}

export async function GET(request) {
  try {
    const agenda = await prisma.agenda.findMany({ orderBy: { tanggal: 'asc' } });
    return NextResponse.json(agenda.map(withDisplayFields));
  } catch (error) {
    console.error('Error fetching agenda:', error);
    return NextResponse.json({ error: 'Failed to fetch agenda' }, { status: 500 });
  }
}

export async function POST(request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const data = await request.json();

    if (!isSafeOptionalAssetPath(data.gambar)) {
      return NextResponse.json({ error: INVALID_URL_MESSAGE }, { status: 400 });
    }

    if (!data.judul || !data.tanggal || !data.lokasi || !data.deskripsi) {
      return NextResponse.json({ error: 'judul, tanggal, lokasi, dan deskripsi wajib diisi' }, { status: 400 });
    }

    const newItem = await prisma.agenda.create({
      data: {
        judul: data.judul,
        kategori: data.kategori || 'Kegiatan',
        tanggal: new Date(data.tanggal),
        waktu: data.waktu || null,
        lokasi: data.lokasi,
        deskripsi: data.deskripsi,
        gambar: data.gambar || '/images/default.jpg',
      }
    });

    return NextResponse.json({ success: true, data: newItem }, { status: 201 });
  } catch (error) {
    console.error('Error creating agenda:', error);
    return NextResponse.json({ error: 'Failed to create agenda' }, { status: 500 });
  }
}
