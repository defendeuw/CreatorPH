'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { mockCreators, niches, locations, CreatorTier } from '../data/mockData';
import FeaturedSection from '../components/FeaturedSection';
import FilterSidebar from '../components/FilterSidebar';
import TierBadge from '../components/TierBadge';

export default function CreatorsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    tiers: ['global', 'city', 'local', 'free'] as CreatorTier[],
    locations: [] as string[],
    niches: [] as string[],
    sortBy: 'featured' as 'featured' | 'newest' | 'popular',
  });

  const filteredCreators = useMemo(() => {
    let filtered = mockCreators;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        c =>
          c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.bio.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Tier filter
    if (filters.tiers.length > 0) {
      filtered = filtered.filter(c => filters.tiers.includes(c.tier));
    }

    // Niche filter
    if (filters.niches.length > 0) {
      filtered = filtered.filter(c => filters.niches.includes(c.niche));
    }

    // Location filter
    if (filters.locations.length > 0) {
      filtered = filtered.filter(c => filters.locations.includes(c.location));
    }

    // Sort
    if (filters.sortBy === 'featured') {
      const tierOrder = { global: 0, city: 1, local: 2, free: 3 };
      filtered = [...filtered].sort((a, b) => tierOrder[a.tier] - tierOrder[b.tier]);
    } else if (filters.sortBy === 'popular') {
      filtered = [...filtered].sort((a, b) => b.stats.totalFollowers - a.stats.totalFollowers);
    } else if (filters.sortBy === 'newest') {
      // For demo, just reverse the order
      filtered = [...filtered].reverse();
    }

    return filtered;
  }, [searchQuery, filters]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">C</span>
              </div>
              <span className="font-accent font-bold text-xl text-gray-900">CreatorPH</span>
            </Link>
            <Link href="/demo-signup" className="btn-primary text-sm px-4 py-2">
              Gawa ng Profile
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Discover Filipino Creators</h1>
          <p className="text-xl text-gray-600">
            Find the perfect creator for your brand or collaboration
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="🔍 Search creators by name, niche, or description..."
            className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:border-primary focus:outline-none text-lg"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Featured Section */}
        <FeaturedSection creators={mockCreators} />

        {/* Main Content with Sidebar */}
        <div className="flex gap-8">
          {/* Filter Sidebar */}
          <FilterSidebar
            filters={filters}
            onFilterChange={setFilters}
            availableLocations={locations.filter(l => l !== 'All')}
            availableNiches={niches.filter(n => n !== 'All')}
          />

          {/* Creator Grid */}
          <div className="flex-1">
            <div className="mb-6">
              <p className="text-gray-600">
                {filteredCreators.length} {filteredCreators.length === 1 ? 'creator' : 'creators'} found
              </p>
            </div>
            {filteredCreators.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCreators.map(creator => (
                  <Link
                    key={creator.id}
                    href={`/${creator.slug}`}
                    className="card hover:scale-105 transition-transform duration-200 cursor-pointer group"
                  >
                    {/* Banner & Profile Image */}
                    <div className="relative -m-6 mb-0">
                      <img
                        src={creator.bannerImage}
                        alt={`${creator.name} banner`}
                        className="w-full h-32 object-cover rounded-t-xl"
                      />
                      <img
                        src={creator.profileImage}
                        alt={creator.name}
                        className="w-20 h-20 rounded-full border-4 border-white absolute -bottom-10 left-1/2 transform -translate-x-1/2"
                      />
                      {creator.tier !== 'free' && (
                        <div className="absolute top-2 right-2">
                          <TierBadge 
                            tier={creator.tier} 
                            tierLocation={creator.tierLocation}
                            badgeIcon={creator.badgeIcon}
                            size="sm"
                          />
                        </div>
                      )}
                    </div>

                    {/* Creator Info */}
                    <div className="mt-12 text-center">
                      <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">
                        {creator.name}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{creator.tagline}</p>

                      {/* Stats */}
                      <div className="flex items-center justify-center gap-4 text-xs text-gray-500 mb-3">
                        <span className="flex items-center gap-1">
                          <span>👁️</span>
                          {(creator.stats.profileViews / 1000).toFixed(1)}K
                        </span>
                        <span className="flex items-center gap-1">
                          <span>👥</span>
                          {(creator.stats.totalFollowers / 1000).toFixed(0)}K
                        </span>
                      </div>

                      {/* Content Badges */}
                      <div className="flex items-center justify-center gap-2 mb-3">
                        {creator.blogPosts && creator.blogPosts.length > 0 && (
                          <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                            📝 {creator.blogPosts.length} posts
                          </span>
                        )}
                        {creator.videos && creator.videos.length > 0 && (
                          <span className="bg-red-50 text-red-600 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                            🎥 {creator.videos.length} videos
                          </span>
                        )}
                      </div>

                      {/* Niche & Location Tags */}
                      <div className="flex items-center justify-center gap-2">
                        <span className="bg-primary/10 text-primary px-2 py-1 rounded-full text-xs font-medium">
                          {creator.niche}
                        </span>
                        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                          📍 {creator.location}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">😕</div>
                <h3 className="text-2xl font-bold mb-2">No creators found</h3>
                <p className="text-gray-600 mb-6">Try different filters or search terms</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setFilters({
                      tiers: ['global', 'city', 'local', 'free'],
                      locations: [],
                      niches: [],
                      sortBy: 'featured',
                    });
                  }}
                  className="btn-secondary"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="mt-16 bg-gradient-to-r from-primary to-accent-purple text-white rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Join Them?</h2>
          <p className="text-xl mb-6 opacity-90">
            Create your FREE profile in 3 minutes and get discovered by brands!
          </p>
          <Link
            href="/demo-signup"
            className="inline-block bg-white text-primary hover:bg-gray-100 font-bold text-lg px-12 py-4 rounded-lg transition-all duration-200 active:scale-95"
          >
            Gawa ng Profile Ngayon! 🚀
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">&copy; 2025 CreatorPH. Made with ❤️ for Filipino creators.</p>
        </div>
      </footer>
    </div>
  );
}
