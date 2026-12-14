import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { isSafeOptionalAssetPath, INVALID_URL_MESSAGE } from '@/lib/validators';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const item = await prisma.agenda.findUnique({ where: { id: parseInt(id, 10) } });

    if (!item) {
      return NextResponse.json({ error: 'Agenda not found' }, { status: 404 });
    }

    return NextResponse.json(item);
  } catch (error) {
    console.error('Error fetching agenda item:', error);
    return NextResponse.json({ error: 'Failed to fetch agenda item' }, { status: 500 });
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

    const updated = await prisma.agenda.update({
      where: { id: parseInt(id, 10) },
      data: {
        judul: data.judul,
        kategori: data.kategori,
        tanggal: new Date(data.tanggal),
        waktu: data.waktu || null,
        lokasi: data.lokasi,
        deskripsi: data.deskripsi,
        gambar: data.gambar || '/images/default.jpg',
      }
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Agenda not found' }, { status: 404 });
    }
    console.error('Error updating agenda:', error);
    return NextResponse.json({ error: 'Failed to update agenda' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    await prisma.agenda.delete({ where: { id: parseInt(id, 10) } });
    return NextResponse.json({ success: true, message: 'Agenda deleted' });
  } catch (error) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Agenda not found' }, { status: 404 });
    }
    console.error('Error deleting agenda:', error);
    return NextResponse.json({ error: 'Failed to delete agenda' }, { status: 500 });
  }
}
