import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const kelompok = searchParams.get('kelompok');

    const rows = await prisma.statBreakdown.findMany({
      where: kelompok ? { kelompok } : undefined,
      orderBy: { urutan: 'asc' },
    });

    return NextResponse.json(rows);
  } catch (error) {
    console.error('Error fetching stat breakdown:', error);
    return NextResponse.json({ error: 'Failed to fetch stat breakdown' }, { status: 500 });
  }
}

export async function POST(request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const data = await request.json();

    if (!data.kelompok || !data.nama || data.jumlah === undefined) {
      return NextResponse.json({ error: 'kelompok, nama, dan jumlah wajib diisi' }, { status: 400 });
    }

    const newItem = await prisma.statBreakdown.create({
      data: {
        kelompok: data.kelompok,
        nama: data.nama,
        jumlah: parseInt(data.jumlah, 10) || 0,
        urutan: parseInt(data.urutan, 10) || 0,
      }
    });

    return NextResponse.json({ success: true, data: newItem }, { status: 201 });
  } catch (error) {
    console.error('Error creating stat breakdown:', error);
    return NextResponse.json({ error: 'Failed to create stat breakdown' }, { status: 500 });
  }
}
