export const KEY_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export const KEY_COMPAT = {
  0: [0, 5, 7, 9],   // C → C, F, G, Am
  1: [1, 6, 8, 10],  // C# → C#, F#, G#, A#m
  2: [2, 7, 9, 11],  // D → D, G, A, Bm
  3: [3, 8, 10, 0],  // D# → D#, G#, A#, Cm
  4: [4, 9, 11, 1],  // E → E, A, B, C#m
  5: [5, 10, 0, 2],  // F → F, A#, C, Dm
  6: [6, 11, 1, 3],  // F# → F#, B, C#, D#m
  7: [7, 0, 2, 4],   // G → G, C, D, Em
  8: [8, 1, 3, 5],   // G# → G#, C#, D#, Fm
  9: [9, 2, 4, 6],   // A → A, D, E, F#m
  10: [10, 3, 5, 7],  // A# → A#, D#, F, Gm
  11: [11, 4, 6, 8],  // B → B, E, F#, G#m
};

export function isCompatibleKey(targetKey, trackKey) {
  if (targetKey === null || targetKey === undefined) return true;
  return KEY_COMPAT[targetKey]?.includes(trackKey) ?? false;
}

export function formatKey(key, mode) {
  if (key === null || key === undefined) return '—';
  const name = KEY_NAMES[key] || '?';
  const suffix = mode === 0 ? 'm' : mode === 1 ? '' : '';
  return `${name}${suffix}`;
}
