import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export async function GET(request) {
  try {
    const profile = await prisma.profile.findUnique({ where: { id: 1 } });
    const perangkat = await prisma.perangkatNagari.findMany({
      orderBy: [{ level: 'asc' }, { urutan: 'asc' }],
    });

    if (!profile) {
      return NextResponse.json({ error: 'Profile belum diatur' }, { status: 404 });
    }

    return NextResponse.json({
      sejarah: {
        judul: profile.sejarahJudul,
        subJudul: profile.sejarahSubJudul,
        paragraf1: profile.sejarahParagraf1,
        paragraf2: profile.sejarahParagraf2,
        kutipan: profile.sejarahKutipan,
      },
      visi_misi: {
        visi: profile.visi,
        misi: profile.misi,
      },
      perangkat_nagari: perangkat,
    });
  } catch (error) {
    console.error('Error fetching profile:', error);
    return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 });
  }
}

export async function PUT(request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const data = await request.json();

    const updated = await prisma.profile.upsert({
      where: { id: 1 },
      update: {
        sejarahJudul: data.sejarahJudul,
        sejarahSubJudul: data.sejarahSubJudul,
        sejarahParagraf1: data.sejarahParagraf1,
        sejarahParagraf2: data.sejarahParagraf2,
        sejarahKutipan: data.sejarahKutipan,
        visi: data.visi,
        misi: data.misi,
      },
      create: {
        id: 1,
        sejarahJudul: data.sejarahJudul,
        sejarahSubJudul: data.sejarahSubJudul,
        sejarahParagraf1: data.sejarahParagraf1,
        sejarahParagraf2: data.sejarahParagraf2,
        sejarahKutipan: data.sejarahKutipan,
        visi: data.visi,
        misi: data.misi,
      },
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error('Error updating profile:', error);
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
  }
}
