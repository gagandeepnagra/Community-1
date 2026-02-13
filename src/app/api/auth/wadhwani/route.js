import { NextResponse } from 'next/server';
import { getWadhwaniLoginUrl, isWadhwaniConfigured } from '@/lib/wadhwani-integration';

/**
 * Redirect to Wadhwani Liftoff.ai SSO login
 * GET /api/auth/wadhwani
 */
export async function GET() {
  if (!isWadhwaniConfigured()) {
    return NextResponse.json(
      {
        error: 'Wadhwani integration not configured',
        message: 'Set WADHWANI_CLIENT_ID and WADHWANI_CLIENT_SECRET environment variables',
      },
      { status: 503 }
    );
  }

  const state = Math.random().toString(36).substring(7);
  const loginUrl = getWadhwaniLoginUrl(state);

  return NextResponse.redirect(loginUrl);
}
