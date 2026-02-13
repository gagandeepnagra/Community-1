import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const category = searchParams.get('category') || 'all';

    const where = {};

    if (search) {
      where.OR = [
        { name: { contains: search } },
        { tagline: { contains: search } },
      ];
    }

    if (category !== 'all') {
      where.category = { contains: category };
    }

    const ventures = await prisma.venture.findMany({
      where,
      include: {
        user: {
          select: { id: true, name: true, initials: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    const parsed = ventures.map(v => ({
      ...v,
      tags: JSON.parse(v.tags || '[]'),
      seeking: JSON.parse(v.seeking || '[]'),
      offering: JSON.parse(v.offering || '[]'),
      keyMetrics: v.keyMetrics ? JSON.parse(v.keyMetrics) : null,
    }));

    return NextResponse.json({ ventures: parsed });
  } catch (error) {
    console.error('Ventures GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
