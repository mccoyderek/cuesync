import { useState, useCallback, useEffect } from 'react';

const STORAGE_KEY = 'cuesync_favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = useCallback((track) => {
    setFavorites(prev => {
      const exists = prev.some(f => f.id === track.id);
      if (exists) return prev.filter(f => f.id !== track.id);
      return [...prev, {
        id: track.id,
        uri: track.uri,
        name: track.name,
        artist: track.artist,
        year: track.year,
        duration_ms: track.duration_ms,
        albumArt: track.albumArt,
        external_url: track.external_url,
        audioFeatures: track.audioFeatures,
        genres: track.genres,
        moods: track.moods,
        instruments: track.instruments,
        preview_url: track.preview_url,
      }];
    });
  }, []);

  const isFavorite = useCallback((trackId) => {
    return favorites.some(f => f.id === trackId);
  }, [favorites]);

  const clearFavorites = useCallback(() => {
    setFavorites([]);
  }, []);

  const exportFavorites = useCallback(() => {
    const lines = favorites.map(f => {
      const key = f.audioFeatures ? `${['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'][f.audioFeatures.key] || '?'}${f.audioFeatures.mode === 0 ? 'm' : ''}` : '—';
      const bpm = f.audioFeatures?.tempo ? Math.round(f.audioFeatures.tempo) : '—';
      return `${f.name} — ${f.artist} | Key: ${key} | BPM: ${bpm}`;
    });
    return lines.join('\n');
  }, [favorites]);

  return { favorites, toggleFavorite, isFavorite, clearFavorites, exportFavorites };
}
