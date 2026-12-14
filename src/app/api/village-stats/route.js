import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export async function GET(request) {
  try {
    const stats = await prisma.villageStats.findUnique({ where: { id: 1 } });

    if (!stats) {
      return NextResponse.json({ error: 'Village stats belum diatur' }, { status: 404 });
    }

    return NextResponse.json(stats);
  } catch (error) {
    console.error('Error fetching village stats:', error);
    return NextResponse.json({ error: 'Failed to fetch village stats' }, { status: 500 });
  }
}

export async function PUT(request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const data = await request.json();

    const payload = {
      totalPenduduk: parseInt(data.totalPenduduk, 10) || 0,
      totalKK: parseInt(data.totalKK, 10) || 0,
      pendudukLaki: parseInt(data.pendudukLaki, 10) || 0,
      pendudukPerempuan: parseInt(data.pendudukPerempuan, 10) || 0,
      luasWilayah: data.luasWilayah,
      batasUtara: data.batasUtara,
      batasSelatan: data.batasSelatan,
      batasBarat: data.batasBarat,
      batasTimur: data.batasTimur,
    };

    const updated = await prisma.villageStats.upsert({
      where: { id: 1 },
      update: payload,
      create: { id: 1, ...payload },
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error('Error updating village stats:', error);
    return NextResponse.json({ error: 'Failed to update village stats' }, { status: 500 });
  }
}
