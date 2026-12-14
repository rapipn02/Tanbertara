import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const tahun = searchParams.get('tahun');

    const rows = await prisma.danaTransparansi.findMany({
      where: tahun ? { tahun: parseInt(tahun, 10) } : undefined,
      orderBy: [{ tahun: 'desc' }, { urutan: 'asc' }],
    });

    return NextResponse.json(rows);
  } catch (error) {
    console.error('Error fetching dana transparansi:', error);
    return NextResponse.json({ error: 'Failed to fetch dana transparansi' }, { status: 500 });
  }
}

export async function POST(request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const data = await request.json();

    if (!data.tahun || !data.kategori || data.anggaran === undefined) {
      return NextResponse.json({ error: 'tahun, kategori, dan anggaran wajib diisi' }, { status: 400 });
    }

    const newItem = await prisma.danaTransparansi.create({
      data: {
        tahun: parseInt(data.tahun, 10),
        kategori: data.kategori,
        anggaran: parseFloat(data.anggaran) || 0,
        realisasi: parseFloat(data.realisasi) || 0,
        keterangan: data.keterangan || null,
        urutan: parseInt(data.urutan, 10) || 0,
      }
    });

    return NextResponse.json({ success: true, data: newItem }, { status: 201 });
  } catch (error) {
    console.error('Error creating dana transparansi:', error);
    return NextResponse.json({ error: 'Failed to create dana transparansi' }, { status: 500 });
  }
}
