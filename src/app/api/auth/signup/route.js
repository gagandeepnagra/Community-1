import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { hashPassword, signToken } from '@/lib/auth';

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      mobile,
      founderName,
      role,
      email,
      linkedin,
      bio,
      ventureName,
      tagline,
      founded,
      hq,
      category,
      stage,
      arr,
      customers,
      teamSize,
      problemSolved,
      solution,
      seeking1,
      seeking2,
      seeking3,
      offering1,
      offering2,
      offering3,
    } = body;

    // Check if user already exists
    const existing = await prisma.user.findFirst({
      where: { OR: [{ mobile }, ...(email ? [{ email }] : [])] },
    });
    if (existing) {
      return NextResponse.json({ error: 'Account already exists with this mobile or email' }, { status: 409 });
    }

    const username = founderName.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 20);
    const initials = founderName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    const password = await hashPassword('wfglobal'); // Default password for new signups

    const seeking = [seeking1, seeking2, seeking3].filter(Boolean);
    const offering = [offering1, offering2, offering3].filter(Boolean);

    const user = await prisma.user.create({
      data: {
        username,
        password,
        mobile,
        email: email || null,
        name: founderName,
        initials,
        title: role,
        bio,
        linkedin,
        venture: {
          create: {
            name: ventureName,
            tagline: tagline || '',
            stage: stage || 'Idea',
            founded: parseInt(founded) || new Date().getFullYear(),
            hq: hq || '',
            regions: hq || '',
            category: category || 'Other',
            tags: JSON.stringify([category || 'Startup']),
            arr: arr || null,
            customers: parseInt(customers) || 0,
            teamSize: parseInt(teamSize) || 1,
            seeking: JSON.stringify(seeking),
            offering: JSON.stringify(offering),
            founder: founderName,
            problemSolved,
            solution,
          },
        },
      },
      include: { venture: true },
    });

    const token = signToken({ userId: user.id, username: user.username });

    const response = NextResponse.json({
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        initials: user.initials,
      },
    });

    response.cookies.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
