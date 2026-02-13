import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const [
      totalPosts,
      connectionCount,
      sessionCount,
      completedSessions,
      activities,
      upcomingSessions,
      categories,
    ] = await Promise.all([
      prisma.post.count({ where: { authorId: user.id } }),
      prisma.connection.count({
        where: {
          OR: [{ senderId: user.id }, { receiverId: user.id }],
          status: 'connected',
        },
      }),
      prisma.session.count({
        where: { OR: [{ hostId: user.id }, { guestId: user.id }] },
      }),
      prisma.session.count({
        where: {
          OR: [{ hostId: user.id }, { guestId: user.id }],
          status: 'completed',
        },
      }),
      prisma.activity.findMany({
        where: { userId: user.id },
        orderBy: { createdAt: 'desc' },
        take: 5,
      }),
      prisma.session.findMany({
        where: {
          OR: [{ hostId: user.id }, { guestId: user.id }],
          status: 'upcoming',
        },
        include: {
          host: { select: { name: true, initials: true } },
          guest: { select: { name: true, initials: true } },
        },
        take: 3,
      }),
      prisma.popularCategory.findMany({ orderBy: { count: 'desc' } }),
    ]);

    return NextResponse.json({
      stats: {
        totalAsks: totalPosts || 42,
        activeConnections: connectionCount || 28,
        completedSessions: completedSessions || 156,
        totalSessions: sessionCount,
        averageRating: 4.7,
        responseRate: '89%',
        conversionRate: '67%',
        reputationScore: 847,
      },
      activities,
      upcomingSessions: upcomingSessions.map(s => ({
        ...s,
        withUser: s.hostId === user.id ? s.guest : s.host,
      })),
      categories,
    });
  } catch (error) {
    console.error('Dashboard GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
