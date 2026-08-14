import React from 'react';
import { 
  Filter, 
  Calendar, 
  Globe, 
  Tag, 
  Users, 
  Search, 
  RotateCcw,
  SlidersHorizontal
} from 'lucide-react';
import { FilterState } from '../types/dashboard';

interface FilterBarProps {
  filter: FilterState;
  onFilterChange: (newFilter: FilterState) => void;
  availableRegions: string[];
  availableCategories: string[];
  availableSegments: string[];
  onResetFilters: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filter,
  onFilterChange,
  availableRegions,
  availableCategories,
  availableSegments,
  onResetFilters
}) => {
  const handleDatePresetChange = (preset: FilterState['datePreset']) => {
    onFilterChange({
      ...filter,
      datePreset: preset
    });
  };

  const handleRegionToggle = (region: string) => {
    const exists = filter.selectedRegions.includes(region);
    const updated = exists
      ? filter.selectedRegions.filter(r => r !== region)
      : [...filter.selectedRegions, region];
    onFilterChange({ ...filter, selectedRegions: updated });
  };

  const handleCategoryToggle = (category: string) => {
    const exists = filter.selectedCategories.includes(category);
    const updated = exists
      ? filter.selectedCategories.filter(c => c !== category)
      : [...filter.selectedCategories, category];
    onFilterChange({ ...filter, selectedCategories: updated });
  };

  const handleSegmentToggle = (segment: string) => {
    const exists = filter.selectedSegments.includes(segment);
    const updated = exists
      ? filter.selectedSegments.filter(s => s !== segment)
      : [...filter.selectedSegments, segment];
    onFilterChange({ ...filter, selectedSegments: updated });
  };

  const isFiltered =
    filter.datePreset !== 'all' ||
    filter.selectedRegions.length > 0 ||
    filter.selectedCategories.length > 0 ||
    filter.selectedSegments.length > 0 ||
    filter.searchQuery !== '';

  return (
    <div className="w-full glass-panel rounded-2xl p-4 border border-slate-800/80 mb-6 space-y-4">
      {/* Top Controls Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Left: Date Presets Pills */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-semibold text-slate-400 flex items-center gap-1 mr-1">
            <Calendar className="h-3.5 w-3.5 text-cyan-400" /> Timeframe:
          </span>
          {[
            { id: 'all', label: 'All History' },
            { id: '7d', label: 'Last 7 Days' },
            { id: '30d', label: '30 Days' },
            { id: '90d', label: 'Quarter (90d)' },
            { id: 'ytd', label: 'YTD 2026' },
          ].map((preset) => (
            <button
              key={preset.id}
              onClick={() => handleDatePresetChange(preset.id as any)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                filter.datePreset === preset.id
                  ? 'bg-cyan-500 text-white font-semibold shadow-sm shadow-cyan-500/30'
                  : 'bg-slate-900/90 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-700/60'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Search Input & Reset Button */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search product, category, region..."
              value={filter.searchQuery}
              onChange={(e) => onFilterChange({ ...filter, searchQuery: e.target.value })}
              className="w-full pl-8 pr-3 py-1.5 bg-slate-900/90 border border-slate-700/80 rounded-lg text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
            />
          </div>

          {isFiltered && (
            <button
              onClick={onResetFilters}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:bg-rose-500/20 text-xs font-semibold transition"
              title="Reset all slicers"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Slicers Row: Region, Category, Customer Segment pills */}
      <div className="pt-2 border-t border-slate-800/60 flex flex-wrap gap-4 text-xs">
        {/* Regions */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-slate-400 font-medium flex items-center gap-1 mr-1">
            <Globe className="h-3.5 w-3.5 text-indigo-400" /> Region Slicer:
          </span>
          {availableRegions.slice(0, 6).map((reg) => {
            const active = filter.selectedRegions.includes(reg);
            return (
              <button
                key={reg}
                onClick={() => handleRegionToggle(reg)}
                className={`px-2 py-0.5 rounded-md transition border ${
                  active
                    ? 'bg-indigo-600/30 border-indigo-500 text-indigo-300 font-semibold'
                    : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {reg}
              </button>
            );
          })}
        </div>

        {/* Categories */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-slate-400 font-medium flex items-center gap-1 mr-1">
            <Tag className="h-3.5 w-3.5 text-emerald-400" /> Categories:
          </span>
          {availableCategories.slice(0, 5).map((cat) => {
            const active = filter.selectedCategories.includes(cat);
            return (
              <button
                key={cat}
                onClick={() => handleCategoryToggle(cat)}
                className={`px-2 py-0.5 rounded-md transition border ${
                  active
                    ? 'bg-emerald-600/30 border-emerald-500 text-emerald-300 font-semibold'
                    : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Segments */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-slate-400 font-medium flex items-center gap-1 mr-1">
            <Users className="h-3.5 w-3.5 text-amber-400" /> Segment:
          </span>
          {availableSegments.map((seg) => {
            const active = filter.selectedSegments.includes(seg);
            return (
              <button
                key={seg}
                onClick={() => handleSegmentToggle(seg)}
                className={`px-2 py-0.5 rounded-md transition border ${
                  active
                    ? 'bg-amber-600/30 border-amber-500 text-amber-300 font-semibold'
                    : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {seg}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
