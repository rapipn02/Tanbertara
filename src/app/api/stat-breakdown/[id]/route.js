import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export async function PUT(request, { params }) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    const data = await request.json();

    const updated = await prisma.statBreakdown.update({
      where: { id: parseInt(id, 10) },
      data: {
        kelompok: data.kelompok,
        nama: data.nama,
        jumlah: parseInt(data.jumlah, 10) || 0,
        urutan: parseInt(data.urutan, 10) || 0,
      }
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Stat breakdown not found' }, { status: 404 });
    }
    console.error('Error updating stat breakdown:', error);
    return NextResponse.json({ error: 'Failed to update stat breakdown' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    await prisma.statBreakdown.delete({ where: { id: parseInt(id, 10) } });
    return NextResponse.json({ success: true, message: 'Stat breakdown deleted' });
  } catch (error) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Stat breakdown not found' }, { status: 404 });
    }
    console.error('Error deleting stat breakdown:', error);
    return NextResponse.json({ error: 'Failed to delete stat breakdown' }, { status: 500 });
  }
}
