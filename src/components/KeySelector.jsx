import { KEY_NAMES } from '../utils/keyCompat';

export default function KeySelector({ targetKey, targetMode, harmonicCompat, onChange }) {
  const modeOptions = [
    { value: null, label: 'Any' },
    { value: 1, label: 'Major' },
    { value: 0, label: 'Minor' },
  ];

  return (
    <div className="space-y-3">
      <label className="text-xs font-medium text-text-dim uppercase tracking-wider">Key</label>

      {/* Key grid: 6x2 */}
      <div className="grid grid-cols-6 gap-1">
        {KEY_NAMES.map((name, idx) => (
          <button
            key={idx}
            onClick={() => onChange({ targetKey: targetKey === idx ? null : idx })}
            className={`py-1.5 text-xs font-mono rounded transition-all cursor-pointer ${
              targetKey === idx
                ? 'bg-accent text-base font-semibold'
                : 'bg-base text-text-dim hover:text-text hover:bg-card-hover border border-border'
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      {/* Mode toggle */}
      <div className="flex gap-1">
        {modeOptions.map(opt => (
          <button
            key={opt.label}
            onClick={() => onChange({ targetMode: opt.value })}
            className={`flex-1 py-1.5 text-xs rounded transition-all cursor-pointer ${
              targetMode === opt.value
                ? 'bg-accent/20 text-accent font-medium'
                : 'bg-base text-text-muted hover:text-text-dim border border-border'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Harmonic compat checkbox */}
      <label className="flex items-center gap-2 cursor-pointer group">
        <input
          type="checkbox"
          checked={harmonicCompat}
          onChange={(e) => onChange({ harmonicCompat: e.target.checked })}
          className="accent-accent w-3.5 h-3.5"
        />
        <span className="text-xs text-text-muted group-hover:text-text-dim transition-colors">
          Include harmonically compatible keys
        </span>
      </label>
    </div>
  );
}
