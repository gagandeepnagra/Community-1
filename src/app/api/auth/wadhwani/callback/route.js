import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { signToken, hashPassword } from '@/lib/auth';
import {
  exchangeWadhwaniCode,
  getWadhwaniUserProfile,
  mapWadhwaniUserToCommunityUser,
} from '@/lib/wadhwani-integration';

/**
 * Handle OAuth callback from Wadhwani Liftoff.ai
 * GET /api/auth/wadhwani/callback?code=xxx&state=xxx
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get('code');

    if (!code) {
      return NextResponse.redirect(new URL('/login?error=no_code', request.url));
    }

    // Exchange code for tokens
    const tokenData = await exchangeWadhwaniCode(code);
    if (!tokenData.access_token) {
      return NextResponse.redirect(new URL('/login?error=token_failed', request.url));
    }

    // Fetch user profile from Wadhwani
    const wadhwaniProfile = await getWadhwaniUserProfile(tokenData.access_token);
    const communityUser = mapWadhwaniUserToCommunityUser(wadhwaniProfile);

    // Find or create user in our database
    let user = await prisma.user.findFirst({
      where: {
        OR: [
          ...(communityUser.email ? [{ email: communityUser.email }] : []),
          ...(communityUser.mobile ? [{ mobile: communityUser.mobile }] : []),
        ],
      },
    });

    if (!user) {
      // Create new user from Wadhwani profile
      const username = communityUser.email?.split('@')[0] ||
        communityUser.name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 20);
      const initials = communityUser.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

      user = await prisma.user.create({
        data: {
          username,
          password: await hashPassword(Math.random().toString(36)),
          name: communityUser.name,
          email: communityUser.email || null,
          mobile: communityUser.mobile || null,
          initials,
          title: communityUser.title,
          bio: communityUser.bio,
          linkedin: communityUser.linkedin,
          ...(communityUser.venture ? {
            venture: {
              create: {
                name: communityUser.venture.name,
                tagline: communityUser.venture.tagline,
                stage: communityUser.venture.stage,
                founded: communityUser.venture.founded,
                hq: communityUser.venture.hq,
                regions: communityUser.venture.hq,
                category: communityUser.venture.category,
                tags: JSON.stringify([communityUser.venture.category]),
                seeking: JSON.stringify([]),
                offering: JSON.stringify([]),
                founder: communityUser.name,
                teamSize: communityUser.venture.teamSize,
              },
            },
          } : {}),
        },
      });
    }

    // Sign JWT token for our platform
    const token = signToken({ userId: user.id, username: user.username });

    const response = NextResponse.redirect(new URL('/community', request.url));
    response.cookies.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    });

    // Store Wadhwani access token for sync operations
    if (tokenData.access_token) {
      response.cookies.set('wadhwani_token', tokenData.access_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60, // 1 hour
        path: '/',
      });
    }

    return response;
  } catch (error) {
    console.error('Wadhwani callback error:', error);
    return NextResponse.redirect(new URL('/login?error=callback_failed', request.url));
  }
}
