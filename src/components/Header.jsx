export default function Header({ showFilters, onToggleFilters, onReset, activePreset, user, onLogout }) {
  return (
    <header className="flex items-center justify-between px-4 lg:px-6 py-3 border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <div>
          <h1 className="font-serif text-2xl text-accent leading-none">CueSync</h1>
          <p className="text-text-muted text-xs">Music Curation for Video</p>
        </div>
        {activePreset && (
          <span className="text-xs bg-accent/15 text-accent px-2.5 py-1 rounded-full font-medium">
            {activePreset.icon} {activePreset.label}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onToggleFilters}
          className="lg:hidden flex items-center gap-1.5 text-sm text-text-dim hover:text-text px-3 py-1.5 rounded-lg border border-border hover:border-accent/30 transition-colors cursor-pointer"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="4" y1="21" x2="4" y2="14" /><line x1="4" y1="10" x2="4" y2="3" />
            <line x1="12" y1="21" x2="12" y2="12" /><line x1="12" y1="8" x2="12" y2="3" />
            <line x1="20" y1="21" x2="20" y2="16" /><line x1="20" y1="12" x2="20" y2="3" />
            <line x1="1" y1="14" x2="7" y2="14" /><line x1="9" y1="8" x2="15" y2="8" />
            <line x1="17" y1="16" x2="23" y2="16" />
          </svg>
          Filters
        </button>

        <button
          onClick={onReset}
          className="text-sm text-text-muted hover:text-accent px-3 py-1.5 rounded-lg border border-border hover:border-accent/30 transition-colors cursor-pointer"
        >
          Reset
        </button>

        {user && (
          <div className="flex items-center gap-2 ml-2">
            <span className="text-xs text-text-dim hidden sm:block">{user.display_name}</span>
            <button
              onClick={onLogout}
              className="text-xs text-text-muted hover:text-danger transition-colors cursor-pointer"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
