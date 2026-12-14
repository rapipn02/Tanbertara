import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export async function GET(request) {
  try {
    const jorong = await prisma.jorong.findMany({ orderBy: { urutan: 'asc' } });
    return NextResponse.json(jorong);
  } catch (error) {
    console.error('Error fetching jorong:', error);
    return NextResponse.json({ error: 'Failed to fetch jorong' }, { status: 500 });
  }
}

export async function POST(request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const data = await request.json();

    if (!data.nama || !data.deskripsi || !data.luasan) {
      return NextResponse.json({ error: 'nama, deskripsi, dan luasan wajib diisi' }, { status: 400 });
    }

    let id = data.id || data.nama.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const existing = await prisma.jorong.findUnique({ where: { id } });
    if (existing) {
      id = `${id}-${Date.now()}`;
    }

    const newItem = await prisma.jorong.create({
      data: {
        id,
        nama: data.nama,
        deskripsi: data.deskripsi,
        luasan: data.luasan,
        luasArea: parseFloat(data.luasArea) || 0,
        status: data.status || '',
        urutan: parseInt(data.urutan, 10) || 0,
      }
    });

    return NextResponse.json({ success: true, data: newItem }, { status: 201 });
  } catch (error) {
    console.error('Error creating jorong:', error);
    return NextResponse.json({ error: 'Failed to create jorong' }, { status: 500 });
  }
}
