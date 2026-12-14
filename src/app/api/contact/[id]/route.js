import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export async function PATCH(request, { params }) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    const data = await request.json();

    const updated = await prisma.contactMessage.update({
      where: { id: parseInt(id, 10) },
      data: { isRead: Boolean(data.isRead) },
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Message not found' }, { status: 404 });
    }
    console.error('Error updating contact message:', error);
    return NextResponse.json({ error: 'Failed to update message' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    await prisma.contactMessage.delete({ where: { id: parseInt(id, 10) } });
    return NextResponse.json({ success: true, message: 'Message deleted' });
  } catch (error) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Message not found' }, { status: 404 });
    }
    console.error('Error deleting contact message:', error);
    return NextResponse.json({ error: 'Failed to delete message' }, { status: 500 });
  }
}
