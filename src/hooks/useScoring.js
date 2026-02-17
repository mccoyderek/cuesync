import { useMemo } from 'react';
import { scoreAndSort } from '../utils/scoring';

export function useScoring(tracks, filters) {
  const scoredTracks = useMemo(() => {
    if (!tracks || tracks.length === 0) return [];
    return scoreAndSort(tracks, filters);
  }, [tracks, filters]);

  return scoredTracks;
}
