import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export async function PUT(request, { params }) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    const data = await request.json();

    const updated = await prisma.danaTransparansi.update({
      where: { id: parseInt(id, 10) },
      data: {
        tahun: parseInt(data.tahun, 10),
        kategori: data.kategori,
        anggaran: parseFloat(data.anggaran) || 0,
        realisasi: parseFloat(data.realisasi) || 0,
        keterangan: data.keterangan || null,
        urutan: parseInt(data.urutan, 10) || 0,
      }
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Data dana transparansi tidak ditemukan' }, { status: 404 });
    }
    console.error('Error updating dana transparansi:', error);
    return NextResponse.json({ error: 'Failed to update dana transparansi' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    await prisma.danaTransparansi.delete({ where: { id: parseInt(id, 10) } });
    return NextResponse.json({ success: true, message: 'Dana transparansi deleted' });
  } catch (error) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Data dana transparansi tidak ditemukan' }, { status: 404 });
    }
    console.error('Error deleting dana transparansi:', error);
    return NextResponse.json({ error: 'Failed to delete dana transparansi' }, { status: 500 });
  }
}
