// ONE-TIME SETUP HELPER (only works in local development).
// Visit http://127.0.0.1:3000/api/spotify/login to connect your Spotify account
// and get the refresh token for SPOTIFY_REFRESH_TOKEN.
import { NextResponse } from 'next/server';

import { REDIRECT_URI } from '../../../lib/spotify';

export async function GET() {
  if (process.env.NODE_ENV === 'production') {
    return new NextResponse('Not found', { status: 404 });
  }
  if (!process.env.SPOTIFY_CLIENT_ID) {
    return new NextResponse('Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in .env.local first.', { status: 400 });
  }
  const params = new URLSearchParams({
    response_type: 'code',
    client_id: process.env.SPOTIFY_CLIENT_ID,
    scope: 'user-read-currently-playing user-read-recently-played',
    redirect_uri: REDIRECT_URI,
  });
  return NextResponse.redirect(`https://accounts.spotify.com/authorize?${params}`);
}
