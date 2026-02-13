import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';

export async function GET(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const sessions = await prisma.session.findMany({
      where: {
        OR: [{ hostId: user.id }, { guestId: user.id }],
      },
      include: {
        host: {
          select: { id: true, name: true, initials: true },
        },
        guest: {
          select: { id: true, name: true, initials: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    const mapped = sessions.map(s => {
      const other = s.hostId === user.id ? s.guest : s.host;
      return {
        ...s,
        withUser: other,
      };
    });

    return NextResponse.json({ sessions: mapped });
  } catch (error) {
    console.error('Sessions GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const { title, guestId, date, time, duration } = await request.json();

    const session = await prisma.session.create({
      data: {
        hostId: user.id,
        guestId: parseInt(guestId),
        title,
        date,
        time,
        duration: duration || '30 mins',
      },
    });

    return NextResponse.json({ session });
  } catch (error) {
    console.error('Session POST error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
