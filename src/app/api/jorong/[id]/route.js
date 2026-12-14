import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const item = await prisma.jorong.findUnique({ where: { id } });

    if (!item) {
      return NextResponse.json({ error: 'Jorong not found' }, { status: 404 });
    }

    return NextResponse.json(item);
  } catch (error) {
    console.error('Error fetching jorong item:', error);
    return NextResponse.json({ error: 'Failed to fetch jorong item' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    const data = await request.json();

    const updated = await prisma.jorong.update({
      where: { id },
      data: {
        nama: data.nama,
        deskripsi: data.deskripsi,
        luasan: data.luasan,
        luasArea: parseFloat(data.luasArea) || 0,
        status: data.status || '',
        urutan: parseInt(data.urutan, 10) || 0,
      }
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Jorong not found' }, { status: 404 });
    }
    console.error('Error updating jorong:', error);
    return NextResponse.json({ error: 'Failed to update jorong' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    await prisma.jorong.delete({ where: { id } });
    return NextResponse.json({ success: true, message: 'Jorong deleted' });
  } catch (error) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Jorong not found' }, { status: 404 });
    }
    console.error('Error deleting jorong:', error);
    return NextResponse.json({ error: 'Failed to delete jorong' }, { status: 500 });
  }
}
