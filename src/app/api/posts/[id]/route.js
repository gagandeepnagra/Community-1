import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const post = await prisma.post.findUnique({
      where: { id: parseInt(id) },
      include: {
        author: {
          select: { id: true, name: true, initials: true },
          include: { venture: { select: { name: true } } },
        },
        replies: {
          where: { parentId: null },
          include: {
            author: {
              select: { id: true, name: true, initials: true },
              include: { venture: { select: { name: true } } },
            },
            children: {
              include: {
                author: {
                  select: { id: true, name: true, initials: true },
                  include: { venture: { select: { name: true } } },
                },
              },
              orderBy: { createdAt: 'asc' },
            },
          },
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    return NextResponse.json({
      post: {
        ...post,
        tags: JSON.parse(post.tags || '[]'),
        authorCompany: post.author?.venture?.name || '',
        authorAvatar: post.author?.initials || '??',
      },
    });
  } catch (error) {
    console.error('Post GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(request, { params }) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const { id } = await params;
    const { action } = await request.json();

    if (action === 'like') {
      await prisma.post.update({
        where: { id: parseInt(id) },
        data: { likes: { increment: 1 } },
      });
    } else if (action === 'resolve') {
      await prisma.post.update({
        where: { id: parseInt(id) },
        data: { isResolved: true },
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Post PATCH error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
