export default function MatchScore({ score, size = 44 }) {
  const radius = (size - 6) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  let color = '#6b7280'; // gray
  if (score >= 80) color = '#e8c46c'; // gold
  else if (score >= 60) color = '#cd7f32'; // bronze
  else if (score >= 40) color = '#9ca3af'; // silver-ish

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#2a2d38"
          strokeWidth="3"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-500"
        />
      </svg>
      <span
        className="absolute font-mono text-xs font-semibold"
        style={{ color }}
      >
        {score}
      </span>
    </div>
  );
}
