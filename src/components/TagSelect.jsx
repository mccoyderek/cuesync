export default function TagSelect({ label, options, selected, onChange, accentColor }) {
  const colorClasses = {
    gold: { active: 'bg-accent/20 text-accent border-accent/40', hover: 'hover:border-accent/30' },
    blue: { active: 'bg-blue/20 text-blue border-blue/40', hover: 'hover:border-blue/30' },
    green: { active: 'bg-green/20 text-green border-green/40', hover: 'hover:border-green/30' },
  };
  const colors = colorClasses[accentColor] || colorClasses.gold;

  const toggle = (option) => {
    if (selected.includes(option)) {
      onChange(selected.filter(s => s !== option));
    } else {
      onChange([...selected, option]);
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-xs font-medium text-text-dim uppercase tracking-wider">{label}</label>
      <div className="flex flex-wrap gap-1.5">
        {options.map(opt => (
          <button
            key={opt}
            onClick={() => toggle(opt)}
            className={`px-2.5 py-1 text-xs rounded-full border transition-all cursor-pointer ${
              selected.includes(opt)
                ? colors.active
                : `border-border text-text-muted ${colors.hover}`
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
