import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category') || 'all';
    const sort = searchParams.get('sort') || 'recent';

    const where = {};
    if (category !== 'all') {
      where.category = category;
    }

    const orderBy = sort === 'popular' ? { likes: 'desc' } : { createdAt: 'desc' };

    const posts = await prisma.post.findMany({
      where,
      include: {
        author: {
          select: { id: true, name: true, initials: true },
          include: { venture: { select: { name: true } } },
        },
        _count: { select: { replies: true } },
      },
      orderBy,
    });

    const parsed = posts.map(p => ({
      ...p,
      tags: JSON.parse(p.tags || '[]'),
      authorCompany: p.author?.venture?.name || '',
      authorAvatar: p.author?.initials || '??',
      repliesCount: p._count.replies,
    }));

    return NextResponse.json({ posts: parsed });
  } catch (error) {
    console.error('Posts GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const { title, content, category, tags } = await request.json();

    if (!title || !content || !category) {
      return NextResponse.json({ error: 'Title, content, and category are required' }, { status: 400 });
    }

    const tagArray = tags
      ? tags.split(',').map(t => t.trim()).filter(Boolean)
      : [];

    const post = await prisma.post.create({
      data: {
        authorId: user.id,
        title,
        content,
        category,
        tags: JSON.stringify(tagArray),
      },
      include: {
        author: {
          select: { id: true, name: true, initials: true },
          include: { venture: { select: { name: true } } },
        },
      },
    });

    return NextResponse.json({
      post: {
        ...post,
        tags: tagArray,
        authorCompany: post.author?.venture?.name || '',
        authorAvatar: post.author?.initials || '??',
        repliesCount: 0,
      },
    });
  } catch (error) {
    console.error('Posts POST error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
