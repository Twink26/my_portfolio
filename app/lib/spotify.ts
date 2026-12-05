// Server-only Spotify helpers. Needs these env vars (see .env.example):
//   SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN

const TOKEN_URL = 'https://accounts.spotify.com/api/token';
const NOW_PLAYING_URL = 'https://api.spotify.com/v1/me/player/currently-playing';
export const REDIRECT_URI = 'http://127.0.0.1:3000/api/spotify/callback';
const RECENT_URL = 'https://api.spotify.com/v1/me/player/recently-played?limit=1';

export type Track = {
  isPlaying: boolean;
  title: string;
  artist: string;
  album: string;
  albumArt: string | null;
  url: string;
  playedAt?: string;
};

export function spotifyConfigured() {
  return Boolean(
    process.env.SPOTIFY_CLIENT_ID && process.env.SPOTIFY_CLIENT_SECRET && process.env.SPOTIFY_REFRESH_TOKEN
  );
}

export function basicAuth() {
  return Buffer.from(`${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`).toString('base64');
}

async function getAccessToken(): Promise<string | null> {
  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basicAuth()}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: process.env.SPOTIFY_REFRESH_TOKEN ?? '',
    }),
    cache: 'no-store',
  });
  if (!res.ok) return null;
  const json = (await res.json()) as { access_token?: string };
  return json.access_token ?? null;
}

type SpotifyTrack = {
  name: string;
  artists: { name: string }[];
  album: { name: string; images: { url: string }[] };
  external_urls: { spotify: string };
};

function toTrack(t: SpotifyTrack, isPlaying: boolean, playedAt?: string): Track {
  return {
    isPlaying,
    title: t.name,
    artist: t.artists.map((a) => a.name).join(', '),
    album: t.album.name,
    albumArt: t.album.images[1]?.url ?? t.album.images[0]?.url ?? null,
    url: t.external_urls.spotify,
    playedAt,
  };
}

/** Current track if something is playing, otherwise the last played track. */
export async function getNowPlaying(): Promise<Track | null> {
  if (!spotifyConfigured()) return null;
  const token = await getAccessToken();
  if (!token) return null;
  const headers = { Authorization: `Bearer ${token}` };

  const now = await fetch(NOW_PLAYING_URL, { headers, cache: 'no-store' });
  if (now.status === 200) {
    const json = (await now.json()) as { is_playing: boolean; item: SpotifyTrack | null; currently_playing_type: string };
    if (json.item && json.currently_playing_type === 'track') {
      return toTrack(json.item, json.is_playing);
    }
  }

  const recent = await fetch(RECENT_URL, { headers, cache: 'no-store' });
  if (recent.ok) {
    const json = (await recent.json()) as { items: { track: SpotifyTrack; played_at: string }[] };
    const last = json.items[0];
    if (last) return toTrack(last.track, false, last.played_at);
  }
  return null;
}
