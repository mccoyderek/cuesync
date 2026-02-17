import { useState, useCallback, useRef } from 'react';
import { searchTracks } from '../utils/spotifyApi';
import { mapSpotifyGenres } from '../utils/genreMapping';
import { estimateMoodsFromContext } from '../utils/moodDerivation';
import { enrichTracksWithBpm, isConfigured as isBpmConfigured } from '../utils/getSongBpmApi';

// Genre-to-search-keyword map for building smart queries
const GENRE_SEARCH_TERMS = {
  'Cinematic': 'soundtrack cinematic',
  'Indie': 'indie',
  'Electronic': 'electronic',
  'Classical': 'classical',
  'Acoustic': 'acoustic',
  'R&B/Soul': 'r&b soul',
  'Pop': 'pop',
  'Hip-Hop': 'hip hop rap',
  'Jazz': 'jazz',
  'Ambient': 'ambient',
  'Rock': 'rock',
  'Folk': 'folk',
  'Trap': 'trap',
  'Lo-Fi': 'lo-fi chill',
  'World': 'world music',
};

const MOOD_SEARCH_TERMS = {
  'Romantic': 'love romantic',
  'Euphoric': 'happy euphoria',
  'Melancholic': 'sad melancholy',
  'Triumphant': 'epic victory',
  'Intimate': 'intimate close',
  'Energetic': 'energy power',
  'Dreamy': 'dream ethereal',
  'Dramatic': 'dramatic intense',
  'Peaceful': 'peaceful calm',
  'Nostalgic': 'memories nostalgia',
  'Tense': 'tension suspense',
  'Playful': 'fun playful',
  'Aggressive': 'aggressive hard',
  'Uplifting': 'hope uplifting',
  'Mysterious': 'mystery dark',
};

function buildSearchQuery(filters) {
  const parts = [];

  // Add genre search terms (up to 2)
  if (filters.genres?.length > 0) {
    const terms = filters.genres
      .slice(0, 2)
      .map(g => GENRE_SEARCH_TERMS[g])
      .filter(Boolean);
    if (terms.length > 0) parts.push(terms[0]);
  }

  // Add mood search term (first one)
  if (filters.moods?.length > 0) {
    const term = MOOD_SEARCH_TERMS[filters.moods[0]];
    if (term) parts.push(term.split(' ')[0]);
  }

  // Add year hint for modern music
  if (filters.yearRange?.[0] >= 2015) {
    parts.push('new');
  }

  return parts.filter(Boolean).join(' ') || 'popular music';
}

function normalizeTrack(track, artistGenres) {
  const genres = mapSpotifyGenres(artistGenres);
  const moods = estimateMoodsFromContext(track.name, genres);
  const year = track.album?.release_date ? parseInt(track.album.release_date.slice(0, 4)) : null;

  return {
    id: track.id,
    uri: track.uri,
    name: track.name,
    artist: track.artists?.map(a => a.name).join(', ') || 'Unknown',
    artistIds: track.artists?.map(a => a.id) || [],
    album: track.album?.name || '',
    albumArt: track.album?.images?.[1]?.url || track.album?.images?.[0]?.url || null,
    year,
    duration_ms: track.duration_ms,
    preview_url: track.preview_url,
    external_url: track.external_urls?.spotify,
    audioFeatures: null,
    genres,
    moods,
    instruments: [],
  };
}

export function useSpotifySearch(token) {
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const abortRef = useRef(null);

  // Enrich tracks with BPM/key data from GetSongBPM (async, updates in place)
  const enrichWithBpm = useCallback(async (normalized, controller) => {
    if (!isBpmConfigured() || normalized.length === 0) return;
    try {
      const enriched = await enrichTracksWithBpm(normalized);
      if (!controller.signal.aborted) {
        setTracks(enriched);
      }
    } catch (err) {
      console.warn('BPM enrichment failed:', err.message);
    }
  }, []);

  const search = useCallback(async (query) => {
    if (!token || !query.trim()) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const result = await searchTracks(query, token);
      if (controller.signal.aborted) return;

      const items = result?.tracks?.items || [];
      if (items.length === 0) {
        setTracks([]);
        setLoading(false);
        return;
      }

      const normalized = items.map(track => {
        const artistGenres = track.artists?.[0]?.genres || [];
        return normalizeTrack(track, artistGenres);
      });

      // Show results immediately, then enrich with BPM/key in background
      setTracks(normalized);
      setLoading(false);
      enrichWithBpm(normalized, controller);
    } catch (err) {
      if (!controller.signal.aborted) {
        setError(err.message);
        setTracks([]);
        setLoading(false);
      }
    }
  }, [token, enrichWithBpm]);

  const searchByFilters = useCallback(async (filters) => {
    if (!token) return;

    const query = buildSearchQuery(filters);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const result = await searchTracks(query, token);
      if (controller.signal.aborted) return;

      const items = result?.tracks?.items || [];
      if (items.length === 0) {
        setTracks([]);
        setLoading(false);
        return;
      }

      const normalized = items.map(track => {
        const artistGenres = track.artists?.[0]?.genres || [];
        return normalizeTrack(track, artistGenres);
      });

      setTracks(normalized);
      setLoading(false);
      enrichWithBpm(normalized, controller);
    } catch (err) {
      if (!controller.signal.aborted) {
        console.warn('Filter search failed:', err.message);
        setError('Search failed. Please try again.');
        setTracks([]);
        setLoading(false);
      }
    }
  }, [token, enrichWithBpm]);

  const clearTracks = useCallback(() => {
    setTracks([]);
    setError(null);
  }, []);

  return { tracks, loading, error, search, searchByFilters, clearTracks };
}
