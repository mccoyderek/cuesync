export const PRESET_CATEGORIES = [
  {
    id: 'wedding', label: 'Wedding', icon: '\u{1F48D}',
    presets: [
      { id: 'ceremony', label: 'Ceremony', icon: '\u{1F492}', mode: null, bpm: [55, 85], energy: [10, 50], genres: ['Classical', 'Cinematic', 'Acoustic'], moods: ['Romantic', 'Peaceful', 'Intimate'], instruments: ['Piano', 'Strings'], year: [1950, 2026] },
      { id: 'firstdance', label: 'First Dance', icon: '\u{1F483}', mode: null, bpm: [60, 110], energy: [20, 60], genres: ['R&B/Soul', 'Pop', 'Indie'], moods: ['Romantic', 'Intimate'], instruments: ['Piano', 'Vocals', 'Guitar'], year: [1950, 2026] },
      { id: 'reception', label: 'Reception', icon: '\u{1F389}', mode: null, bpm: [100, 140], energy: [60, 100], genres: ['Pop', 'Electronic', 'Hip-Hop'], moods: ['Euphoric', 'Energetic', 'Playful'], instruments: [], year: [2000, 2026] },
      { id: 'w-highlight', label: 'Highlight Reel', icon: '\u{1F3AC}', mode: null, bpm: [80, 130], energy: [40, 90], genres: ['Cinematic', 'Indie', 'Electronic'], moods: ['Euphoric', 'Triumphant', 'Nostalgic'], instruments: [], year: [2005, 2026] },
      { id: 'emotional', label: 'Emotional Edit', icon: '\u{1F979}', mode: 1, bpm: [55, 90], energy: [10, 50], genres: ['Cinematic', 'Classical', 'Indie'], moods: ['Melancholic', 'Nostalgic', 'Dramatic'], instruments: ['Piano', 'Strings'], year: [1950, 2026] },
      { id: 'prep', label: 'Getting Ready', icon: '\u2728', mode: 0, bpm: [90, 125], energy: [30, 70], genres: ['Indie', 'Pop', 'Folk'], moods: ['Playful', 'Intimate', 'Uplifting'], instruments: ['Guitar', 'Vocals'], year: [2005, 2026] },
    ],
  },
  {
    id: 'sports', label: 'Sports', icon: '\u{1F3C6}',
    presets: [
      { id: 'hype', label: 'Hype Intro', icon: '\u{1F525}', mode: null, bpm: [120, 180], energy: [80, 100], genres: ['Trap', 'Hip-Hop', 'Electronic'], moods: ['Aggressive', 'Energetic', 'Triumphant'], instruments: ['Drums', 'Bass', 'Synth'], year: [2015, 2026] },
      { id: 'slowmo', label: 'Slow Motion', icon: '\u23F3', mode: 1, bpm: [55, 85], energy: [30, 70], genres: ['Cinematic', 'Electronic', 'Ambient'], moods: ['Dramatic', 'Tense', 'Triumphant'], instruments: ['Orchestra', 'Synth', 'Drums'], year: [2005, 2026] },
      { id: 'montage', label: 'Training Montage', icon: '\u{1F4AA}', mode: 0, bpm: [110, 150], energy: [70, 100], genres: ['Rock', 'Electronic', 'Hip-Hop'], moods: ['Energetic', 'Triumphant', 'Aggressive'], instruments: ['Drums', 'Guitar', 'Bass'], year: [2000, 2026] },
      { id: 'victory', label: 'Victory Moment', icon: '\u{1F3C5}', mode: 0, bpm: [80, 130], energy: [60, 100], genres: ['Cinematic', 'Rock', 'Electronic'], moods: ['Triumphant', 'Euphoric', 'Uplifting'], instruments: ['Orchestra', 'Drums', 'Brass'], year: [2000, 2026] },
      { id: 'walkout', label: 'Walkout / Entrance', icon: '\u{1F6AA}', mode: null, bpm: [70, 100], energy: [50, 90], genres: ['Hip-Hop', 'Trap', 'Rock'], moods: ['Tense', 'Aggressive', 'Dramatic'], instruments: ['Bass', 'Drums', 'Synth'], year: [2010, 2026] },
    ],
  },
  {
    id: 'cinematic', label: 'Cinematic', icon: '\u{1F3A5}',
    presets: [
      { id: 'epic', label: 'Epic / Trailer', icon: '\u2694\uFE0F', mode: 1, bpm: [70, 110], energy: [60, 100], genres: ['Cinematic', 'Classical'], moods: ['Dramatic', 'Triumphant', 'Tense'], instruments: ['Orchestra', 'Drums', 'Brass', 'Strings'], year: [1990, 2026] },
      { id: 'suspense', label: 'Suspense', icon: '\u{1F630}', mode: 1, bpm: [50, 90], energy: [20, 60], genres: ['Cinematic', 'Ambient', 'Electronic'], moods: ['Tense', 'Mysterious', 'Dramatic'], instruments: ['Strings', 'Synth', 'Piano'], year: [1990, 2026] },
      { id: 'docu', label: 'Documentary', icon: '\u{1F4FD}\uFE0F', mode: null, bpm: [70, 110], energy: [20, 60], genres: ['Ambient', 'Cinematic', 'Acoustic'], moods: ['Peaceful', 'Nostalgic', 'Intimate'], instruments: ['Piano', 'Guitar', 'Strings'], year: [2000, 2026] },
      { id: 'scifi', label: 'Sci-Fi / Future', icon: '\u{1F680}', mode: 1, bpm: [80, 130], energy: [40, 80], genres: ['Electronic', 'Ambient', 'Cinematic'], moods: ['Mysterious', 'Dramatic', 'Dreamy'], instruments: ['Synth', 'Bass', 'Percussion'], year: [2005, 2026] },
      { id: 'romance', label: 'Romance Scene', icon: '\u2764\uFE0F', mode: null, bpm: [55, 90], energy: [10, 50], genres: ['Classical', 'Cinematic', 'Indie'], moods: ['Romantic', 'Intimate', 'Dreamy'], instruments: ['Piano', 'Strings', 'Harp'], year: [1950, 2026] },
    ],
  },
  {
    id: 'travel', label: 'Travel', icon: '\u2708\uFE0F',
    presets: [
      { id: 'adventure', label: 'Adventure', icon: '\u{1F3D4}\uFE0F', mode: 0, bpm: [100, 140], energy: [60, 100], genres: ['Indie', 'Electronic', 'Rock'], moods: ['Euphoric', 'Energetic', 'Uplifting'], instruments: ['Guitar', 'Drums', 'Synth'], year: [2010, 2026] },
      { id: 'tropical', label: 'Tropical / Beach', icon: '\u{1F3DD}\uFE0F', mode: 0, bpm: [90, 120], energy: [50, 80], genres: ['Electronic', 'Pop', 'World'], moods: ['Playful', 'Euphoric', 'Dreamy'], instruments: ['Guitar', 'Drums', 'Percussion'], year: [2010, 2026] },
      { id: 'timelapse', label: 'City Timelapse', icon: '\u{1F303}', mode: null, bpm: [100, 135], energy: [50, 90], genres: ['Electronic', 'Lo-Fi', 'Ambient'], moods: ['Dreamy', 'Energetic', 'Mysterious'], instruments: ['Synth', 'Bass', 'Drums'], year: [2010, 2026] },
      { id: 'roadtrip', label: 'Road Trip', icon: '\u{1F697}', mode: 0, bpm: [90, 130], energy: [50, 80], genres: ['Indie', 'Rock', 'Folk'], moods: ['Nostalgic', 'Playful', 'Uplifting'], instruments: ['Guitar', 'Vocals', 'Drums'], year: [2000, 2026] },
      { id: 'aerial', label: 'Aerial / Drone', icon: '\u{1F985}', mode: null, bpm: [70, 110], energy: [30, 70], genres: ['Cinematic', 'Ambient', 'Electronic'], moods: ['Peaceful', 'Triumphant', 'Dreamy'], instruments: ['Strings', 'Synth', 'Piano'], year: [2010, 2026] },
    ],
  },
  {
    id: 'corporate', label: 'Corporate', icon: '\u{1F3E2}',
    presets: [
      { id: 'brand', label: 'Brand Story', icon: '\u{1F4CA}', mode: 0, bpm: [90, 120], energy: [40, 70], genres: ['Indie', 'Electronic', 'Acoustic'], moods: ['Uplifting', 'Peaceful', 'Intimate'], instruments: ['Piano', 'Guitar', 'Synth'], year: [2015, 2026] },
      { id: 'product', label: 'Product Launch', icon: '\u{1F680}', mode: 0, bpm: [100, 135], energy: [60, 90], genres: ['Electronic', 'Pop', 'Indie'], moods: ['Energetic', 'Euphoric', 'Triumphant'], instruments: ['Synth', 'Drums', 'Bass'], year: [2018, 2026] },
      { id: 'testimonial', label: 'Testimonial', icon: '\u{1F5E3}\uFE0F', mode: null, bpm: [70, 100], energy: [20, 50], genres: ['Acoustic', 'Ambient', 'Indie'], moods: ['Intimate', 'Peaceful', 'Uplifting'], instruments: ['Piano', 'Guitar'], year: [2010, 2026] },
    ],
  },
  {
    id: 'social', label: 'Social Media', icon: '\u{1F4F1}',
    presets: [
      { id: 'reels', label: 'Reels / TikTok', icon: '\u{1F3B5}', mode: null, bpm: [105, 145], energy: [60, 100], genres: ['Pop', 'Hip-Hop', 'Electronic', 'Trap'], moods: ['Energetic', 'Playful', 'Euphoric'], instruments: ['Drums', 'Bass', 'Synth', 'Vocals'], year: [2020, 2026] },
      { id: 'vlog', label: 'Vlog', icon: '\u{1F4F8}', mode: 0, bpm: [90, 120], energy: [40, 70], genres: ['Lo-Fi', 'Indie', 'Pop'], moods: ['Playful', 'Uplifting', 'Dreamy'], instruments: ['Guitar', 'Synth', 'Piano'], year: [2015, 2026] },
      { id: 'aesthetic', label: 'Aesthetic Edit', icon: '\u{1F338}', mode: null, bpm: [70, 100], energy: [20, 60], genres: ['Lo-Fi', 'Ambient', 'Indie'], moods: ['Dreamy', 'Peaceful', 'Nostalgic'], instruments: ['Piano', 'Synth', 'Guitar'], year: [2015, 2026] },
    ],
  },
  {
    id: 'music_video', label: 'Music Video', icon: '\u{1F3A4}',
    presets: [
      { id: 'perf', label: 'Performance', icon: '\u{1F3B8}', mode: null, bpm: [90, 150], energy: [70, 100], genres: ['Rock', 'Pop', 'Hip-Hop'], moods: ['Energetic', 'Aggressive', 'Euphoric'], instruments: ['Guitar', 'Drums', 'Vocals', 'Bass'], year: [2000, 2026] },
      { id: 'narrative', label: 'Narrative', icon: '\u{1F4D6}', mode: 1, bpm: [70, 110], energy: [30, 70], genres: ['Indie', 'R&B/Soul', 'Folk'], moods: ['Melancholic', 'Nostalgic', 'Intimate'], instruments: ['Piano', 'Vocals', 'Strings'], year: [2000, 2026] },
      { id: 'visualizer', label: 'Visualizer', icon: '\u{1F300}', mode: null, bpm: [100, 140], energy: [50, 90], genres: ['Electronic', 'Ambient', 'Trap'], moods: ['Dreamy', 'Energetic', 'Mysterious'], instruments: ['Synth', 'Bass', 'Drums'], year: [2015, 2026] },
    ],
  },
];
