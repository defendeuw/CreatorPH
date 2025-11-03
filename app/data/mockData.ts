// Mock data for demo creators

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

export const mockCreators: Creator[] = [
  {
    id: '1',
    slug: 'juan-foodtrip',
    name: 'Juan Dela Cruz',
    tagline: 'Food Vlogger | Street Food Expert',
    bio: 'Tara food trip! Sharing the best street food and affordable eats around Manila. From isaw to sisig, I try it all so you know where to eat!',
    niche: 'Food',
    location: 'Manila',
    profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&h=400&fit=crop',
    themeColor: '#FF6B35',
    theme: {
      primary: '#FF6B35',
      secondary: '#FFA500',
      accent: '#FFD700',
      buttonStyle: 'rounded',
      layout: 'modern',
    },
    featured: true,
    tier: 'global',
    badgeIcon: 'diamond',
    socialLinks: [
      { platform: 'youtube', url: 'https://youtube.com/@juanfoodtrip', followers: 75000 },
      { platform: 'instagram', url: 'https://instagram.com/juanfoodtrip', followers: 45000 },
      { platform: 'tiktok', url: 'https://tiktok.com/@juanfoodtrip', followers: 60000 },
      { platform: 'facebook', url: 'https://facebook.com/juanfoodtrip', followers: 10000 },
    ],
    contactInfo: {
      whatsapp: '+639171234567',
      email: 'juan@foodtrip.ph',
      messenger: 'juanfoodtrip',
    },
    stats: {
      profileViews: 28500,
      totalFollowers: 190000,
    },
    blogPosts: [
      {
        id: '1',
        title: 'New Video Alert! Trying the BEST Sisig in Manila',
        excerpt: 'Just dropped my latest video! I visited 5 different sisig spots in Manila...',
        content: 'Hey food trippers! Just uploaded a new video where I try the BEST sisig in Manila!\n\nVisited 5 spots:\n1. Aling Lucing - The OG sisig\n2. Gerry\'s Grill - Modern take\n3. Manam - Fusion sisig\n4. Street vendor sa Taft - Budget option\n5. Aristocrat - Classic\n\nWatch the full video on my YouTube channel! Link in bio. 🔥\n\nWhich one do you think won? Comment your guess!',
        publishedAt: '2025-11-02',
        views: 4200,
        readTime: '2 min read',
      },
      {
        id: '2',
        title: 'Thank You For 50K Subscribers!',
        excerpt: 'WOW! We hit 50K on YouTube! Thank you so much for the support...',
        content: 'I can\'t believe we hit 50K subscribers on YouTube! 🎉\n\nMga ka-foodtrip, maraming salamat po sa support niyo! From my first video trying sisig sa Pampanga to now, it\'s been an amazing journey.\n\nTo celebrate, I\'m planning something special:\n- 50K Giveaway (announcement soon!)\n- Collab with another food vlogger\n- Trying your food suggestions!\n\nComment below your dream collab or restaurant you want me to visit!',
        publishedAt: '2025-10-30',
        views: 5800,
        readTime: '3 min read',
      },
      {
        id: '3',
        title: 'Top 10 Street Foods Under P50',
        excerpt: 'Budget food trip! Here are my top 10 favorite street foods all under P50...',
        content: '**Top 10 Street Foods Under P50:**\n\n1. Isaw (P30)\n2. Kwek-kwek (P20)\n3. Fish balls (P25)\n4. Banana cue (P15)\n5. Turon (P20)\n6. Taho (P15)\n7. Lugaw (P35)\n8. Siomai (P30)\n9. Squid balls (P25)\n10. Kikiam (P30)\n\nTotal budget: P265 for all 10! Perfect for students or anyone on a budget. Which one is your favorite? 🍡',
        publishedAt: '2025-10-25',
        views: 6500,
        readTime: '4 min read',
      },
    ],
    videos: [
      {
        id: '1',
        title: 'BEST SISIG in Manila Challenge! | Top 5 Sisig Spots 2025',
        youtubeId: 'dQw4w9WgXcQ',
        thumbnailUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=225&fit=crop',
        views: '42K',
        publishedAt: '2025-11-01',
        featured: true,
      },
      {
        id: '2',
        title: 'Jollibee Hacks You NEED To Know! (Secret Menu Items)',
        youtubeId: 'dQw4w9WgXcQ',
        thumbnailUrl: 'https://images.unsplash.com/photo-1542574271-7f3b92e6c821?w=400&h=225&fit=crop',
        views: '35K',
        publishedAt: '2025-10-25',
        featured: false,
      },
      {
        id: '3',
        title: 'Manila Street Food Tour | P500 Budget Challenge',
        youtubeId: 'dQw4w9WgXcQ',
        thumbnailUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=225&fit=crop',
        views: '28K',
        publishedAt: '2025-10-20',
        featured: false,
      },
      {
        id: '4',
        title: 'Trying EVERY Filipino Breakfast For A Week',
        youtubeId: 'dQw4w9WgXcQ',
        thumbnailUrl: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=400&h=225&fit=crop',
        views: '31K',
        publishedAt: '2025-10-15',
        featured: false,
      },
    ],
  },
  {
    id: '2',
    slug: 'maria-sarap',
    name: 'Maria Santos',
    tagline: 'Home Cook | Filipino Recipes',
    bio: 'Matuto ng easy Filipino recipes! I share simple cooking tutorials perfect for beginners. From adobo to sinigang, I got you covered!',
    niche: 'Food',
    location: 'Quezon City',
    profileImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1200&h=400&fit=crop',
    themeColor: '#06D6A0',
    theme: {
      primary: '#06D6A0',
      secondary: '#00A878',
      accent: '#05C3A5',
      buttonStyle: 'pill',
      layout: 'classic',
    },
    featured: true,
    tier: 'city',
    tierLocation: 'Metro Manila',
    badgeIcon: 'silver',
    socialLinks: [
      { platform: 'youtube', url: 'https://youtube.com/@mariasarap', followers: 120000 },
      { platform: 'instagram', url: 'https://instagram.com/mariasarap', followers: 85000 },
      { platform: 'facebook', url: 'https://facebook.com/mariasarap', followers: 20000 },
    ],
    contactInfo: {
      whatsapp: '+639181234567',
      email: 'maria@sarap.ph',
      messenger: 'mariasarap',
    },
    stats: {
      profileViews: 42000,
      totalFollowers: 225000,
    },
    blogPosts: [
      {
        id: '4',
        title: 'Easy Adobo Recipe (Beginners Guide)',
        excerpt: 'My foolproof adobo recipe that never fails! Perfect for beginners...',
        content: '**Ingredients:**\n- 1kg chicken\n- 1/2 cup soy sauce\n- 1/4 cup vinegar\n- 6 cloves garlic\n- 2 bay leaves\n- 1 tsp peppercorns\n\n**Steps:**\n1. Marinate chicken in soy sauce and vinegar for 30 mins\n2. Saute garlic\n3. Add chicken and marinade\n4. Add bay leaves and peppercorns\n5. Simmer for 30-40 minutes\n\nGanyan lang! Super easy and masarap guaranteed! 🍗',
        publishedAt: '2025-11-01',
        views: 3500,
        readTime: '3 min read',
      },
      {
        id: '5',
        title: 'Meal Prep Sundays: Filipino Edition',
        excerpt: 'How I prep my meals for the whole week. Time-saving tips and tricks...',
        content: 'Every Sunday, I spend 2-3 hours prepping meals for the week. Here\'s my system:\n\n**Sunday Morning:**\n- Buy groceries (lista ready sa notes app)\n- Prep vegetables (wash, cut, store)\n\n**Sunday Afternoon:**\n- Cook 3 main dishes\n- Portion into containers\n- Label and freeze\n\n**My Go-To Dishes:**\n1. Adobo (lasts 5 days)\n2. Menudo (freezable)\n3. Giniling (versatile)\n4. Sinigang mix (quick assembly)\n\nPara sa busy moms and working professionals, lifesaver ito!',
        publishedAt: '2025-10-28',
        views: 2800,
        readTime: '4 min read',
      },
    ],
    videos: [
      {
        id: '5',
        title: '30-Minute Adobo Recipe | Quick & Easy Filipino Food',
        youtubeId: 'dQw4w9WgXcQ',
        thumbnailUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=225&fit=crop',
        views: '45K',
        publishedAt: '2025-10-28',
        featured: true,
      },
      {
        id: '6',
        title: 'Budget-Friendly Sinigang Recipe (Under P200!)',
        youtubeId: 'dQw4w9WgXcQ',
        thumbnailUrl: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=225&fit=crop',
        views: '32K',
        publishedAt: '2025-10-22',
        featured: false,
      },
      {
        id: '7',
        title: 'Meal Prep Sunday: 5 Filipino Dishes in 2 Hours',
        youtubeId: 'dQw4w9WgXcQ',
        thumbnailUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=225&fit=crop',
        views: '28K',
        publishedAt: '2025-10-18',
        featured: false,
      },
    ],
  },
  {
    id: '3',
    slug: 'sofia-travels',
    name: 'Sofia Garcia',
    tagline: 'Travel Vlogger | Exploring PH',
    bio: 'Showing you the beauty of the Philippines one island at a time! Budget-friendly travel tips and hidden gems. Tara, travel tayo!',
    niche: 'Travel',
    location: 'Cebu',
    profileImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200&h=400&fit=crop',
    themeColor: '#0ABAB5',
    theme: {
      primary: '#0ABAB5',
      secondary: '#088F8F',
      accent: '#20B2AA',
      buttonStyle: 'sharp',
      layout: 'minimal',
    },
    featured: true,
    tier: 'local',
    tierLocation: 'Cebu City',
    badgeIcon: 'bronze',
    socialLinks: [
      { platform: 'youtube', url: 'https://youtube.com/@sofiatravels', followers: 95000 },
      { platform: 'instagram', url: 'https://instagram.com/sofiatravels', followers: 120000 },
      { platform: 'tiktok', url: 'https://tiktok.com/@sofiatravels', followers: 200000 },
      { platform: 'facebook', url: 'https://facebook.com/sofiatravels', followers: 85000 },
    ],
    contactInfo: {
      whatsapp: '+639321234567',
      email: 'sofia@travels.ph',
      messenger: 'sofiatravels',
    },
    stats: {
      profileViews: 35200,
      totalFollowers: 500000,
    },
    blogPosts: [
      {
        id: '6',
        title: 'Cebu Hidden Gems: 10 Places Tourists Miss',
        excerpt: 'Beyond the usual tourist spots - discover the real Cebu...',
        content: 'Been living in Cebu for 5 years and these are my favorite non-touristy spots:\n\n1. **Sirao Flower Garden** - Little Amsterdam of Cebu\n2. **Temple of Leah** - Best for sunset photos\n3. **Tops Lookout** - 360 degree city view\n4. **Busay** - Local restaurants with a view\n5. **Sibonga Beach** - Less crowded than Moalboal\n\n...and 5 more in the full blog post! Save this for your next Cebu trip.',
        publishedAt: '2025-10-30',
        views: 5200,
        readTime: '6 min read',
      },
      {
        id: '7',
        title: 'Budget Island Hopping Guide: Mactan Edition',
        excerpt: 'How to island hop in Mactan for under P1,500 per person...',
        content: '**Total Cost Breakdown:**\n- Boat rental (shared): P800\n- Entrance fees: P200\n- Food/drinks: P300\n- Snorkeling gear: P200\n\n**Included Islands:**\n- Nalusuan Island\n- Caohagan Island\n- Hilutungan Island\n\n**Pro Tips:**\n- Book directly with boat operators\n- Go on weekdays for better rates\n- Bring your own food and drinks\n- Start early (7 AM) to avoid crowds\n\nTara, book na! DM me for boat contacts.',
        publishedAt: '2025-10-25',
        views: 4100,
        readTime: '5 min read',
      },
    ],
    videos: [
      {
        id: '8',
        title: 'CEBU TRAVEL GUIDE 2025 | Budget Itinerary P5K for 3 Days',
        youtubeId: 'dQw4w9WgXcQ',
        thumbnailUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=225&fit=crop',
        views: '62K',
        publishedAt: '2025-10-29',
        featured: true,
      },
      {
        id: '9',
        title: 'Island Hopping in Mactan | Vlog + Drone Shots',
        youtubeId: 'dQw4w9WgXcQ',
        thumbnailUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=225&fit=crop',
        views: '48K',
        publishedAt: '2025-10-23',
        featured: false,
      },
      {
        id: '10',
        title: 'Solo Female Travel: Is Cebu Safe? (Honest Review)',
        youtubeId: 'dQw4w9WgXcQ',
        thumbnailUrl: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=225&fit=crop',
        views: '35K',
        publishedAt: '2025-10-18',
        featured: false,
      },
    ],
  },
  {
    id: '4',
    slug: 'tech-mike',
    name: 'Michael Tan',
    tagline: 'Tech Reviewer | Gadget Expert',
    bio: 'Latest tech reviews and comparisons! From smartphones to laptops, helping Filipinos make smart tech decisions. Real talk, no BS.',
    niche: 'Tech',
    location: 'BGC',
    profileImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=400&fit=crop',
    themeColor: '#6366F1',
    theme: {
      primary: '#6366F1',
      secondary: '#4F46E5',
      accent: '#818CF8',
      buttonStyle: 'sharp',
      layout: 'modern',
    },
    featured: true,
    tier: 'global',
    badgeIcon: 'gold',
    socialLinks: [
      { platform: 'youtube', url: 'https://youtube.com/@techmike', followers: 250000 },
      { platform: 'instagram', url: 'https://instagram.com/techmike', followers: 95000 },
      { platform: 'tiktok', url: 'https://tiktok.com/@techmike', followers: 180000 },
    ],
    contactInfo: {
      whatsapp: '+639175551234',
      email: 'mike@techreviews.ph',
    },
    stats: {
      profileViews: 55000,
      totalFollowers: 525000,
    },
    blogPosts: [
      {
        id: '8',
        title: 'Best Budget Phones 2025: Under P15K',
        excerpt: 'Top 5 budget phones that won\'t break the bank but perform like flagships...',
        content: '**Top 5 Budget Phones:**\n\n1. Xiaomi Redmi Note 13 Pro - P12,999\n2. Realme 11 Pro - P14,499\n3. Samsung Galaxy A54 - P14,990\n4. Poco X6 - P11,999\n5. Infinix Note 30 - P9,999\n\nAll tested personally for gaming, camera, battery life. Full comparison video on my channel!',
        publishedAt: '2025-11-02',
        views: 8500,
        readTime: '5 min read',
      },
    ],
    videos: [
      {
        id: '11',
        title: 'iPhone 16 vs Samsung S24: Honest Comparison (Philippines)',
        youtubeId: 'dQw4w9WgXcQ',
        thumbnailUrl: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400&h=225&fit=crop',
        views: '125K',
        publishedAt: '2025-11-01',
        featured: true,
      },
    ],
  },
  {
    id: '5',
    slug: 'beauty-aira',
    name: 'Aira Mendoza',
    tagline: 'Beauty Guru | Makeup Artist',
    bio: 'Affordable beauty tips para sa Pinay! Sharing makeup tutorials, skincare routines, and product reviews. Glow up tayo!',
    niche: 'Beauty',
    location: 'Makati',
    profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1200&h=400&fit=crop',
    themeColor: '#EC4899',
    theme: {
      primary: '#EC4899',
      secondary: '#DB2777',
      accent: '#F9A8D4',
      buttonStyle: 'pill',
      layout: 'classic',
    },
    featured: true,
    tier: 'city',
    tierLocation: 'Metro Manila',
    badgeIcon: 'silver',
    socialLinks: [
      { platform: 'instagram', url: 'https://instagram.com/beautyaira', followers: 185000 },
      { platform: 'tiktok', url: 'https://tiktok.com/@beautyaira', followers: 320000 },
      { platform: 'youtube', url: 'https://youtube.com/@beautyaira', followers: 140000 },
    ],
    contactInfo: {
      whatsapp: '+639181119876',
      email: 'aira@beauty.ph',
      messenger: 'beautyaira',
    },
    stats: {
      profileViews: 62000,
      totalFollowers: 645000,
    },
    blogPosts: [
      {
        id: '9',
        title: 'My Everyday Makeup Routine (Under 15 Minutes!)',
        excerpt: 'Quick and easy makeup for busy mornings - perfect for work or school...',
        content: '**Products I Use:**\n- Sunscreen (non-negotiable!)\n- BB Cream\n- Concealer\n- Powder\n- Brow pencil\n- Mascara\n- Lip tint\n\nTotal cost: Under P1,500! Links in bio.',
        publishedAt: '2025-11-01',
        views: 6200,
        readTime: '3 min read',
      },
    ],
    videos: [
      {
        id: '12',
        title: 'GRWM: Office Makeup Look | Natural & Professional',
        youtubeId: 'dQw4w9WgXcQ',
        thumbnailUrl: 'https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=400&h=225&fit=crop',
        views: '95K',
        publishedAt: '2025-10-30',
        featured: true,
      },
    ],
  },
  {
    id: '6',
    slug: 'gaming-josh',
    name: 'Josh Rivera',
    tagline: 'Pro Gamer | Streamer',
    bio: 'Mobile Legends, Valorant, and more! Streaming daily, teaching strategies, and having fun. Let\'s rank up together!',
    niche: 'Gaming',
    location: 'Pasig',
    profileImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&h=400&fit=crop',
    themeColor: '#8B5CF6',
    theme: {
      primary: '#8B5CF6',
      secondary: '#7C3AED',
      accent: '#A78BFA',
      buttonStyle: 'rounded',
      layout: 'minimal',
    },
    featured: false,
    tier: 'city',
    tierLocation: 'Metro Manila',
    badgeIcon: 'bronze',
    socialLinks: [
      { platform: 'youtube', url: 'https://youtube.com/@gamingjosh', followers: 88000 },
      { platform: 'facebook', url: 'https://facebook.com/gamingjosh', followers: 95000 },
      { platform: 'tiktok', url: 'https://tiktok.com/@gamingjosh', followers: 125000 },
    ],
    contactInfo: {
      messenger: 'gamingjosh',
      email: 'josh@gaming.ph',
    },
    stats: {
      profileViews: 28000,
      totalFollowers: 308000,
    },
    blogPosts: [],
    videos: [
      {
        id: '13',
        title: 'Mobile Legends: Mythic Glory Guide (Season 32)',
        youtubeId: 'dQw4w9WgXcQ',
        thumbnailUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=225&fit=crop',
        views: '52K',
        publishedAt: '2025-10-28',
        featured: true,
      },
    ],
  },
  {
    id: '7',
    slug: 'fitness-carlo',
    name: 'Carlo Santos',
    tagline: 'Fitness Coach | Gym Tips',
    bio: 'Your online fitness buddy! Sharing workouts, meal plans, and motivation. No gym? No problem! Home workouts para sa lahat.',
    niche: 'Fitness',
    location: 'Quezon City',
    profileImage: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&h=400&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=400&fit=crop',
    themeColor: '#10B981',
    theme: {
      primary: '#10B981',
      secondary: '#059669',
      accent: '#34D399',
      buttonStyle: 'rounded',
      layout: 'modern',
    },
    featured: false,
    tier: 'local',
    tierLocation: 'Quezon City',
    badgeIcon: 'bronze',
    socialLinks: [
      { platform: 'instagram', url: 'https://instagram.com/fitnesscarlo', followers: 65000 },
      { platform: 'tiktok', url: 'https://tiktok.com/@fitnesscarlo', followers: 92000 },
      { platform: 'youtube', url: 'https://youtube.com/@fitnesscarlo', followers: 48000 },
    ],
    contactInfo: {
      whatsapp: '+639177778888',
      email: 'carlo@fitness.ph',
    },
    stats: {
      profileViews: 22000,
      totalFollowers: 205000,
    },
    blogPosts: [
      {
        id: '10',
        title: '30-Day Home Workout Challenge (No Equipment)',
        excerpt: 'Transform your body at home! Complete workout plan with daily routines...',
        content: '**Week 1-2: Building Foundation**\n- Push-ups\n- Squats\n- Planks\n- Lunges\n\n**Week 3-4: Intensity Up**\n- Burpees\n- Mountain climbers\n- Jump squats\n\nFull program in my YouTube channel. Let\'s go!',
        publishedAt: '2025-10-29',
        views: 4500,
        readTime: '4 min read',
      },
    ],
    videos: [],
  },
  {
    id: '8',
    slug: 'lifestyle-jen',
    name: 'Jennifer Cruz',
    tagline: 'Lifestyle Vlogger | Mom Life',
    bio: 'Hi! I\'m a working mom sharing life hacks, home organization tips, and everyday adventures. Making life easier one tip at a time!',
    niche: 'Lifestyle',
    location: 'Manila',
    profileImage: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1200&h=400&fit=crop',
    themeColor: '#F59E0B',
    theme: {
      primary: '#F59E0B',
      secondary: '#D97706',
      accent: '#FCD34D',
      buttonStyle: 'pill',
      layout: 'classic',
    },
    featured: false,
    tier: 'free',
    badgeIcon: 'none',
    socialLinks: [
      { platform: 'facebook', url: 'https://facebook.com/lifestylejen', followers: 35000 },
      { platform: 'instagram', url: 'https://instagram.com/lifestylejen', followers: 28000 },
    ],
    contactInfo: {
      messenger: 'lifestylejen',
    },
    stats: {
      profileViews: 8500,
      totalFollowers: 63000,
    },
    blogPosts: [],
    videos: [],
  },
  {
    id: '9',
    slug: 'pet-lover-anna',
    name: 'Anna Reyes',
    tagline: 'Pet Care | Dog Mom',
    bio: 'Fur mom of 3 aspins! Sharing pet care tips, vet advice, and the joys of having rescue dogs. Adopt, don\'t shop!',
    niche: 'Lifestyle',
    location: 'Davao',
    profileImage: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1200&h=400&fit=crop',
    themeColor: '#EF4444',
    theme: {
      primary: '#EF4444',
      secondary: '#DC2626',
      accent: '#FCA5A5',
      buttonStyle: 'rounded',
      layout: 'minimal',
    },
    featured: false,
    tier: 'local',
    tierLocation: 'Davao City',
    badgeIcon: 'bronze',
    socialLinks: [
      { platform: 'tiktok', url: 'https://tiktok.com/@petloveranna', followers: 145000 },
      { platform: 'instagram', url: 'https://instagram.com/petloveranna', followers: 72000 },
      { platform: 'facebook', url: 'https://facebook.com/petloveranna', followers: 58000 },
    ],
    contactInfo: {
      messenger: 'petloveranna',
      email: 'anna@pets.ph',
    },
    stats: {
      profileViews: 18500,
      totalFollowers: 275000,
    },
    blogPosts: [],
    videos: [],
  },
  {
    id: '10',
    slug: 'art-marco',
    name: 'Marco Santos',
    tagline: 'Digital Artist | Illustrator',
    bio: 'Filipino artist creating digital art, illustrations, and designs. Commission open! Let me bring your ideas to life.',
    niche: 'Art',
    location: 'Baguio',
    profileImage: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=400&h=400&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1561998338-13ad7883b20f?w=1200&h=400&fit=crop',
    themeColor: '#06B6D4',
    theme: {
      primary: '#06B6D4',
      secondary: '#0891B2',
      accent: '#67E8F9',
      buttonStyle: 'sharp',
      layout: 'modern',
    },
    featured: false,
    tier: 'free',
    badgeIcon: 'none',
    socialLinks: [
      { platform: 'instagram', url: 'https://instagram.com/artmarco', followers: 42000 },
      { platform: 'tiktok', url: 'https://tiktok.com/@artmarco', followers: 38000 },
    ],
    contactInfo: {
      email: 'marco@art.ph',
    },
    stats: {
      profileViews: 12000,
      totalFollowers: 80000,
    },
    blogPosts: [],
    videos: [],
  },
  {
    id: '11',
    slug: 'music-ria',
    name: 'Ria Fernandez',
    tagline: 'Singer-Songwriter | Cover Artist',
    bio: 'Kumanta tayo! Original songs and covers of your favorite OPM and international hits. Music is life!',
    niche: 'Music',
    location: 'Iloilo',
    profileImage: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400&h=400&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1200&h=400&fit=crop',
    themeColor: '#A855F7',
    theme: {
      primary: '#A855F7',
      secondary: '#9333EA',
      accent: '#C084FC',
      buttonStyle: 'pill',
      layout: 'classic',
    },
    featured: true,
    tier: 'city',
    tierLocation: 'Iloilo City',
    badgeIcon: 'silver',
    socialLinks: [
      { platform: 'youtube', url: 'https://youtube.com/@musicria', followers: 125000 },
      { platform: 'spotify', url: 'https://spotify.com/musicria', followers: 85000 },
      { platform: 'tiktok', url: 'https://tiktok.com/@musicria', followers: 195000 },
    ],
    contactInfo: {
      email: 'ria@music.ph',
      messenger: 'musicria',
    },
    stats: {
      profileViews: 38000,
      totalFollowers: 405000,
    },
    blogPosts: [],
    videos: [
      {
        id: '14',
        title: 'Tadhana - Up Dharma Down (Acoustic Cover)',
        youtubeId: 'dQw4w9WgXcQ',
        thumbnailUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=225&fit=crop',
        views: '88K',
        publishedAt: '2025-10-27',
        featured: true,
      },
    ],
  },
  {
    id: '12',
    slug: 'business-alex',
    name: 'Alex Gomez',
    tagline: 'Entrepreneur | Business Tips',
    bio: 'Started from zero, now running 3 businesses! Sharing tips on entrepreneurship, online selling, and financial freedom.',
    niche: 'Business',
    location: 'Makati',
    profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=400&fit=crop',
    themeColor: '#14B8A6',
    theme: {
      primary: '#14B8A6',
      secondary: '#0D9488',
      accent: '#5EEAD4',
      buttonStyle: 'sharp',
      layout: 'minimal',
    },
    featured: true,
    tier: 'global',
    badgeIcon: 'gold',
    socialLinks: [
      { platform: 'facebook', url: 'https://facebook.com/businessalex', followers: 185000 },
      { platform: 'youtube', url: 'https://youtube.com/@businessalex', followers: 165000 },
      { platform: 'instagram', url: 'https://instagram.com/businessalex', followers: 92000 },
    ],
    contactInfo: {
      whatsapp: '+639178889999',
      email: 'alex@business.ph',
      messenger: 'businessalex',
    },
    stats: {
      profileViews: 48000,
      totalFollowers: 442000,
    },
    blogPosts: [
      {
        id: '11',
        title: 'How I Made My First Million in Online Business',
        excerpt: 'The complete story of my journey from employee to entrepreneur...',
        content: '**My Journey:**\n\n2019: Started side hustle while employed\n2020: Quit corporate job\n2021: First 6-figure month\n2022: Opened 2nd business\n2025: Running 3 successful brands\n\nKey lessons and strategies in full blog post!',
        publishedAt: '2025-10-31',
        views: 12500,
        readTime: '8 min read',
      },
    ],
    videos: [],
  },
  {
    id: '13',
    slug: 'comedy-tony',
    name: 'Tony Velasco',
    tagline: 'Comedian | Content Creator',
    bio: 'Making Filipinos laugh one video at a time! Daily dose of comedy, skits, and parodies. Tawa muna!',
    niche: 'Entertainment',
    location: 'Manila',
    profileImage: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=400&h=400&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1200&h=400&fit=crop',
    themeColor: '#F97316',
    theme: {
      primary: '#F97316',
      secondary: '#EA580C',
      accent: '#FDBA74',
      buttonStyle: 'rounded',
      layout: 'modern',
    },
    featured: false,
    tier: 'free',
    badgeIcon: 'none',
    socialLinks: [
      { platform: 'tiktok', url: 'https://tiktok.com/@comedytony', followers: 425000 },
      { platform: 'facebook', url: 'https://facebook.com/comedytony', followers: 280000 },
      { platform: 'youtube', url: 'https://youtube.com/@comedytony', followers: 95000 },
    ],
    contactInfo: {
      messenger: 'comedytony',
    },
    stats: {
      profileViews: 32000,
      totalFollowers: 800000,
    },
    blogPosts: [],
    videos: [],
  },
  {
    id: '14',
    slug: 'fashion-dani',
    name: 'Daniella Torres',
    tagline: 'Fashion Blogger | Style Tips',
    bio: 'Ukay finds, thrift hauls, and budget-friendly fashion! Proving you can look expensive without spending much. Let\'s slay!',
    niche: 'Fashion',
    location: 'BGC',
    profileImage: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&h=400&fit=crop',
    themeColor: '#E11D48',
    theme: {
      primary: '#E11D48',
      secondary: '#BE123C',
      accent: '#FDA4AF',
      buttonStyle: 'pill',
      layout: 'classic',
    },
    featured: true,
    tier: 'city',
    tierLocation: 'Metro Manila',
    badgeIcon: 'silver',
    socialLinks: [
      { platform: 'instagram', url: 'https://instagram.com/fashiondani', followers: 215000 },
      { platform: 'tiktok', url: 'https://tiktok.com/@fashiondani', followers: 285000 },
      { platform: 'youtube', url: 'https://youtube.com/@fashiondani', followers: 78000 },
    ],
    contactInfo: {
      email: 'dani@fashion.ph',
      messenger: 'fashiondani',
    },
    stats: {
      profileViews: 42000,
      totalFollowers: 578000,
    },
    blogPosts: [],
    videos: [],
  },
  {
    id: '15',
    slug: 'photography-luis',
    name: 'Luis Mercado',
    tagline: 'Photographer | Visual Storyteller',
    bio: 'Capturing the beauty of the Philippines through my lens. Wedding, events, and portrait photography. DM for bookings!',
    niche: 'Photography',
    location: 'Cebu',
    profileImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1200&h=400&fit=crop',
    themeColor: '#64748B',
    theme: {
      primary: '#64748B',
      secondary: '#475569',
      accent: '#94A3B8',
      buttonStyle: 'sharp',
      layout: 'minimal',
    },
    featured: false,
    tier: 'local',
    tierLocation: 'Cebu City',
    badgeIcon: 'bronze',
    socialLinks: [
      { platform: 'instagram', url: 'https://instagram.com/photographyluis', followers: 52000 },
      { platform: 'facebook', url: 'https://facebook.com/photographyluis', followers: 38000 },
    ],
    contactInfo: {
      whatsapp: '+639325556789',
      email: 'luis@photography.ph',
    },
    stats: {
      profileViews: 15000,
      totalFollowers: 90000,
    },
    blogPosts: [],
    videos: [],
  },
  {
    id: '16',
    slug: 'mommy-vlog-cess',
    name: 'Cessa Mae Ramos',
    tagline: 'Mommy Vlogger | Family Life',
    bio: 'Mom of 2 sharing our family adventures, parenting tips, and everyday chaos. Real mom life, no filters!',
    niche: 'Lifestyle',
    location: 'Quezon City',
    profileImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200&h=400&fit=crop',
    themeColor: '#FBB6CE',
    theme: {
      primary: '#FBB6CE',
      secondary: '#F687B3',
      accent: '#FED7E2',
      buttonStyle: 'rounded',
      layout: 'classic',
    },
    featured: false,
    tier: 'free',
    badgeIcon: 'none',
    socialLinks: [
      { platform: 'youtube', url: 'https://youtube.com/@mommyvlogcess', followers: 45000 },
      { platform: 'facebook', url: 'https://facebook.com/mommyvlogcess', followers: 68000 },
      { platform: 'tiktok', url: 'https://tiktok.com/@mommyvlogcess', followers: 92000 },
    ],
    contactInfo: {
      messenger: 'mommyvlogcess',
    },
    stats: {
      profileViews: 18000,
      totalFollowers: 205000,
    },
    blogPosts: [],
    videos: [],
  },
  {
    id: '17',
    slug: 'auto-carl',
    name: 'Carl Automotive',
    tagline: 'Car Reviews | Auto Expert',
    bio: 'Everything cars! Reviews, maintenance tips, and buying guides. Helping Filipinos make smart car decisions.',
    niche: 'Automotive',
    location: 'Pasig',
    profileImage: 'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=400&h=400&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&h=400&fit=crop',
    themeColor: '#334155',
    theme: {
      primary: '#334155',
      secondary: '#1E293B',
      accent: '#64748B',
      buttonStyle: 'sharp',
      layout: 'modern',
    },
    featured: false,
    tier: 'local',
    tierLocation: 'Metro Manila',
    badgeIcon: 'bronze',
    socialLinks: [
      { platform: 'youtube', url: 'https://youtube.com/@autocarl', followers: 112000 },
      { platform: 'facebook', url: 'https://facebook.com/autocarl', followers: 85000 },
      { platform: 'instagram', url: 'https://instagram.com/autocarl', followers: 42000 },
    ],
    contactInfo: {
      email: 'carl@automotive.ph',
    },
    stats: {
      profileViews: 24000,
      totalFollowers: 239000,
    },
    blogPosts: [],
    videos: [],
  },
  {
    id: '18',
    slug: 'plant-mom-gina',
    name: 'Gina Verde',
    tagline: 'Plant Mom | Urban Gardening',
    bio: 'Turning my condo into a jungle! Tips on indoor plants, urban gardening, and plant care. Let\'s grow together!',
    niche: 'Lifestyle',
    location: 'Makati',
    profileImage: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&h=400&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=1200&h=400&fit=crop',
    themeColor: '#22C55E',
    theme: {
      primary: '#22C55E',
      secondary: '#16A34A',
      accent: '#86EFAC',
      buttonStyle: 'pill',
      layout: 'minimal',
    },
    featured: false,
    tier: 'free',
    badgeIcon: 'none',
    socialLinks: [
      { platform: 'instagram', url: 'https://instagram.com/plantmomgina', followers: 38000 },
      { platform: 'tiktok', url: 'https://tiktok.com/@plantmomgina', followers: 55000 },
    ],
    contactInfo: {
      messenger: 'plantmomgina',
    },
    stats: {
      profileViews: 9500,
      totalFollowers: 93000,
    },
    blogPosts: [],
    videos: [],
  },
  {
    id: '19',
    slug: 'dance-crew-phx',
    name: 'PHX Dance Crew',
    tagline: 'Dance Crew | Choreographers',
    bio: 'Manila\'s hottest dance crew! Tutorials, performances, and dance battles. Join our workshops!',
    niche: 'Dance',
    location: 'Manila',
    profileImage: 'https://images.unsplash.com/photo-1504439904031-93ded9f93e4e?w=400&h=400&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=1200&h=400&fit=crop',
    themeColor: '#DC2626',
    theme: {
      primary: '#DC2626',
      secondary: '#B91C1C',
      accent: '#FCA5A5',
      buttonStyle: 'rounded',
      layout: 'modern',
    },
    featured: true,
    tier: 'city',
    tierLocation: 'Metro Manila',
    badgeIcon: 'silver',
    socialLinks: [
      { platform: 'tiktok', url: 'https://tiktok.com/@phxdancecrew', followers: 385000 },
      { platform: 'youtube', url: 'https://youtube.com/@phxdancecrew', followers: 155000 },
      { platform: 'instagram', url: 'https://instagram.com/phxdancecrew', followers: 128000 },
    ],
    contactInfo: {
      email: 'crew@phxdance.ph',
      messenger: 'phxdancecrew',
    },
    stats: {
      profileViews: 52000,
      totalFollowers: 668000,
    },
    blogPosts: [],
    videos: [],
  },
  {
    id: '20',
    slug: 'finance-nina',
    name: 'Nina Salvador',
    tagline: 'Financial Advisor | Money Tips',
    bio: 'Let\'s talk about money! Personal finance, investments, and financial literacy para sa Pinoy. Yaman tayo!',
    niche: 'Finance',
    location: 'BGC',
    profileImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=1200&h=400&fit=crop',
    themeColor: '#059669',
    theme: {
      primary: '#059669',
      secondary: '#047857',
      accent: '#6EE7B7',
      buttonStyle: 'sharp',
      layout: 'minimal',
    },
    featured: true,
    tier: 'global',
    badgeIcon: 'gold',
    socialLinks: [
      { platform: 'youtube', url: 'https://youtube.com/@financenina', followers: 185000 },
      { platform: 'facebook', url: 'https://facebook.com/financenina', followers: 145000 },
      { platform: 'instagram', url: 'https://instagram.com/financenina', followers: 98000 },
    ],
    contactInfo: {
      whatsapp: '+639189997777',
      email: 'nina@finance.ph',
    },
    stats: {
      profileViews: 45000,
      totalFollowers: 428000,
    },
    blogPosts: [
      {
        id: '12',
        title: 'How to Save P100K in 1 Year (Realistic Guide)',
        excerpt: 'Step-by-step guide to saving your first 100K even with average salary...',
        content: '**The Strategy:**\n\n1. Track your expenses (30 days)\n2. Cut unnecessary costs\n3. Automate savings (pay yourself first)\n4. Side hustle income\n5. Invest extra money\n\nDetailed breakdown and calculator in full post!',
        publishedAt: '2025-11-02',
        views: 9800,
        readTime: '7 min read',
      },
    ],
    videos: [],
  },
];

export const niches = ['All', 'Food', 'Travel', 'Tech', 'Lifestyle', 'Beauty', 'Gaming', 'Fitness', 'Music', 'Business', 'Entertainment', 'Fashion', 'Photography', 'Automotive', 'Dance', 'Finance', 'Art'];
export const locations = ['All', 'Manila', 'Quezon City', 'Makati', 'Pasig', 'BGC', 'Cebu', 'Davao', 'Baguio', 'Iloilo'];
