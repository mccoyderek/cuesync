import { useState, memo } from 'react';
import MatchScore from './MatchScore';
import BreakdownBar from './BreakdownBar';
import { formatKey } from '../utils/keyCompat';

function formatDuration(ms) {
  if (!ms) return '—';
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec.toString().padStart(2, '0')}`;
}

function TrackCard({ track, rank, isFavorite, onToggleFavorite }) {
  const [expanded, setExpanded] = useState(false);
  const af = track.audioFeatures;
  const key = af ? formatKey(af.key, af.mode) : '—';
  const bpm = af?.tempo ? Math.round(af.tempo) : '—';
  const duration = formatDuration(track.duration_ms);
  const rankColor = rank <= 3 ? 'text-accent' : 'text-text-muted';

  return (
    <div className="bg-card border border-border rounded-lg hover:border-accent/20 transition-all fade-in">
      {/* Collapsed row */}
      <div
        className="flex items-center gap-3 px-3 py-2.5 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        {/* Rank */}
        <span className={`font-mono text-sm font-bold w-6 text-center shrink-0 ${rankColor}`}>
          {rank}
        </span>

        {/* Score donut */}
        <MatchScore score={track.score?.total || 0} />

        {/* Album art */}
        {track.albumArt && (
          <img
            src={track.albumArt}
            alt=""
            className="w-10 h-10 rounded shrink-0 object-cover"
          />
        )}

        {/* Track info */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-text truncate">{track.name}</p>
          <p className="text-xs text-text-dim truncate">{track.artist}</p>
        </div>

        {/* Metadata badges */}
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          {key !== '—' && <span className="font-mono text-xs bg-base px-2 py-0.5 rounded text-text-dim">{key}</span>}
          {bpm !== '—' && <span className="font-mono text-xs bg-base px-2 py-0.5 rounded text-text-dim">{bpm} BPM</span>}
          <span className="font-mono text-xs bg-base px-2 py-0.5 rounded text-text-dim">{duration}</span>
          {track.year && (
            <span className="font-mono text-xs bg-base px-2 py-0.5 rounded text-text-dim">{track.year}</span>
          )}
        </div>

        {/* Favorite + Expand */}
        <div className="flex items-center gap-1.5 shrink-0" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => onToggleFavorite(track)}
            className="p-1.5 hover:bg-card-hover rounded transition-colors cursor-pointer"
          >
            <svg width="16" height="16" viewBox="0 0 24 24"
              fill={isFavorite ? '#e8c46c' : 'none'}
              stroke={isFavorite ? '#e8c46c' : '#6b7280'}
              strokeWidth="2"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>

        {/* Chevron */}
        <svg
          width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2"
          className={`text-text-muted transition-transform ${expanded ? 'rotate-180' : ''}`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>

      {/* Expanded details */}
      {expanded && (
        <div className="px-3 pb-3 pt-1 border-t border-border">
          {/* Mobile metadata */}
          <div className="flex flex-wrap gap-2 sm:hidden mb-3">
            {key !== '—' && <span className="font-mono text-xs bg-base px-2 py-0.5 rounded text-text-dim">{key}</span>}
            {bpm !== '—' && <span className="font-mono text-xs bg-base px-2 py-0.5 rounded text-text-dim">{bpm} BPM</span>}
            <span className="font-mono text-xs bg-base px-2 py-0.5 rounded text-text-dim">{duration}</span>
            {track.year && (
              <span className="font-mono text-xs bg-base px-2 py-0.5 rounded text-text-dim">{track.year}</span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Match Breakdown */}
            <div className="space-y-1.5">
              <h4 className="text-xs font-medium text-text-dim uppercase tracking-wider mb-2">Match Breakdown</h4>
              {track.score?.breakdown && Object.entries(track.score.breakdown).map(([k, val]) => (
                <BreakdownBar key={k} label={k.charAt(0).toUpperCase() + k.slice(1)} value={val} />
              ))}
            </div>

            {/* Track Details */}
            <div className="space-y-1.5">
              <h4 className="text-xs font-medium text-text-dim uppercase tracking-wider mb-2">Track Details</h4>
              {/* Genre & Mood tags */}
              <div className="space-y-2">
                {track.genres?.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {track.genres.map(g => (
                      <span key={g} className="text-[10px] px-1.5 py-0.5 rounded bg-accent/10 text-accent">{g}</span>
                    ))}
                  </div>
                )}
                {track.moods?.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {track.moods.map(m => (
                      <span key={m} className="text-[10px] px-1.5 py-0.5 rounded bg-blue/10 text-blue">{m}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Spotify link */}
          {track.external_url && (
            <a
              href={track.external_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 mt-3 text-xs text-text-muted hover:text-accent transition-colors"
            >
              Open in Spotify
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export default memo(TrackCard);
