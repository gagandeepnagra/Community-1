import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { comparePassword, signToken } from '@/lib/auth';

export async function POST(request) {
  try {
    const { username, password, mobile } = await request.json();

    let user;

    if (username && password) {
      user = await prisma.user.findUnique({ where: { username } });
      if (!user) {
        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
      }
      const isValid = await comparePassword(password, user.password);
      if (!isValid) {
        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
      }
    } else if (mobile) {
      user = await prisma.user.findUnique({ where: { mobile } });
      if (!user) {
        return NextResponse.json({ error: 'No account found with this mobile number' }, { status: 401 });
      }
    } else {
      return NextResponse.json({ error: 'Username/password or mobile required' }, { status: 400 });
    }

    const token = signToken({ userId: user.id, username: user.username });

    const response = NextResponse.json({
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        initials: user.initials,
        email: user.email,
      },
    });

    response.cookies.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
