import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { isSafeOptionalAssetPath, INVALID_URL_MESSAGE } from '@/lib/validators';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const item = await prisma.umkm.findUnique({ where: { id } });

    if (!item) {
      return NextResponse.json({ error: 'UMKM not found' }, { status: 404 });
    }

    return NextResponse.json(item);
  } catch (error) {
    console.error('Error fetching UMKM:', error);
    return NextResponse.json({ error: 'Failed to fetch UMKM' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    const data = await request.json();

    if (!isSafeOptionalAssetPath(data.gambar)) {
      return NextResponse.json({ error: INVALID_URL_MESSAGE }, { status: 400 });
    }

    const updated = await prisma.umkm.update({
      where: { id },
      data: {
        nama: data.nama,
        kategori: data.kategori,
        pemilik: data.pemilik,
        kontak: data.kontak,
        harga: data.harga,
        gambar: data.gambar,
        deskripsi: data.deskripsi,
        unggulan: Boolean(data.unggulan),
        qris: Boolean(data.qris)
      }
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'UMKM not found' }, { status: 404 });
    }
    console.error('Error updating UMKM:', error);
    return NextResponse.json({ error: 'Failed to update UMKM' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    await prisma.umkm.delete({ where: { id } });
    return NextResponse.json({ success: true, message: 'UMKM deleted' });
  } catch (error) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'UMKM not found' }, { status: 404 });
    }
    console.error('Error deleting UMKM:', error);
    return NextResponse.json({ error: 'Failed to delete UMKM' }, { status: 500 });
  }
}
