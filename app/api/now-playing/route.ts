import { NextResponse } from 'next/server';
import { getNowPlaying, spotifyConfigured } from '../../lib/spotify';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!spotifyConfigured()) {
    return NextResponse.json({ connected: false, track: null });
  }
  try {
    const track = await getNowPlaying();
    return NextResponse.json(
      { connected: true, track },
      // short shared cache so many visitors don't hammer Spotify
      { headers: { 'Cache-Control': 'public, s-maxage=15, stale-while-revalidate=30' } }
    );
  } catch {
    return NextResponse.json({ connected: true, track: null });
  }
}
