import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';

export async function POST(request, { params }) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const { id } = await params;
    const { content, parentId } = await request.json();

    if (!content) {
      return NextResponse.json({ error: 'Content is required' }, { status: 400 });
    }

    const reply = await prisma.reply.create({
      data: {
        authorId: user.id,
        postId: parseInt(id),
        content,
        parentId: parentId ? parseInt(parentId) : null,
      },
      include: {
        author: {
          select: { id: true, name: true, initials: true },
          include: { venture: { select: { name: true } } },
        },
      },
    });

    return NextResponse.json({ reply });
  } catch (error) {
    console.error('Reply POST error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
