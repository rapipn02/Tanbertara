import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { isSafeOptionalAssetPath, INVALID_URL_MESSAGE } from '@/lib/validators';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const item = await prisma.potential.findUnique({ where: { id } });

    if (!item) {
      return NextResponse.json({ error: 'Potential not found' }, { status: 404 });
    }

    return NextResponse.json(item);
  } catch (error) {
    console.error('Error fetching potential:', error);
    return NextResponse.json({ error: 'Failed to fetch potential' }, { status: 500 });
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

    const updated = await prisma.potential.update({
      where: { id },
      data: {
        kategori: data.kategori,
        judul: data.judul,
        deskripsi: data.deskripsi,
        gambar: data.gambar
      }
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Potential not found' }, { status: 404 });
    }
    console.error('Error updating potential:', error);
    return NextResponse.json({ error: 'Failed to update potential' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    await prisma.potential.delete({ where: { id } });
    return NextResponse.json({ success: true, message: 'Potential deleted' });
  } catch (error) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Potential not found' }, { status: 404 });
    }
    console.error('Error deleting potential:', error);
    return NextResponse.json({ error: 'Failed to delete potential' }, { status: 500 });
  }
}
