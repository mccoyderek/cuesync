import { PRESET_CATEGORIES } from '../data/presets';

export default function CategoryTabs({ activeCategory, onSelect }) {
  return (
    <div className="flex gap-1 px-4 lg:px-6 py-2 overflow-x-auto border-b border-border bg-card/30 no-scrollbar">
      {PRESET_CATEGORIES.map(cat => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id === activeCategory ? null : cat.id)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
            cat.id === activeCategory
              ? 'bg-accent/15 text-accent'
              : 'text-text-dim hover:text-text hover:bg-card-hover'
          }`}
        >
          <span>{cat.icon}</span>
          <span>{cat.label}</span>
        </button>
      ))}
    </div>
  );
}
