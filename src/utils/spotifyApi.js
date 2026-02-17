const CLIENT_ID = import.meta.env.VITE_SPOTIFY_CLIENT_ID;
const REDIRECT_URI = import.meta.env.VITE_SPOTIFY_REDIRECT_URI || 'http://127.0.0.1:5173/callback';
const SCOPES = [
  'user-read-private',
  'user-read-email',
  'playlist-modify-public',
  'playlist-modify-private',
].join(' ');

// PKCE helpers
function generateRandomString(length) {
  const array = new Uint8Array(length);
  crypto.getRandomValues(array);
  return Array.from(array, b => b.toString(16).padStart(2, '0')).join('').slice(0, length);
}

async function sha256(plain) {
  const encoder = new TextEncoder();
  const data = encoder.encode(plain);
  return crypto.subtle.digest('SHA-256', data);
}

function base64urlencode(buffer) {
  return btoa(String.fromCharCode(...new Uint8Array(buffer)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

export async function redirectToSpotifyAuth() {
  const codeVerifier = generateRandomString(64);
  const hashed = await sha256(codeVerifier);
  const codeChallenge = base64urlencode(hashed);

  sessionStorage.setItem('spotify_code_verifier', codeVerifier);

  const params = new URLSearchParams({
    response_type: 'code',
    client_id: CLIENT_ID,
    scope: SCOPES,
    redirect_uri: REDIRECT_URI,
    code_challenge_method: 'S256',
    code_challenge: codeChallenge,
  });

  window.location.href = `https://accounts.spotify.com/authorize?${params}`;
}

export async function exchangeCode(code) {
  const codeVerifier = sessionStorage.getItem('spotify_code_verifier');
  if (!codeVerifier) throw new Error('No code verifier found');

  const res = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: REDIRECT_URI,
      client_id: CLIENT_ID,
      code_verifier: codeVerifier,
    }),
  });

  if (!res.ok) throw new Error('Token exchange failed');
  const data = await res.json();

  const tokenData = {
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    expires_at: Date.now() + data.expires_in * 1000,
  };

  localStorage.setItem('spotify_token', JSON.stringify(tokenData));
  sessionStorage.removeItem('spotify_code_verifier');
  return tokenData;
}

export function getToken() {
  const raw = localStorage.getItem('spotify_token');
  if (!raw) return null;
  const data = JSON.parse(raw);
  if (Date.now() > data.expires_at - 60000) {
    return tryRefresh(data);
  }
  return data.access_token;
}

async function tryRefresh(tokenData) {
  if (!tokenData.refresh_token) return null;
  try {
    const res = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'refresh_token',
        refresh_token: tokenData.refresh_token,
        client_id: CLIENT_ID,
      }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const newToken = {
      access_token: data.access_token,
      refresh_token: data.refresh_token || tokenData.refresh_token,
      expires_at: Date.now() + data.expires_in * 1000,
    };
    localStorage.setItem('spotify_token', JSON.stringify(newToken));
    return newToken.access_token;
  } catch {
    return null;
  }
}

export async function getValidToken() {
  const raw = localStorage.getItem('spotify_token');
  if (!raw) return null;
  const data = JSON.parse(raw);
  if (Date.now() > data.expires_at - 60000) {
    return await tryRefresh(data);
  }
  return data.access_token;
}

async function spotifyFetch(endpoint, token, options = {}) {
  const headers = {
    Authorization: `Bearer ${token}`,
    ...options.headers,
  };
  // Only set Content-Type for requests with a body (POST, PUT, etc.)
  if (options.body) {
    headers['Content-Type'] = 'application/json';
  }
  const res = await fetch(`https://api.spotify.com/v1${endpoint}`, {
    ...options,
    headers,
  });
  if (res.status === 401) {
    localStorage.removeItem('spotify_token');
    window.location.href = '/';
    return null;
  }
  if (!res.ok) throw new Error(`Spotify API error: ${res.status}`);
  return res.json();
}

export async function searchTracks(query, token, limit = 30) {
  // Spotify caps search limit at 10 for newer developer apps.
  // To get more results, we paginate with multiple requests using offset.
  const pageSize = 10;
  const pages = Math.ceil(Math.min(limit, 50) / pageSize);
  let allItems = [];

  for (let i = 0; i < pages; i++) {
    const params = new URLSearchParams({
      q: query,
      type: 'track',
      limit: pageSize,
      offset: i * pageSize,
    });
    const result = await spotifyFetch(`/search?${params}`, token);
    const items = result?.tracks?.items || [];
    allItems = allItems.concat(items);
    if (items.length < pageSize) break; // No more results
  }

  return { tracks: { items: allItems } };
}

// NOTE: /v1/audio-features and /v1/recommendations were deprecated by Spotify
// in November 2024 for new apps. We use search-based workarounds instead.

export async function getCurrentUser(token) {
  return spotifyFetch('/me', token);
}

export async function createPlaylist(userId, name, description, token) {
  return spotifyFetch(`/users/${userId}/playlists`, token, {
    method: 'POST',
    body: JSON.stringify({ name, description, public: false }),
  });
}

export async function addTracksToPlaylist(playlistId, uris, token) {
  // Batch in groups of 100
  for (let i = 0; i < uris.length; i += 100) {
    await spotifyFetch(`/playlists/${playlistId}/tracks`, token, {
      method: 'POST',
      body: JSON.stringify({ uris: uris.slice(i, i + 100) }),
    });
  }
}

export function logout() {
  localStorage.removeItem('spotify_token');
  window.location.href = '/';
}

export function isLoggedIn() {
  const raw = localStorage.getItem('spotify_token');
  if (!raw) return false;
  try {
    const data = JSON.parse(raw);
    return Date.now() < data.expires_at;
  } catch {
    return false;
  }
}
