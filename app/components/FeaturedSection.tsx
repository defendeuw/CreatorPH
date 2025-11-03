import { Creator } from '../data/mockData';
import Link from 'next/link';
import TierBadge from './TierBadge';

interface FeaturedSectionProps {
  creators: Creator[];
}

export default function FeaturedSection({ creators }: FeaturedSectionProps) {
  const featuredCreators = creators.filter(c => c.tier !== 'free');
  
  if (featuredCreators.length === 0) return null;

  // Group by tier
  const globalCreators = featuredCreators.filter(c => c.tier === 'global');
  const cityCreators = featuredCreators.filter(c => c.tier === 'city');
  const localCreators = featuredCreators.filter(c => c.tier === 'local');

  return (
    <section className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        <h2 className="text-3xl font-bold text-gray-900">⭐ Featured Creators</h2>
        <span className="text-sm text-gray-500 font-medium">
          ({featuredCreators.length} featured)
        </span>
      </div>

      {/* Global Featured */}
      {globalCreators.length > 0 && (
        <div className="mb-8">
          <h3 className="text-xl font-bold text-yellow-600 mb-4 flex items-center gap-2">
            <span>💎</span> Philippines Featured
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {globalCreators.map(creator => (
              <FeaturedCard key={creator.id} creator={creator} />
            ))}
          </div>
        </div>
      )}

      {/* City Featured */}
      {cityCreators.length > 0 && (
        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-600 mb-4 flex items-center gap-2">
            <span>🥈</span> City Featured
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {cityCreators.map(creator => (
              <FeaturedCard key={creator.id} creator={creator} />
            ))}
          </div>
        </div>
      )}

      {/* Local Featured */}
      {localCreators.length > 0 && (
        <div className="mb-8">
          <h3 className="text-xl font-bold text-orange-600 mb-4 flex items-center gap-2">
            <span>🥉</span> Local Featured
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {localCreators.map(creator => (
              <FeaturedCard key={creator.id} creator={creator} />
            ))}
          </div>
        </div>
      )}

      <div className="border-t-2 border-gray-200 pt-6 mt-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-1">All Creators</h3>
        <p className="text-gray-600 mb-4">Browse all creators on CreatorPH</p>
      </div>
    </section>
  );
}

function FeaturedCard({ creator }: { creator: Creator }) {
  const tierIcons = {
    global: '💎',
    city: '🥈',
    local: '🥉',
    free: '',
  };

  const tierGradients = {
    global: 'from-yellow-400 to-amber-500',
    city: 'from-gray-300 to-gray-500',
    local: 'from-orange-400 to-orange-600',
    free: 'from-gray-200 to-gray-300',
  };

  return (
    <Link
      href={`/${creator.slug}`}
      className="group relative bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
    >
      {/* Tier Badge Corner */}
      <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${tierGradients[creator.tier]} opacity-90`}>
        <span className="absolute top-2 right-2 text-2xl">
          {tierIcons[creator.tier]}
        </span>
      </div>

      {/* Profile Image */}
      <div className="aspect-square overflow-hidden">
        <img
          src={creator.profileImage}
          alt={creator.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors truncate">
          {creator.name}
        </h3>
        <p className="text-sm text-gray-600 mb-2 truncate">{creator.niche}</p>
        <div className="flex items-center gap-1 text-sm text-gray-500">
          <span>📍</span>
          <span className="truncate">{creator.location}</span>
        </div>
        <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
          <span>👥</span>
          <span className="font-semibold">{(creator.stats.totalFollowers / 1000).toFixed(0)}K</span>
        </div>
      </div>
    </Link>
  );
}
