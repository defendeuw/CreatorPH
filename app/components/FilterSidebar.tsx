'use client';

import { useState } from 'react';
import { CreatorTier } from '../data/mockData';

interface FilterOptions {
  tiers: CreatorTier[];
  locations: string[];
  niches: string[];
  sortBy: 'featured' | 'newest' | 'popular';
}

interface FilterSidebarProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
  availableLocations: string[];
  availableNiches: string[];
}

export default function FilterSidebar({ 
  filters, 
  onFilterChange, 
  availableLocations, 
  availableNiches 
}: FilterSidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleTier = (tier: CreatorTier) => {
    const newTiers = filters.tiers.includes(tier)
      ? filters.tiers.filter(t => t !== tier)
      : [...filters.tiers, tier];
    onFilterChange({ ...filters, tiers: newTiers });
  };

  const toggleLocation = (location: string) => {
    const newLocations = filters.locations.includes(location)
      ? filters.locations.filter(l => l !== location)
      : [...filters.locations, location];
    onFilterChange({ ...filters, locations: newLocations });
  };

  const toggleNiche = (niche: string) => {
    const newNiches = filters.niches.includes(niche)
      ? filters.niches.filter(n => n !== niche)
      : [...filters.niches, niche];
    onFilterChange({ ...filters, niches: newNiches });
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Tier Filter */}
      <div>
        <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
          <span>🏆</span> Featured Tier
        </h3>
        <div className="space-y-2">
          {[
            { tier: 'global' as CreatorTier, label: '💎 Global', color: 'text-yellow-600' },
            { tier: 'city' as CreatorTier, label: '🥈 City', color: 'text-gray-600' },
            { tier: 'local' as CreatorTier, label: '🥉 Local', color: 'text-orange-600' },
            { tier: 'free' as CreatorTier, label: '📍 Free', color: 'text-gray-500' },
          ].map(({ tier, label, color }) => (
            <label key={tier} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
              <input
                type="checkbox"
                checked={filters.tiers.includes(tier)}
                onChange={() => toggleTier(tier)}
                className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <span className={`font-medium ${color}`}>{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Location Filter */}
      <div>
        <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
          <span>📍</span> Location
        </h3>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {availableLocations.map((location) => (
            <label key={location} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
              <input
                type="checkbox"
                checked={filters.locations.includes(location)}
                onChange={() => toggleLocation(location)}
                className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-gray-700">{location}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Niche Filter */}
      <div>
        <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
          <span>🎯</span> Niche
        </h3>
        <div className="space-y-2">
          {availableNiches.map((niche) => (
            <label key={niche} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
              <input
                type="checkbox"
                checked={filters.niches.includes(niche)}
                onChange={() => toggleNiche(niche)}
                className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-gray-700">{niche}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div>
        <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
          <span>🔀</span> Sort By
        </h3>
        <div className="space-y-2">
          {[
            { value: 'featured' as const, label: '⭐ Featured First' },
            { value: 'newest' as const, label: '🆕 Newest' },
            { value: 'popular' as const, label: '🔥 Most Popular' },
          ].map(({ value, label }) => (
            <label key={value} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
              <input
                type="radio"
                name="sort"
                checked={filters.sortBy === value}
                onChange={() => onFilterChange({ ...filters, sortBy: value })}
                className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-gray-700">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      <button
        onClick={() => onFilterChange({
          tiers: ['global', 'city', 'local', 'free'],
          locations: [],
          niches: [],
          sortBy: 'featured',
        })}
        className="w-full py-2 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg transition-colors"
      >
        Clear All Filters
      </button>
    </div>
  );

  return (
    <>
      {/* Mobile Filter Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed bottom-4 right-4 z-40 bg-blue-600 text-white px-6 py-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors flex items-center gap-2 font-semibold"
      >
        <span>🎚️</span>
        Filters
      </button>

      {/* Mobile Modal */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black bg-opacity-50" onClick={() => setIsOpen(false)}>
          <div 
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Filters</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-600 text-3xl font-bold leading-none"
              >
                ×
              </button>
            </div>
            <FilterContent />
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 bg-white rounded-xl shadow-md p-6 sticky top-4 h-fit">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Filters</h2>
        <FilterContent />
      </aside>
    </>
  );
}
