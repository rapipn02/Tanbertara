import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { isSafeOptionalAssetPath, INVALID_URL_MESSAGE } from '@/lib/validators';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const item = await prisma.gallery.findUnique({ where: { id: parseInt(id, 10) } });

    if (!item) {
      return NextResponse.json({ error: 'Gallery item not found' }, { status: 404 });
    }

    return NextResponse.json(item);
  } catch (error) {
    console.error('Error fetching gallery item:', error);
    return NextResponse.json({ error: 'Failed to fetch gallery item' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    const data = await request.json();

    if (!isSafeOptionalAssetPath(data.url)) {
      return NextResponse.json({ error: INVALID_URL_MESSAGE }, { status: 400 });
    }

    const updated = await prisma.gallery.update({
      where: { id: parseInt(id, 10) },
      data: {
        url: data.url,
        caption: data.caption || null,
        jorong: data.jorong || null,
        description: data.description || null,
      }
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Gallery item not found' }, { status: 404 });
    }
    console.error('Error updating gallery item:', error);
    return NextResponse.json({ error: 'Failed to update gallery item' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    await prisma.gallery.delete({ where: { id: parseInt(id, 10) } });
    return NextResponse.json({ success: true, message: 'Gallery item deleted' });
  } catch (error) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Gallery item not found' }, { status: 404 });
    }
    console.error('Error deleting gallery item:', error);
    return NextResponse.json({ error: 'Failed to delete gallery item' }, { status: 500 });
  }
}
