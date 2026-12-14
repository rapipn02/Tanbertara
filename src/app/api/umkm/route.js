import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { isSafeOptionalAssetPath, INVALID_URL_MESSAGE } from '@/lib/validators';

export async function GET(request) {
  try {
    const umkm = await prisma.umkm.findMany();
    return NextResponse.json(umkm);
  } catch (error) {
    console.error('Error fetching umkm:', error);
    return NextResponse.json({ error: 'Failed to fetch umkm' }, { status: 500 });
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

    if (!data.nama || !data.kategori || !data.deskripsi) {
      return NextResponse.json({ error: 'nama, kategori, dan deskripsi wajib diisi' }, { status: 400 });
    }

    let id = data.id || data.nama.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const existing = await prisma.umkm.findUnique({ where: { id } });
    if (existing) {
      id = `${id}-${Date.now()}`;
    }

    const newItem = await prisma.umkm.create({
      data: {
        id,
        nama: data.nama,
        kategori: data.kategori,
        pemilik: data.pemilik,
        kontak: data.kontak,
        harga: data.harga,
        gambar: data.gambar || '/images/default.jpg',
        deskripsi: data.deskripsi,
        unggulan: Boolean(data.unggulan),
        qris: Boolean(data.qris)
      }
    });

    return NextResponse.json({ success: true, data: newItem }, { status: 201 });
  } catch (error) {
    console.error('Error creating umkm:', error);
    return NextResponse.json({ error: 'Failed to create umkm' }, { status: 500 });
  }
}
