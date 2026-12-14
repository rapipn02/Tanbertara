import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { isSafeOptionalAssetPath, INVALID_URL_MESSAGE } from '@/lib/validators';

export async function GET(request) {
  try {
    const news = await prisma.news.findMany({
      orderBy: { tanggal: 'desc' }
    });
    return NextResponse.json(news);
  } catch (error) {
    console.error('Error fetching news:', error);
    return NextResponse.json({ error: 'Failed to fetch news' }, { status: 500 });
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

    if (!data.judul || !data.ringkasan || !data.tanggal) {
      return NextResponse.json({ error: 'judul, ringkasan, dan tanggal wajib diisi' }, { status: 400 });
    }

    // Slug selalu diturunkan dari judul. Sebelumnya `data.id` dari pemanggil
    // dipakai apa adanya, sehingga alamat publik /news/<apa-saja> bisa dibuat
    // bebas — jalur klasik untuk menanam halaman spam.
    let id = data.judul
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '')
      .slice(0, 80) || 'berita';

    const existing = await prisma.news.findUnique({ where: { id } });
    if (existing) {
      id = `${id}-${Date.now()}`;
    }

    const newArticle = await prisma.news.create({
      data: {
        id,
        judul: data.judul,
        ringkasan: data.ringkasan,
        tanggal: data.tanggal,
        gambar: data.gambar || '/images/default.jpg',
        penulis: data.penulis || 'Admin',
        konten: data.konten
      }
    });

    return NextResponse.json({ success: true, data: newArticle }, { status: 201 });
  } catch (error) {
    console.error('Error creating news:', error);
    return NextResponse.json({ error: 'Failed to create news' }, { status: 500 });
  }
}
