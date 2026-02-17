import { PRESET_CATEGORIES } from '../data/presets';

export default function PresetRow({ activeCategory, activePresetId, onSelectPreset }) {
  const category = PRESET_CATEGORIES.find(c => c.id === activeCategory);
  if (!category) return null;

  return (
    <div className="flex gap-1.5 px-4 lg:px-6 py-2 overflow-x-auto border-b border-border bg-card/20 no-scrollbar">
      {category.presets.map(preset => (
        <button
          key={preset.id}
          onClick={() => onSelectPreset(preset.id === activePresetId ? null : preset)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
            preset.id === activePresetId
              ? 'bg-accent text-base'
              : 'bg-card text-text-dim hover:text-text hover:bg-card-hover border border-border'
          }`}
        >
          <span>{preset.icon}</span>
          <span>{preset.label}</span>
        </button>
      ))}
    </div>
  );
}
