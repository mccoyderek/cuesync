// Map Spotify artist genre tags to our curated genre categories.
// Spotify provides free-form genre strings on artist objects.
// NOTE: This mapping is heuristic. Could be improved with a dedicated music metadata API
// or AI-based genre classification in the future.
const GENRE_MAP = {
  'Cinematic': ['soundtrack', 'film score', 'orchestral', 'movie tunes', 'epic', 'trailer'],
  'Indie': ['indie', 'indie pop', 'indie rock', 'indie folk', 'chamber pop', 'dream pop', 'shoegaze'],
  'Electronic': ['electronic', 'edm', 'house', 'techno', 'trance', 'dubstep', 'electro', 'synthwave', 'retrowave'],
  'Classical': ['classical', 'piano', 'orchestral', 'chamber music', 'contemporary classical', 'minimalism', 'neoclassical'],
  'Acoustic': ['acoustic', 'singer-songwriter', 'unplugged'],
  'R&B/Soul': ['r&b', 'soul', 'neo soul', 'contemporary r&b', 'urban contemporary'],
  'Pop': ['pop', 'dance pop', 'electropop', 'art pop', 'synth-pop', 'teen pop', 'k-pop'],
  'Hip-Hop': ['hip hop', 'rap', 'trap', 'underground hip hop', 'conscious hip hop', 'boom bap'],
  'Jazz': ['jazz', 'smooth jazz', 'jazz fusion', 'acid jazz', 'vocal jazz', 'bossa nova'],
  'Ambient': ['ambient', 'drone', 'dark ambient', 'new age', 'meditation', 'space ambient'],
  'Rock': ['rock', 'alternative rock', 'classic rock', 'hard rock', 'progressive rock', 'post-rock', 'garage rock'],
  'Folk': ['folk', 'folk rock', 'americana', 'bluegrass', 'celtic', 'traditional folk'],
  'Trap': ['trap', 'trap soul', 'melodic trap'],
  'Lo-Fi': ['lo-fi', 'lo-fi beats', 'chillhop', 'lo-fi hip hop'],
  'World': ['world', 'afrobeats', 'reggae', 'latin', 'reggaeton', 'flamenco'],
};

export function mapSpotifyGenres(artistGenres) {
  if (!artistGenres || artistGenres.length === 0) return ['Pop'];

  const matched = new Set();
  const lowerGenres = artistGenres.map(g => g.toLowerCase());

  for (const [category, keywords] of Object.entries(GENRE_MAP)) {
    if (lowerGenres.some(g => keywords.some(kw => g.includes(kw)))) {
      matched.add(category);
    }
  }

  return matched.size > 0 ? [...matched] : ['Pop'];
}

// Map our genre categories to Spotify seed genres for recommendations API
export const GENRE_TO_SPOTIFY_SEED = {
  'Cinematic': 'soundtrack',
  'Indie': 'indie',
  'Electronic': 'electronic',
  'Classical': 'classical',
  'Acoustic': 'acoustic',
  'R&B/Soul': 'r-n-b',
  'Pop': 'pop',
  'Hip-Hop': 'hip-hop',
  'Jazz': 'jazz',
  'Ambient': 'ambient',
  'Rock': 'rock',
  'Folk': 'folk',
  'Trap': 'hip-hop',
  'Lo-Fi': 'study',
  'World': 'world-music',
};

export const ALL_GENRES = Object.keys(GENRE_MAP);
export const ALL_MOODS = [
  'Romantic', 'Euphoric', 'Melancholic', 'Triumphant', 'Intimate',
  'Energetic', 'Dreamy', 'Dramatic', 'Peaceful', 'Nostalgic',
  'Tense', 'Playful', 'Aggressive', 'Uplifting', 'Mysterious',
];
export const ALL_INSTRUMENTS = [
  'Piano', 'Strings', 'Guitar', 'Synth', 'Brass', 'Drums',
  'Vocals', 'Orchestra', 'Bass', 'Harp', 'Percussion', 'Horns',
];
