import { useState, useCallback, useRef, useEffect } from 'react';

export default function RangeSlider({ label, min, max, step, value, onChange, formatValue }) {
  const [localValue, setLocalValue] = useState(value);
  const timerRef = useRef(null);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const handleMin = useCallback((e) => {
    const v = Number(e.target.value);
    const newVal = [Math.min(v, localValue[1] - step), localValue[1]];
    setLocalValue(newVal);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => onChange(newVal), 100);
  }, [localValue, step, onChange]);

  const handleMax = useCallback((e) => {
    const v = Number(e.target.value);
    const newVal = [localValue[0], Math.max(v, localValue[0] + step)];
    setLocalValue(newVal);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => onChange(newVal), 100);
  }, [localValue, step, onChange]);

  const display = formatValue || ((v) => v);

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <label className="text-xs font-medium text-text-dim uppercase tracking-wider">{label}</label>
        <span className="text-xs font-mono text-accent">
          {display(localValue[0])} — {display(localValue[1])}
        </span>
      </div>
      <div className="relative h-5">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={localValue[0]}
          onChange={handleMin}
          className="absolute inset-0 w-full pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-moz-range-thumb]:pointer-events-auto z-10"
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={localValue[1]}
          onChange={handleMax}
          className="absolute inset-0 w-full pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-moz-range-thumb]:pointer-events-auto z-20"
        />
      </div>
    </div>
  );
}
