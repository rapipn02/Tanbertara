import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { isSafeOptionalAssetPath, INVALID_URL_MESSAGE } from '@/lib/validators';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const item = await prisma.perangkatNagari.findUnique({ where: { id } });

    if (!item) {
      return NextResponse.json({ error: 'Perangkat not found' }, { status: 404 });
    }

    return NextResponse.json(item);
  } catch (error) {
    console.error('Error fetching perangkat item:', error);
    return NextResponse.json({ error: 'Failed to fetch perangkat item' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    const data = await request.json();

    if (!isSafeOptionalAssetPath(data.foto)) {
      return NextResponse.json({ error: INVALID_URL_MESSAGE }, { status: 400 });
    }

    const updated = await prisma.perangkatNagari.update({
      where: { id },
      data: {
        nama: data.nama,
        jabatan: data.jabatan,
        level: parseInt(data.level, 10),
        foto: data.foto || null,
        sambutan: data.sambutan || null,
        urutan: parseInt(data.urutan, 10) || 0,
        parentId: data.parentId || null,
      }
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Perangkat not found' }, { status: 404 });
    }
    console.error('Error updating perangkat:', error);
    return NextResponse.json({ error: 'Failed to update perangkat' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await params;

    const children = await prisma.perangkatNagari.findMany({ where: { parentId: id } });
    if (children.length > 0) {
      const names = children.map(c => c.nama).join(', ');
      return NextResponse.json({
        error: `Tidak dapat menghapus: ${children.length} staf (${names}) masih terhubung sebagai atasan. Pindahkan atau hapus staf tersebut terlebih dahulu.`
      }, { status: 400 });
    }

    await prisma.perangkatNagari.delete({ where: { id } });
    return NextResponse.json({ success: true, message: 'Perangkat deleted' });
  } catch (error) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Perangkat not found' }, { status: 404 });
    }
    console.error('Error deleting perangkat:', error);
    return NextResponse.json({ error: 'Failed to delete perangkat' }, { status: 500 });
  }
}
