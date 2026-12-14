import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { isSafeOptionalAssetPath, INVALID_URL_MESSAGE } from '@/lib/validators';

export async function GET(request) {
  try {
    const perangkat = await prisma.perangkatNagari.findMany({
      orderBy: [{ level: 'asc' }, { urutan: 'asc' }],
    });
    return NextResponse.json(perangkat);
  } catch (error) {
    console.error('Error fetching perangkat:', error);
    return NextResponse.json({ error: 'Failed to fetch perangkat' }, { status: 500 });
  }
}

export async function POST(request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const data = await request.json();

    if (!isSafeOptionalAssetPath(data.foto)) {
      return NextResponse.json({ error: INVALID_URL_MESSAGE }, { status: 400 });
    }

    if (!data.nama || !data.jabatan || !data.level) {
      return NextResponse.json({ error: 'nama, jabatan, dan level wajib diisi' }, { status: 400 });
    }

    let id = data.nama.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const existing = await prisma.perangkatNagari.findUnique({ where: { id } });
    if (existing) {
      id = `${id}-${Date.now()}`;
    }

    const newItem = await prisma.perangkatNagari.create({
      data: {
        id,
        nama: data.nama,
        jabatan: data.jabatan,
        level: parseInt(data.level, 10),
        foto: data.foto || null,
        sambutan: data.sambutan || null,
        urutan: parseInt(data.urutan, 10) || 0,
        parentId: data.parentId || null,
      }
    });

    return NextResponse.json({ success: true, data: newItem }, { status: 201 });
  } catch (error) {
    console.error('Error creating perangkat:', error);
    return NextResponse.json({ error: 'Failed to create perangkat' }, { status: 500 });
  }
}
