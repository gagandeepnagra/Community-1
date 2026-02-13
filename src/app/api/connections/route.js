import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';

export async function GET(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const connections = await prisma.connection.findMany({
      where: {
        OR: [{ senderId: user.id }, { receiverId: user.id }],
      },
      include: {
        sender: {
          select: { id: true, name: true, initials: true },
          include: { venture: { select: { name: true } } },
        },
        receiver: {
          select: { id: true, name: true, initials: true },
          include: { venture: { select: { name: true } } },
        },
      },
      orderBy: { updatedAt: 'desc' },
    });

    const mapped = connections.map(c => {
      const other = c.senderId === user.id ? c.receiver : c.sender;
      return {
        id: c.id,
        status: c.status,
        createdAt: c.createdAt,
        updatedAt: c.updatedAt,
        user: {
          id: other.id,
          name: other.name,
          initials: other.initials,
          company: other.venture?.name || '',
        },
      };
    });

    return NextResponse.json({ connections: mapped });
  } catch (error) {
    console.error('Connections GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const { receiverId } = await request.json();

    const existing = await prisma.connection.findFirst({
      where: {
        OR: [
          { senderId: user.id, receiverId: parseInt(receiverId) },
          { senderId: parseInt(receiverId), receiverId: user.id },
        ],
      },
    });

    if (existing) {
      return NextResponse.json({ error: 'Connection already exists' }, { status: 409 });
    }

    const connection = await prisma.connection.create({
      data: {
        senderId: user.id,
        receiverId: parseInt(receiverId),
        status: 'pending',
      },
    });

    return NextResponse.json({ connection });
  } catch (error) {
    console.error('Connection POST error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
