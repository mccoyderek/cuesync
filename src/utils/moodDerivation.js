// Derive mood from Spotify audio features.
// Spotify doesn't provide mood directly, so we use heuristics based on
// energy, valence, tempo, mode, and instrumentalness.
// NOTE: This could be improved with a music metadata API or AI classification in the future.
export function deriveMood(features) {
  if (!features) return 'Dramatic';
  const { energy, valence, tempo, instrumentalness } = features;

  if (valence > 0.7 && energy > 0.7) return 'Euphoric';
  if (valence > 0.7 && energy > 0.5) return 'Uplifting';
  if (valence > 0.6 && energy > 0.6 && tempo > 110) return 'Energetic';
  if (valence > 0.6 && energy < 0.5) return 'Peaceful';
  if (valence > 0.5 && energy < 0.4) return 'Intimate';
  if (valence > 0.5 && energy > 0.5) return 'Playful';
  if (valence < 0.3 && energy > 0.7) return 'Aggressive';
  if (valence < 0.3 && energy > 0.5) return 'Tense';
  if (valence < 0.3 && energy < 0.4) return 'Melancholic';
  if (valence < 0.4 && energy < 0.3) return 'Dreamy';
  if (valence < 0.5 && energy > 0.6 && instrumentalness > 0.5) return 'Dramatic';
  if (energy > 0.7 && instrumentalness > 0.6) return 'Triumphant';
  if (valence > 0.4 && valence < 0.6 && energy < 0.5) return 'Nostalgic';
  if (instrumentalness > 0.7 && energy < 0.4) return 'Mysterious';
  if (valence > 0.5) return 'Romantic';
  return 'Dramatic';
}

// Derive multiple potential moods for better matching
export function deriveAllMoods(features) {
  if (!features) return ['Dramatic'];
  const { energy, valence, tempo, instrumentalness } = features;
  const moods = [];

  if (valence > 0.7 && energy > 0.7) moods.push('Euphoric');
  if (valence > 0.7 && energy > 0.5) moods.push('Uplifting');
  if (valence > 0.6 && energy > 0.6 && tempo > 110) moods.push('Energetic');
  if (valence > 0.6 && energy < 0.5) moods.push('Peaceful');
  if (valence > 0.5 && energy < 0.4) moods.push('Intimate');
  if (valence > 0.5 && energy > 0.5) moods.push('Playful');
  if (valence < 0.3 && energy > 0.7) moods.push('Aggressive');
  if (valence < 0.3 && energy > 0.5) moods.push('Tense');
  if (valence < 0.3 && energy < 0.4) moods.push('Melancholic');
  if (valence < 0.4 && energy < 0.3) moods.push('Dreamy');
  if (valence < 0.5 && energy > 0.6 && instrumentalness > 0.5) moods.push('Dramatic');
  if (energy > 0.7 && instrumentalness > 0.6) moods.push('Triumphant');
  if (valence > 0.4 && valence < 0.6 && energy < 0.5) moods.push('Nostalgic');
  if (instrumentalness > 0.7 && energy < 0.4) moods.push('Mysterious');
  if (valence > 0.5) moods.push('Romantic');

  return moods.length > 0 ? moods : ['Dramatic'];
}

// Keyword-based mood estimation when audio features are unavailable.
// Used as a fallback since Spotify deprecated /v1/audio-features for new apps (Nov 2024).
// NOTE: This is a rough heuristic. Could be improved with NLP or a metadata API.
const MOOD_KEYWORDS = {
  Romantic: ['love', 'heart', 'kiss', 'romance', 'forever', 'darling', 'baby', 'tender', 'sweet'],
  Melancholic: ['sad', 'cry', 'tears', 'lonely', 'broken', 'pain', 'lost', 'miss', 'gone', 'goodbye', 'sorrow'],
  Euphoric: ['joy', 'happy', 'celebration', 'party', 'alive', 'best', 'wonderful', 'amazing', 'glory'],
  Energetic: ['fire', 'power', 'run', 'fast', 'wild', 'pump', 'beast', 'hustle', 'grind'],
  Peaceful: ['peace', 'calm', 'quiet', 'still', 'gentle', 'rest', 'breathe', 'ease', 'soft'],
  Dreamy: ['dream', 'float', 'cloud', 'sky', 'stars', 'moon', 'night', 'sleep', 'drift'],
  Aggressive: ['rage', 'fight', 'war', 'destroy', 'kill', 'blood', 'fury', 'anger', 'hate'],
  Triumphant: ['victory', 'win', 'champion', 'hero', 'rise', 'conquer', 'king', 'queen', 'glory', 'epic'],
  Nostalgic: ['remember', 'memory', 'yesterday', 'old', 'time', 'back', 'young', 'past', 'summer'],
  Tense: ['fear', 'dark', 'shadow', 'danger', 'run', 'hide', 'hunt', 'suspense', 'chase'],
  Playful: ['fun', 'play', 'dance', 'bounce', 'groove', 'shake', 'move', 'jump', 'smile'],
  Intimate: ['close', 'hold', 'touch', 'whisper', 'skin', 'body', 'mine', 'stay'],
  Uplifting: ['hope', 'light', 'free', 'believe', 'fly', 'soar', 'bright', 'new', 'begin'],
  Mysterious: ['mystery', 'secret', 'hidden', 'unknown', 'strange', 'wonder', 'enigma'],
  Dramatic: ['storm', 'thunder', 'fire', 'fall', 'end', 'fate', 'destiny', 'battle'],
};

export function estimateMoodsFromContext(trackName, genres) {
  const text = (trackName || '').toLowerCase();
  const moods = [];

  for (const [mood, keywords] of Object.entries(MOOD_KEYWORDS)) {
    if (keywords.some(kw => text.includes(kw))) {
      moods.push(mood);
    }
  }

  // Genre-based mood hints
  if (genres) {
    const g = genres.map(s => s.toLowerCase());
    if (g.some(x => x.includes('ambient') || x.includes('classical'))) moods.push('Peaceful');
    if (g.some(x => x.includes('rock') || x.includes('metal'))) moods.push('Energetic');
    if (g.some(x => x.includes('hip-hop') || x.includes('trap'))) moods.push('Aggressive');
    if (g.some(x => x.includes('indie') || x.includes('folk'))) moods.push('Nostalgic');
    if (g.some(x => x.includes('electronic') || x.includes('edm'))) moods.push('Euphoric');
    if (g.some(x => x.includes('r&b') || x.includes('soul'))) moods.push('Romantic');
    if (g.some(x => x.includes('jazz'))) moods.push('Intimate');
  }

  return [...new Set(moods)].length > 0 ? [...new Set(moods)] : ['Dramatic'];
}
