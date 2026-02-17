export default function BreakdownBar({ label, value, color = '#e8c46c' }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-text-muted w-20 shrink-0">{label}</span>
      <div className="flex-1 bg-base rounded-full h-1.5 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${value}%`, backgroundColor: color }}
        />
      </div>
      <span className="text-xs font-mono text-text-dim w-8 text-right">{value}</span>
    </div>
  );
}
