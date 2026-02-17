import SearchBar from './SearchBar';
import KeySelector from './KeySelector';
import RangeSlider from './RangeSlider';
import TagSelect from './TagSelect';
import { ALL_GENRES, ALL_MOODS, ALL_INSTRUMENTS } from '../utils/genreMapping';

function formatDuration(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function FilterPanel({ filters, onChange, onSearch, searchLoading, visible }) {
  const updateFilter = (updates) => {
    onChange({ ...filters, ...updates });
  };

  return (
    <aside className={`
      ${visible ? 'block' : 'hidden'} lg:block
      w-full lg:w-80 xl:w-[340px] shrink-0
      border-r border-border bg-card/30
      overflow-y-auto
      lg:h-[calc(100vh-theme(spacing.28))]
      fixed lg:static inset-0 top-auto z-20 lg:z-auto
      max-h-[70vh] lg:max-h-none
      rounded-t-2xl lg:rounded-none
      border-t lg:border-t-0
    `}>
      <div className="p-4 space-y-5">
        <SearchBar onSearch={onSearch} loading={searchLoading} />

        <KeySelector
          targetKey={filters.targetKey}
          targetMode={filters.targetMode}
          harmonicCompat={filters.harmonicCompat}
          onChange={updateFilter}
        />

        <RangeSlider
          label="BPM"
          min={40} max={200} step={1}
          value={filters.bpmRange}
          onChange={(v) => updateFilter({ bpmRange: v })}
        />

        <RangeSlider
          label="Year"
          min={1950} max={2026} step={1}
          value={filters.yearRange}
          onChange={(v) => updateFilter({ yearRange: v })}
        />

        <RangeSlider
          label="Duration"
          min={30} max={420} step={15}
          value={filters.durationRange}
          onChange={(v) => updateFilter({ durationRange: v })}
          formatValue={formatDuration}
        />

        <TagSelect
          label="Genre"
          options={ALL_GENRES}
          selected={filters.genres}
          onChange={(v) => updateFilter({ genres: v })}
          accentColor="gold"
        />

        <TagSelect
          label="Mood"
          options={ALL_MOODS}
          selected={filters.moods}
          onChange={(v) => updateFilter({ moods: v })}
          accentColor="blue"
        />

        <TagSelect
          label="Instruments"
          options={ALL_INSTRUMENTS}
          selected={filters.instruments}
          onChange={(v) => updateFilter({ instruments: v })}
          accentColor="green"
        />
      </div>
    </aside>
  );
}
