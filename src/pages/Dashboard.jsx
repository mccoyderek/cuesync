import { useState, useCallback, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import CategoryTabs from '../components/CategoryTabs';
import PresetRow from '../components/PresetRow';
import FilterPanel from '../components/FilterPanel';
import TrackCard from '../components/TrackCard';
import { useSpotifyAuth } from '../hooks/useSpotifyAuth';
import { useSpotifySearch } from '../hooks/useSpotifySearch';
import { useScoring } from '../hooks/useScoring';
import { useFavorites } from '../hooks/useFavorites';
import { PRESET_CATEGORIES } from '../data/presets';
import { createPlaylist, addTracksToPlaylist, getCurrentUser } from '../utils/spotifyApi';

const DEFAULT_FILTERS = {
  targetKey: null,
  targetMode: null,
  harmonicCompat: true,
  bpmRange: [40, 200],
  yearRange: [1950, 2026],
  energyRange: [0, 100],
  durationRange: [30, 420],
  genres: [],
  moods: [],
  instruments: [],
};

export default function Dashboard() {
  const navigate = useNavigate();
  const { token, user, loading: authLoading, logout, isAuthenticated } = useSpotifyAuth();
  const { tracks: rawTracks, loading: searchLoading, error, search, searchByFilters, clearTracks } = useSpotifySearch(token);
  const { favorites, toggleFavorite, isFavorite, exportFavorites } = useFavorites();

  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [activeCategory, setActiveCategory] = useState(null);
  const [activePreset, setActivePreset] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [savingPlaylist, setSavingPlaylist] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const hasSearched = useRef(false);

  const scoredTracks = useScoring(rawTracks, filters);
  const displayTracks = showFavorites ? favorites.map((f, i) => ({ ...f, score: { total: 0, breakdown: {} } })) : scoredTracks;

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [authLoading, isAuthenticated, navigate]);

  // Auto-search when filters change and no user search query
  const filtersRef = useRef(filters);
  filtersRef.current = filters;
  useEffect(() => {
    if (!token || searchQuery) return;
    const hasNonDefaultFilter =
      filters.genres.length > 0 ||
      filters.moods.length > 0;

    if (hasNonDefaultFilter) {
      const timer = setTimeout(() => {
        searchByFilters(filtersRef.current);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [token, filters, searchQuery, searchByFilters]);

  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
    setShowFavorites(false);
    hasSearched.current = true;
    search(query);
  }, [search]);

  const handleReset = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    setActiveCategory(null);
    setActivePreset(null);
    setSearchQuery('');
    clearTracks();
    hasSearched.current = false;
  }, [clearTracks]);

  const handleSelectCategory = useCallback((catId) => {
    setActiveCategory(catId);
    setActivePreset(null);
  }, []);

  const handleSelectPreset = useCallback((preset) => {
    if (!preset) {
      setActivePreset(null);
      setFilters(DEFAULT_FILTERS);
      return;
    }
    setActivePreset(preset);
    setShowFavorites(false);
    setFilters({
      targetKey: null,
      targetMode: preset.mode,
      harmonicCompat: true,
      bpmRange: preset.bpm,
      yearRange: preset.year,
      energyRange: preset.energy,
      durationRange: [30, 420],
      genres: preset.genres || [],
      moods: preset.moods || [],
      instruments: preset.instruments || [],
    });
  }, []);

  const handleSavePlaylist = useCallback(async () => {
    if (!token || displayTracks.length === 0) return;
    setSavingPlaylist(true);
    try {
      const me = user || await getCurrentUser(token);
      const name = activePreset
        ? `CueSync — ${activePreset.label}`
        : `CueSync — ${new Date().toLocaleDateString()}`;
      const playlist = await createPlaylist(me.id, name, 'Created with CueSync', token);
      const uris = displayTracks
        .filter(t => t.uri)
        .slice(0, 100)
        .map(t => t.uri);
      if (uris.length > 0) {
        await addTracksToPlaylist(playlist.id, uris, token);
      }
      alert(`Playlist "${name}" created with ${uris.length} tracks!`);
    } catch (err) {
      alert('Failed to create playlist: ' + err.message);
    } finally {
      setSavingPlaylist(false);
    }
  }, [token, displayTracks, activePreset, user]);

  const handleExportFavorites = useCallback(() => {
    const text = exportFavorites();
    navigator.clipboard.writeText(text).then(() => {
      alert('Favorites copied to clipboard!');
    }).catch(() => {
      // Fallback: open in new window
      const blob = new Blob([text], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      window.open(url);
    });
  }, [exportFavorites]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base">
        <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base flex flex-col">
      <Header
        showFilters={showFilters}
        onToggleFilters={() => setShowFilters(!showFilters)}
        onReset={handleReset}
        activePreset={activePreset}
        user={user}
        onLogout={logout}
      />

      <CategoryTabs
        activeCategory={activeCategory}
        onSelect={handleSelectCategory}
      />

      {activeCategory && (
        <PresetRow
          activeCategory={activeCategory}
          activePresetId={activePreset?.id}
          onSelectPreset={handleSelectPreset}
        />
      )}

      <div className="flex flex-1 overflow-hidden relative">
        <FilterPanel
          filters={filters}
          onChange={setFilters}
          onSearch={handleSearch}
          searchLoading={searchLoading}
          visible={showFilters}
        />

        {/* Overlay for mobile filter panel */}
        {showFilters && (
          <div
            className="lg:hidden fixed inset-0 bg-black/50 z-10"
            onClick={() => setShowFilters(false)}
          />
        )}

        {/* Results Panel */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 lg:h-[calc(100vh-theme(spacing.28))]">
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFavorites(false)}
                className={`text-sm px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                  !showFavorites ? 'bg-accent/15 text-accent' : 'text-text-dim hover:text-text'
                }`}
              >
                Results {scoredTracks.length > 0 && `(${scoredTracks.length})`}
              </button>
              <button
                onClick={() => setShowFavorites(true)}
                className={`text-sm px-3 py-1 rounded-lg transition-colors cursor-pointer flex items-center gap-1 ${
                  showFavorites ? 'bg-accent/15 text-accent' : 'text-text-dim hover:text-text'
                }`}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill={showFavorites ? '#e8c46c' : 'none'} stroke={showFavorites ? '#e8c46c' : 'currentColor'} strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                Favorites ({favorites.length})
              </button>
            </div>

            <div className="flex items-center gap-2">
              {showFavorites && favorites.length > 0 && (
                <button
                  onClick={handleExportFavorites}
                  className="text-xs text-text-muted hover:text-accent px-2 py-1 border border-border rounded transition-colors cursor-pointer"
                >
                  Export List
                </button>
              )}
              {displayTracks.length > 0 && (
                <button
                  onClick={handleSavePlaylist}
                  disabled={savingPlaylist}
                  className="text-xs bg-[#1DB954] hover:bg-[#1ed760] text-black font-medium px-3 py-1.5 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                >
                  {savingPlaylist ? 'Saving...' : 'Save as Spotify Playlist'}
                </button>
              )}
            </div>
          </div>

          {/* Error state */}
          {error && (
            <div className="text-center py-8 text-danger text-sm">
              {error}
            </div>
          )}

          {/* Loading state */}
          {searchLoading && (
            <div className="space-y-2">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="skeleton h-14 rounded-lg" />
              ))}
            </div>
          )}

          {/* Empty state */}
          {!searchLoading && displayTracks.length === 0 && !error && (
            <div className="text-center py-16">
              <p className="text-text-muted text-lg mb-2">
                {showFavorites ? 'No favorites yet' : 'No tracks to display'}
              </p>
              <p className="text-text-muted text-sm">
                {showFavorites
                  ? 'Heart tracks to add them to your favorites.'
                  : 'Search for tracks or select a preset to get started.'}
              </p>
            </div>
          )}

          {/* Track list */}
          {!searchLoading && displayTracks.length > 0 && (
            <div className="space-y-1.5">
              {displayTracks.map((track, idx) => (
                <TrackCard
                  key={track.id}
                  track={track}
                  rank={idx + 1}
                  isFavorite={isFavorite(track.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
