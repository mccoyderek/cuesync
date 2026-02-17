const API_KEY = import.meta.env.VITE_GETSONGBPM_API_KEY;
const BASE_URL = 'https://api.getsongbpm.com';

// Map GetSongBPM key strings (e.g., "Em", "C", "Ab") to our numeric format
// Key: 0=C, 1=C#, 2=D, ..., 11=B. Mode: 1=major, 0=minor.
const KEY_MAP = {
  'C': { key: 0, mode: 1 }, 'Cm': { key: 0, mode: 0 },
  'C#': { key: 1, mode: 1 }, 'C#m': { key: 1, mode: 0 },
  'Db': { key: 1, mode: 1 }, 'Dbm': { key: 1, mode: 0 },
  'D': { key: 2, mode: 1 }, 'Dm': { key: 2, mode: 0 },
  'D#': { key: 3, mode: 1 }, 'D#m': { key: 3, mode: 0 },
  'Eb': { key: 3, mode: 1 }, 'Ebm': { key: 3, mode: 0 },
  'E': { key: 4, mode: 1 }, 'Em': { key: 4, mode: 0 },
  'F': { key: 5, mode: 1 }, 'Fm': { key: 5, mode: 0 },
  'F#': { key: 6, mode: 1 }, 'F#m': { key: 6, mode: 0 },
  'Gb': { key: 6, mode: 1 }, 'Gbm': { key: 6, mode: 0 },
  'G': { key: 7, mode: 1 }, 'Gm': { key: 7, mode: 0 },
  'G#': { key: 8, mode: 1 }, 'G#m': { key: 8, mode: 0 },
  'Ab': { key: 8, mode: 1 }, 'Abm': { key: 8, mode: 0 },
  'A': { key: 9, mode: 1 }, 'Am': { key: 9, mode: 0 },
  'A#': { key: 10, mode: 1 }, 'A#m': { key: 10, mode: 0 },
  'Bb': { key: 10, mode: 1 }, 'Bbm': { key: 10, mode: 0 },
  'B': { key: 11, mode: 1 }, 'Bm': { key: 11, mode: 0 },
};

export function parseKeyString(keyStr) {
  if (!keyStr) return null;
  const trimmed = keyStr.trim();
  return KEY_MAP[trimmed] || null;
}

// In-memory cache to avoid redundant API calls
const cache = new Map();

function cacheKey(title, artist) {
  return `${title.toLowerCase().trim()}|${artist.toLowerCase().trim()}`;
}

// Search for a song and return its BPM and key
export async function lookupSongBpm(title, artist) {
  if (!API_KEY) return null;

  const ck = cacheKey(title, artist);
  if (cache.has(ck)) return cache.get(ck);

  try {
    const query = `${title} ${artist}`.trim();
    const params = new URLSearchParams({
      api_key: API_KEY,
      type: 'song',
      lookup: query,
    });

    const res = await fetch(`${BASE_URL}/search/?${params}`);
    if (!res.ok) return null;

    const data = await res.json();
    const results = data?.search || [];
    if (results.length === 0) {
      cache.set(ck, null);
      return null;
    }

    // Get the first result's song ID and fetch full details
    const songId = results[0]?.id;
    if (!songId) {
      cache.set(ck, null);
      return null;
    }

    const detailParams = new URLSearchParams({
      api_key: API_KEY,
      id: songId,
    });

    const detailRes = await fetch(`${BASE_URL}/song/?${detailParams}`);
    if (!detailRes.ok) {
      cache.set(ck, null);
      return null;
    }

    const detailData = await detailRes.json();
    const song = detailData?.song;
    if (!song) {
      cache.set(ck, null);
      return null;
    }

    const parsed = parseKeyString(song.key_of);
    const result = {
      tempo: song.tempo ? parseInt(song.tempo, 10) : null,
      key: parsed?.key ?? null,
      mode: parsed?.mode ?? null,
      keyString: song.key_of || null,
      openKey: song.open_key || null,
    };

    cache.set(ck, result);
    return result;
  } catch (err) {
    console.warn('GetSongBPM lookup failed:', err.message);
    cache.set(ck, null);
    return null;
  }
}

// Batch lookup for multiple tracks — runs concurrently with throttling
export async function enrichTracksWithBpm(tracks, concurrency = 3) {
  if (!API_KEY || tracks.length === 0) return tracks;

  const enriched = [...tracks];
  const queue = tracks.map((track, idx) => ({ track, idx }));
  const inFlight = [];

  async function processOne({ track, idx }) {
    // Use first artist name only
    const artistName = track.artist?.split(',')[0]?.trim() || '';
    const data = await lookupSongBpm(track.name, artistName);

    if (data) {
      enriched[idx] = {
        ...enriched[idx],
        audioFeatures: {
          key: data.key,
          mode: data.mode,
          tempo: data.tempo,
          keyString: data.keyString,
        },
      };
    }
  }

  // Process in batches to respect rate limits
  for (let i = 0; i < queue.length; i += concurrency) {
    const batch = queue.slice(i, i + concurrency);
    await Promise.all(batch.map(processOne));
  }

  return enriched;
}

export function isConfigured() {
  return !!API_KEY;
}
