import { CreatorTier } from '../data/mockData';

interface TierBadgeProps {
  tier: CreatorTier;
  tierLocation?: string;
  badgeIcon: 'none' | 'bronze' | 'silver' | 'gold' | 'diamond';
  size?: 'sm' | 'md' | 'lg';
}

const tierConfig = {
  global: {
    icon: '💎',
    gradient: 'from-yellow-400 via-yellow-500 to-amber-500',
    textColor: 'text-yellow-900',
    label: 'Philippines Featured',
  },
  city: {
    icon: '🥈',
    gradient: 'from-gray-300 via-gray-400 to-gray-500',
    textColor: 'text-gray-900',
    label: 'City Featured',
  },
  local: {
    icon: '🥉',
    gradient: 'from-orange-400 via-orange-500 to-orange-600',
    textColor: 'text-orange-900',
    label: 'Local Featured',
  },
  free: {
    icon: '',
    gradient: '',
    textColor: '',
    label: '',
  },
};

export default function TierBadge({ tier, tierLocation, badgeIcon, size = 'md' }: TierBadgeProps) {
  if (tier === 'free') return null;

  const config = tierConfig[tier];
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  return (
    <div className="inline-flex items-center gap-2">
      <div
        className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${config.gradient} ${sizeClasses[size]} font-semibold ${config.textColor} shadow-md`}
        title={`${config.label}${tierLocation ? ` - ${tierLocation}` : ''}`}
      >
        <span className="text-lg">{config.icon}</span>
        <span>{config.label}</span>
      </div>
      {tierLocation && (
        <span className="text-sm text-gray-600 font-medium">
          {tierLocation}
        </span>
      )}
    </div>
  );
}
