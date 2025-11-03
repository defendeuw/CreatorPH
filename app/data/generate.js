const fs = require('fs');
const content = // Mock data for demo creators

export type CreatorTier = 'free' | 'local' | 'city' | 'global';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  publishedAt: string;
  views: number;
  readTime: string;
}

export interface Video {
  id: string;
  title: string;
  youtubeId: string;
  thumbnailUrl: string;
  views: string;
  publishedAt: string;
  featured: boolean;
}

export interface ProfileTheme {
  primary: string;
  secondary: string;
  accent: string;
  buttonStyle: 'rounded' | 'sharp' | 'pill';
  layout: 'classic' | 'modern' | 'minimal';
}

export interface Creator {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  bio: string;
  niche: string;
  location: string;
  profileImage: string;
  bannerImage: string;
  themeColor: string;
  theme?: ProfileTheme;
  featured: boolean;
  tier: CreatorTier;
  tierLocation?: string;
  badgeIcon: 'none' | 'bronze' | 'silver' | 'gold' | 'diamond';
  socialLinks: {
    platform: string;
    url: string;
    followers: number;
  }[];
  contactInfo: {
    whatsapp?: string;
    email?: string;
    messenger?: string;
  };
  stats: {
    profileViews: number;
    totalFollowers: number;
  };
  blogPosts: BlogPost[];
  videos: Video[];
}

// This will be filled by another script
export const mockCreators: Creator[] = [];

export const niches = ['All', 'Food', 'Travel', 'Tech', 'Lifestyle', 'Beauty', 'Gaming', 'Fitness'];
export const locations = ['All', 'Manila', 'Quezon City', 'Makati', 'Pasig', 'BGC', 'Cebu', 'Davao'];
;
fs.writeFileSync('mockData.ts', content, 'utf8');
console.log('File created successfully');
