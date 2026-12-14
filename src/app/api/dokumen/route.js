import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { isSafeOptionalAssetPath, INVALID_URL_MESSAGE } from '@/lib/validators';

export async function GET(request) {
  try {
    const dokumen = await prisma.dokumen.findMany({ orderBy: { tanggal: 'desc' } });
    return NextResponse.json(dokumen);
  } catch (error) {
    console.error('Error fetching dokumen:', error);
    return NextResponse.json({ error: 'Failed to fetch dokumen' }, { status: 500 });
  }
}

export async function POST(request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const data = await request.json();

    if (!isSafeOptionalAssetPath(data.fileUrl)) {
      return NextResponse.json({ error: INVALID_URL_MESSAGE }, { status: 400 });
    }

    if (!data.nama || !data.kategori || !data.fileUrl || !data.format || !data.ukuran) {
      return NextResponse.json({ error: 'nama, kategori, dan berkas wajib diisi' }, { status: 400 });
    }

    const newItem = await prisma.dokumen.create({
      data: {
        nama: data.nama,
        kategori: data.kategori,
        fileUrl: data.fileUrl,
        format: data.format,
        ukuran: data.ukuran,
      }
    });

    return NextResponse.json({ success: true, data: newItem }, { status: 201 });
  } catch (error) {
    console.error('Error creating dokumen:', error);
    return NextResponse.json({ error: 'Failed to create dokumen' }, { status: 500 });
  }
}
