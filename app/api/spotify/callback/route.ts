// ONE-TIME SETUP HELPER (only works in local development).
// Spotify redirects here after you approve access; this page shows your refresh token.
import { NextResponse, type NextRequest } from 'next/server';
import { basicAuth, REDIRECT_URI } from '../../../lib/spotify';

export async function GET(req: NextRequest) {
  if (process.env.NODE_ENV === 'production') {
    return new NextResponse('Not found', { status: 404 });
  }
  const code = req.nextUrl.searchParams.get('code');
  if (!code) return new NextResponse('Missing ?code from Spotify.', { status: 400 });

  const res = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basicAuth()}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ grant_type: 'authorization_code', code, redirect_uri: REDIRECT_URI }),
  });
  const json = (await res.json()) as { refresh_token?: string; error_description?: string };

  if (!json.refresh_token) {
    return new NextResponse(`Spotify error: ${json.error_description ?? 'unknown'}`, { status: 400 });
  }
  return new NextResponse(
    `Success! Add this line to .env.local (and to your Vercel environment variables):\n\nSPOTIFY_REFRESH_TOKEN=${json.refresh_token}\n\nThen restart the dev server.`,
    { headers: { 'Content-Type': 'text/plain' } }
  );
}
