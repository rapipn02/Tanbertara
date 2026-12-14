import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { isSafeOptionalAssetPath, INVALID_URL_MESSAGE } from '@/lib/validators';

export async function GET(request) {
  try {
    const potentials = await prisma.potential.findMany();
    return NextResponse.json(potentials);
  } catch (error) {
    console.error('Error fetching potentials:', error);
    return NextResponse.json({ error: 'Failed to fetch potentials' }, { status: 500 });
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

    if (!data.judul || !data.kategori || !data.deskripsi) {
      return NextResponse.json({ error: 'judul, kategori, dan deskripsi wajib diisi' }, { status: 400 });
    }

    let id = data.id || data.judul.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const existing = await prisma.potential.findUnique({ where: { id } });
    if (existing) {
      id = `${id}-${Date.now()}`;
    }

    const newItem = await prisma.potential.create({
      data: {
        id,
        kategori: data.kategori,
        judul: data.judul,
        deskripsi: data.deskripsi,
        gambar: data.gambar || '/images/default.jpg'
      }
    });

    return NextResponse.json({ success: true, data: newItem }, { status: 201 });
  } catch (error) {
    console.error('Error creating potential:', error);
    return NextResponse.json({ error: 'Failed to create potential' }, { status: 500 });
  }
}
