import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { isSafeOptionalAssetPath, INVALID_URL_MESSAGE } from '@/lib/validators';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const item = await prisma.dokumen.findUnique({ where: { id: parseInt(id, 10) } });

    if (!item) {
      return NextResponse.json({ error: 'Dokumen not found' }, { status: 404 });
    }

    return NextResponse.json(item);
  } catch (error) {
    console.error('Error fetching dokumen item:', error);
    return NextResponse.json({ error: 'Failed to fetch dokumen item' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    const data = await request.json();

    if (!isSafeOptionalAssetPath(data.fileUrl)) {
      return NextResponse.json({ error: INVALID_URL_MESSAGE }, { status: 400 });
    }

    const updated = await prisma.dokumen.update({
      where: { id: parseInt(id, 10) },
      data: {
        nama: data.nama,
        kategori: data.kategori,
        fileUrl: data.fileUrl,
        format: data.format,
        ukuran: data.ukuran,
      }
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Dokumen not found' }, { status: 404 });
    }
    console.error('Error updating dokumen:', error);
    return NextResponse.json({ error: 'Failed to update dokumen' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    await prisma.dokumen.delete({ where: { id: parseInt(id, 10) } });
    return NextResponse.json({ success: true, message: 'Dokumen deleted' });
  } catch (error) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Dokumen not found' }, { status: 404 });
    }
    console.error('Error deleting dokumen:', error);
    return NextResponse.json({ error: 'Failed to delete dokumen' }, { status: 500 });
  }
}
