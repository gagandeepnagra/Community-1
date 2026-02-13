import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const venture = await prisma.venture.findUnique({
      where: { id: parseInt(id) },
      include: {
        user: {
          select: { id: true, name: true, initials: true, title: true, bio: true },
        },
      },
    });

    if (!venture) {
      return NextResponse.json({ error: 'Venture not found' }, { status: 404 });
    }

    const parsed = {
      ...venture,
      tags: JSON.parse(venture.tags || '[]'),
      seeking: JSON.parse(venture.seeking || '[]'),
      offering: JSON.parse(venture.offering || '[]'),
      keyMetrics: venture.keyMetrics ? JSON.parse(venture.keyMetrics) : null,
    };

    return NextResponse.json({ venture: parsed });
  } catch (error) {
    console.error('Venture GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
