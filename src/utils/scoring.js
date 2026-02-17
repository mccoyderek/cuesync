import { KEY_COMPAT } from './keyCompat';

// Key and BPM data sourced from GetSongBPM API.
// Tracks without key/BPM data get a neutral 0.5 score for those categories.
const SCORING_WEIGHTS = {
  key: 0.15,
  bpm: 0.15,
  genre: 0.25,
  mood: 0.20,
  year: 0.15,
  instruments: 0.10,
};

function scoreKey(track, filters) {
  const { targetKey, targetMode, harmonicCompat } = filters;

  // No key filter at all
  if (targetKey === null && (targetMode === null || targetMode === undefined)) return 1.0;

  const trackKey = track.audioFeatures?.key;
  const trackMode = track.audioFeatures?.mode;
  if (trackKey === null || trackKey === undefined) return 0.5;

  // Only mode selected, no specific key
  if (targetKey === null && targetMode !== null) {
    return trackMode === targetMode ? 1.0 : 0.4;
  }

  // Key and potentially mode selected
  const exactKeyMatch = trackKey === targetKey;
  const modeMatch = targetMode === null || trackMode === targetMode;
  const compatible = harmonicCompat && KEY_COMPAT[targetKey]?.includes(trackKey);

  if (exactKeyMatch && modeMatch) return 1.0;
  if (compatible) return 0.75;
  if (exactKeyMatch && !modeMatch) return 0.5;
  return 0.1;
}

function scoreBpm(track, filters) {
  const { bpmRange, energyRange } = filters;
  const tempo = track.audioFeatures?.tempo;
  const energy = track.audioFeatures?.energy;
  if (!tempo) return 0.5;

  let bpmScore;
  if (tempo >= bpmRange[0] && tempo <= bpmRange[1]) {
    bpmScore = 1.0;
  } else {
    const distance = tempo < bpmRange[0] ? bpmRange[0] - tempo : tempo - bpmRange[1];
    bpmScore = Math.max(0, 1 - distance / 40);
  }

  // Factor in energy range
  if (energy !== undefined && energy !== null) {
    const eMin = energyRange[0] / 100;
    const eMax = energyRange[1] / 100;
    if (energy < eMin || energy > eMax) {
      const eDist = energy < eMin ? eMin - energy : energy - eMax;
      bpmScore *= Math.max(0.2, 1 - eDist * 3);
    }
  }

  return bpmScore;
}

function scoreGenre(track, filters) {
  const { genres } = filters;
  if (!genres || genres.length === 0) return 1.0;
  if (!track.genres || track.genres.length === 0) return 0.15;
  return track.genres.some(g => genres.includes(g)) ? 1.0 : 0.15;
}

function scoreMood(track, filters) {
  const { moods } = filters;
  if (!moods || moods.length === 0) return 1.0;
  if (!track.moods || track.moods.length === 0) return 0.15;
  return track.moods.some(m => moods.includes(m)) ? 1.0 : 0.15;
}

function scoreYear(track, filters) {
  const { yearRange } = filters;
  const year = track.year;
  if (!year) return 0.5;
  if (year >= yearRange[0] && year <= yearRange[1]) return 1.0;
  const distance = year < yearRange[0] ? yearRange[0] - year : year - yearRange[1];
  return Math.max(0, 1 - distance / 30);
}

function scoreInstruments(track, filters) {
  const { instruments } = filters;
  if (!instruments || instruments.length === 0) return 1.0;
  if (!track.instruments || track.instruments.length === 0) return 0.1;
  const overlap = instruments.filter(i => track.instruments.includes(i)).length;
  return Math.max(0.1, overlap / instruments.length);
}

export function scoreTrack(track, filters) {
  const keyScore = scoreKey(track, filters);
  const bpmScore = scoreBpm(track, filters);
  const genreScore = scoreGenre(track, filters);
  const moodScore = scoreMood(track, filters);
  const yearScore = scoreYear(track, filters);
  const instrumentsScore = scoreInstruments(track, filters);

  // Duration hard filter
  const durationSec = (track.duration_ms || 0) / 1000;
  const durMin = filters.durationRange[0];
  const durMax = filters.durationRange[1];
  let durationMultiplier = 1.0;
  if (durationSec < durMin || durationSec > durMax) {
    durationMultiplier = 0.3;
  }

  const total = (
    SCORING_WEIGHTS.key * keyScore +
    SCORING_WEIGHTS.bpm * bpmScore +
    SCORING_WEIGHTS.genre * genreScore +
    SCORING_WEIGHTS.mood * moodScore +
    SCORING_WEIGHTS.year * yearScore +
    SCORING_WEIGHTS.instruments * instrumentsScore
  ) * durationMultiplier;

  return {
    total: Math.round(total * 100),
    breakdown: {
      key: Math.round(keyScore * 100),
      bpm: Math.round(bpmScore * 100),
      genre: Math.round(genreScore * 100),
      mood: Math.round(moodScore * 100),
      year: Math.round(yearScore * 100),
      instruments: Math.round(instrumentsScore * 100),
    },
  };
}

export function scoreAndSort(tracks, filters) {
  return tracks
    .map(track => ({
      ...track,
      score: scoreTrack(track, filters),
    }))
    .sort((a, b) => b.score.total - a.score.total);
}
