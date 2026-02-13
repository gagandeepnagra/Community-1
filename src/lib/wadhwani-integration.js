/**
 * Wadhwani Foundation Liftoff.ai Integration Module
 *
 * This module provides integration points for connecting the Community Platform
 * with the existing Wadhwani Foundation Liftoff.ai platform (https://wadhwaniliftoff.ai).
 *
 * Integration capabilities:
 * 1. SSO/OAuth - Single Sign-On with Liftoff.ai accounts
 * 2. User Profile Sync - Sync user profiles between platforms
 * 3. Event/Webhook handlers - React to events from the main platform
 * 4. API Bridge - Proxy requests to Liftoff.ai APIs
 * 5. Embed Mode - Run the community as an embedded widget
 */

// Configuration - Set these in environment variables
const WADHWANI_CONFIG = {
  baseUrl: process.env.WADHWANI_BASE_URL || 'https://wadhwaniliftoff.ai',
  apiUrl: process.env.WADHWANI_API_URL || 'https://wadhwaniliftoff.ai/api',
  clientId: process.env.WADHWANI_CLIENT_ID || '',
  clientSecret: process.env.WADHWANI_CLIENT_SECRET || '',
  redirectUri: process.env.WADHWANI_REDIRECT_URI || 'http://localhost:3000/api/auth/wadhwani/callback',
  webhookSecret: process.env.WADHWANI_WEBHOOK_SECRET || '',
};

/**
 * SSO Integration - Redirect user to Wadhwani Liftoff.ai for authentication
 */
export function getWadhwaniLoginUrl(state = '') {
  const params = new URLSearchParams({
    client_id: WADHWANI_CONFIG.clientId,
    redirect_uri: WADHWANI_CONFIG.redirectUri,
    response_type: 'code',
    scope: 'openid profile email',
    state,
  });
  return `${WADHWANI_CONFIG.baseUrl}/oauth/authorize?${params}`;
}

/**
 * Exchange authorization code for access token
 */
export async function exchangeWadhwaniCode(code) {
  const response = await fetch(`${WADHWANI_CONFIG.apiUrl}/oauth/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      grant_type: 'authorization_code',
      code,
      client_id: WADHWANI_CONFIG.clientId,
      client_secret: WADHWANI_CONFIG.clientSecret,
      redirect_uri: WADHWANI_CONFIG.redirectUri,
    }),
  });
  return response.json();
}

/**
 * Fetch user profile from Wadhwani platform
 */
export async function getWadhwaniUserProfile(accessToken) {
  const response = await fetch(`${WADHWANI_CONFIG.apiUrl}/v1/user/profile`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  return response.json();
}

/**
 * Sync community user profile to Wadhwani platform
 */
export async function syncProfileToWadhwani(accessToken, profileData) {
  const response = await fetch(`${WADHWANI_CONFIG.apiUrl}/v1/community/profile`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({
      venture_name: profileData.ventureName,
      stage: profileData.stage,
      category: profileData.category,
      seeking: profileData.seeking,
      offering: profileData.offering,
      community_stats: {
        posts_count: profileData.postsCount,
        connections_count: profileData.connectionsCount,
        reputation_score: profileData.reputationScore,
      },
    }),
  });
  return response.json();
}

/**
 * Map Wadhwani user profile to community platform user format
 */
export function mapWadhwaniUserToCommunityUser(wadhwaniProfile) {
  return {
    name: wadhwaniProfile.full_name || wadhwaniProfile.name || '',
    email: wadhwaniProfile.email || '',
    mobile: wadhwaniProfile.phone || wadhwaniProfile.mobile || '',
    title: wadhwaniProfile.designation || '',
    bio: wadhwaniProfile.about || '',
    linkedin: wadhwaniProfile.linkedin_url || '',
    venture: wadhwaniProfile.business ? {
      name: wadhwaniProfile.business.name || '',
      tagline: wadhwaniProfile.business.description || '',
      stage: wadhwaniProfile.business.stage || 'Idea',
      founded: wadhwaniProfile.business.year_founded || new Date().getFullYear(),
      hq: wadhwaniProfile.business.city || '',
      category: wadhwaniProfile.business.industry || 'Other',
      teamSize: wadhwaniProfile.business.team_size || 1,
    } : null,
  };
}

/**
 * Verify webhook signature from Wadhwani platform
 */
export function verifyWadhwaniWebhook(payload, signature) {
  if (!WADHWANI_CONFIG.webhookSecret) return false;
  const crypto = require('crypto');
  const expectedSignature = crypto
    .createHmac('sha256', WADHWANI_CONFIG.webhookSecret)
    .update(JSON.stringify(payload))
    .digest('hex');
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  );
}

/**
 * Send community events to Wadhwani platform
 */
export async function notifyWadhwaniEvent(eventType, eventData, accessToken) {
  if (!WADHWANI_CONFIG.clientId) return null; // Skip if not configured

  const response = await fetch(`${WADHWANI_CONFIG.apiUrl}/v1/community/events`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({
      event_type: eventType,
      data: eventData,
      timestamp: new Date().toISOString(),
      source: 'community_platform',
    }),
  });
  return response.json();
}

/**
 * Check if Wadhwani integration is configured
 */
export function isWadhwaniConfigured() {
  return !!(WADHWANI_CONFIG.clientId && WADHWANI_CONFIG.clientSecret);
}

export { WADHWANI_CONFIG };
