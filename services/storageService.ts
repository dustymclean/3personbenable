import { OptimizedBoard, OptimizedPin, Comment, ReactionMap, UserProfile } from '../types';

const STORAGE_KEY = 'benable_optimizer_db';
const COMMENTS_KEY = 'benable_comments_db';
const REACTIONS_KEY = 'benable_reactions_db';
const PROFILES_KEY = 'benable_profiles_db';
const FOLLOWS_KEY = 'benable_follows_db';
const CURRENT_USER_KEY = 'benable_current_user_handle';

export interface HistoryItem {
  id: string;
  type: 'PIN' | 'BOARD';
  timestamp: number;
  data: OptimizedPin | OptimizedBoard;
}

// Initial Seed Users
export const INITIAL_USERS: UserProfile[] = [
  {
    handle: 'dusty',
    name: 'Dusty McLean',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    bio: 'Digital Nomad, Tech Enthusiast & Benable Power Curator. Sharing tested gear, minimalist travel kits, and SEO content strategies.',
    location: 'Austin, TX',
    website: 'https://benable.com/dusty',
    badges: ['Top Curator', 'Verified Pro', 'Affiliate Master'],
    followersCount: 1420,
    followingCount: 185,
    verified: true
  },
  {
    handle: 'sarah_creates',
    name: 'Sarah Jenkins',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    bio: 'Interior designer & coffee connoisseur. Sharing minimalist home aesthetics, ergonomic workspaces, and cozy living essentials.',
    location: 'Seattle, WA',
    website: 'https://sarahjenkinsdesign.com',
    badges: ['Design Curator', 'Featured Author'],
    followersCount: 3890,
    followingCount: 240,
    verified: true
  },
  {
    handle: 'alex_curates',
    name: 'Alex Rivera',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    bio: 'Ultramarathoner & outdoor adventure guide based in Boulder, CO. Trail gear, ultralight packing lists, and endurance nutrition.',
    location: 'Boulder, CO',
    badges: ['Outdoor Guide', 'Gear Tester'],
    followersCount: 2150,
    followingCount: 310,
    verified: true
  },
  {
    handle: 'maya_finds',
    name: 'Maya Lin',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    bio: 'Skincare formulator & clean beauty editor. Honest non-toxic skincare reviews, K-beauty hidden gems, and daily rituals.',
    location: 'Los Angeles, CA',
    badges: ['Beauty Specialist', 'Top Reviewer'],
    followersCount: 5120,
    followingCount: 420,
    verified: true
  },
  {
    handle: 'techscout',
    name: 'Liam Vance',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    bio: 'Software engineer & desk setup fanatic. Curating mechanical keyboards, thunderbolt docks, audio interfaces, and productivity software.',
    location: 'San Francisco, CA',
    badges: ['Tech Reviewer', 'Setup Specialist'],
    followersCount: 1890,
    followingCount: 130,
    verified: false
  }
];

// Initial Seed Community Boards
export const INITIAL_BOARDS: HistoryItem[] = [
  {
    id: 'seed-board-1',
    type: 'BOARD',
    timestamp: Date.now() - 86400000 * 2,
    data: {
      id: 'seed-board-1',
      createdAt: Date.now() - 86400000 * 2,
      topic: 'Remote Work Desk Setup',
      title: 'Ultimate Minimalist Remote Work Setup for Deep Focus & Ergonomics',
      description: 'As a full-time digital nomad and remote software builder for over 7 years, I have tested dozens of monitors, ergonomic chairs, mechanical keyboards, and cable management tools. This list compiles the exact gear that eliminated my wrist strain, doubled my focus hours, and keeps my workspace clutter-free.',
      category: 'Tech & Electronics',
      authorHandle: 'dusty',
      authorName: 'Dusty McLean',
      authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      viewsCount: 3420,
      featured: true,
      trending: true,
      sections: [
        {
          sectionTitle: 'Ergonomic Core & Seating',
          sectionDescription: 'Invest in your spine first. A high-performance ergonomic chair and motorized standing desk are the non-negotiable foundation for 8+ hour coding and writing sessions.',
          items: [
            {
              productName: 'Herman Miller Aeron Ergonomic Chair - Onyx Black Edition',
              brand: 'Herman Miller',
              note: 'If you suffer from lower back fatigue after long work sessions, the Herman Miller Aeron is the absolute benchmark in posture alignment. The breathable 8Z Pellicle suspension weave eliminates heat buildup, while the PostureFit SL pads support the sacrum and lumbar region simultaneously. If you spend more than 6 hours at a desk daily, this investment pays for itself in spinal longevity.',
              potentialRetailer: 'HermanMiller.com / Design Within Reach',
              tags: ['ErgonomicChair', 'DeskSetup', 'RemoteWorkGear', 'BackPainRelief'],
              pros: ['Pellicle mesh prevents sweating', 'Fully customizable arms and lumbar', '12-year manufacturer warranty'],
              priceRange: '$$$$'
            },
            {
              productName: 'Uplift V2 Commercial Standing Desk - Solid Walnut Top',
              brand: 'Uplift Desk',
              note: 'The V2 Commercial standing desk frame utilizes dual electric motors with 355 lbs lift capacity and whisper-quiet operation. The crossbar stability allows zero wobble even at full height extension for tall standing postures. Pairing it with a 1.5-inch thick solid walnut desktop creates a stunning tactile workstation.',
              potentialRetailer: 'UpliftDesk.com',
              tags: ['StandingDesk', 'HomeOffice', 'WalnutDesk', 'Ergonomics'],
              pros: ['Commercial-grade dual motor', 'Zero wobbling at high levels', '4 memory height presets'],
              priceRange: '$$$'
            }
          ]
        },
        {
          sectionTitle: 'Display & High-Fidelity Audio',
          sectionDescription: 'Single cable USB-C connectivity with 4K color accuracy and studio-quality monitor speakers simplify your desk footprint.',
          items: [
            {
              productName: 'Dell UltraSharp U2723QE 27" 4K USB-C Hub Monitor',
              brand: 'Dell',
              note: 'Featuring IPS Black technology with a 2000:1 contrast ratio, this 4K display reproduces deep blacks and vibrant colors essential for design, editing, and coding. The built-in USB-C hub delivers 90W power delivery to your laptop while handling Ethernet, audio, and display over one single braided cable.',
              potentialRetailer: 'Dell / Amazon',
              tags: ['4KMonitor', 'IPSBlack', 'USBCDesk', 'CoderSetup'],
              pros: ['90W USB-C single cable docking', 'IPS Black crisp contrast', 'Daisy chain display port out'],
              priceRange: '$$$'
            }
          ]
        }
      ]
    }
  },
  {
    id: 'seed-board-2',
    type: 'BOARD',
    timestamp: Date.now() - 86400000 * 4,
    data: {
      id: 'seed-board-2',
      createdAt: Date.now() - 86400000 * 4,
      topic: 'Japan Travel',
      title: 'Japan Field Guide: Hidden Tokyo Ramen, Kyoto Ryokans & Packing Hacks',
      description: 'Having navigated Japan across all four seasons, I created this field guide for travelers who want authentic cultural experiences without falling into tourist traps. From IC card transit secrets to ultralight luggage for bullet train navigation, here is every tested recommendation.',
      category: 'Travel & Experiences',
      authorHandle: 'alex_curates',
      authorName: 'Alex Rivera',
      authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      viewsCount: 5890,
      featured: true,
      trending: true,
      sections: [
        {
          sectionTitle: 'Ultralight Transit Luggage & Packing Essentials',
          sectionDescription: 'Japanese train stations involve heavy stair climbing and narrow overhead compartments. Compact carry-on bags with silent spinner wheels are vital.',
          items: [
            {
              productName: 'Peak Design Travel Backpack 45L - Sage Green',
              brand: 'Peak Design',
              note: 'This versatile carry-on bag expands from 35L to 45L to accommodate souvenirs while meeting international airline carry-on dimensions. Dual side zippers offer instant camera access, while tuck-away shoulder straps turn it into a sleek duffel for luggage racks on the Shinkansen bullet train.',
              potentialRetailer: 'Peak Design / REI',
              tags: ['JapanTravel', 'TravelBackpack', 'CarryOnLuggage', 'PeakDesign'],
              pros: ['Weatherproof 100% recycled canvas', 'Expands from 35L to 45L', 'Tuck-away strap harness'],
              priceRange: '$$$'
            }
          ]
        }
      ]
    }
  },
  {
    id: 'seed-board-3',
    type: 'BOARD',
    timestamp: Date.now() - 86400000 * 6,
    data: {
      id: 'seed-board-3',
      createdAt: Date.now() - 86400000 * 6,
      topic: 'Scandinavian Interior Home',
      title: 'Cozy Japandi & Scandinavian Home Aesthetic on a Realistic Budget',
      description: 'Transforming your living room into a warm, tranquil Scandinavian haven does not require designer showrooms. Here are affordable, high-quality lighting, organic texture rugs, and minimalist oak accents that blend Nordic warmth with Japanese functional simplicity.',
      category: 'Home & Living',
      authorHandle: 'sarah_creates',
      authorName: 'Sarah Jenkins',
      authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      viewsCount: 2110,
      featured: true,
      trending: false,
      sections: [
        {
          sectionTitle: 'Ambient Soft Lighting & Atmosphere',
          sectionDescription: 'Ditch harsh overhead fixtures for warm 2700K ambient paper lamps and rechargeable cordless table lanterns.',
          items: [
            {
              productName: 'Akari Style Washi Paper Floor Lamp - Warm Organic Glow',
              brand: 'Noguchi Style',
              note: 'Washi paper lamps filter light through natural fibers, creating a soft diffused illumination that reduces eye strain in evening hours. The delicate bamboo ribbing adds subtle architectural texture to empty living room corners.',
              potentialRetailer: 'NordicNest / Wayfair',
              tags: ['JapandiHome', 'SoftLighting', 'WashiLamp', 'CozyAesthetic'],
              pros: ['Handmade rice paper diffuser', 'Warm soothing glow', 'Lightweight bamboo frame'],
              priceRange: '$$'
            }
          ]
        }
      ]
    }
  }
];

// Seed Comments
const SEED_COMMENTS: { [targetId: string]: Comment[] } = {
  'seed-board-1': [
    {
      id: 'c1',
      targetId: 'seed-board-1',
      userHandle: 'techscout',
      userName: 'Liam Vance',
      userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      content: 'Great list Dusty! That Herman Miller Aeron saved my lower back during my last crunch week. Absolutely worth every penny.',
      createdAt: Date.now() - 86400000
    },
    {
      id: 'c2',
      targetId: 'seed-board-1',
      userHandle: 'sarah_creates',
      userName: 'Sarah Jenkins',
      userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      content: 'The solid walnut top on the Uplift V2 is stunning. Love how you paired dark wood with clean cable management!',
      createdAt: Date.now() - 43200000
    }
  ],
  'seed-board-2': [
    {
      id: 'c3',
      targetId: 'seed-board-2',
      userHandle: 'dusty',
      userName: 'Dusty McLean',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      content: 'Heading to Tokyo in October! Bookmark saved—that Peak Design bag recommendation is clutch.',
      createdAt: Date.now() - 172800000
    }
  ]
};

// Seed Reactions
const SEED_REACTIONS: { [targetId: string]: ReactionMap } = {
  'seed-board-1': {
    '🔥': ['sarah_creates', 'techscout', 'alex_curates'],
    '👍': ['maya_finds', 'sarah_creates'],
    '💡': ['techscout']
  },
  'seed-board-2': {
    '❤️': ['dusty', 'maya_finds'],
    '🔥': ['dusty', 'techscout', 'sarah_creates'],
    '👏': ['dusty']
  },
  'seed-board-3': {
    '❤️': ['maya_finds', 'dusty'],
    '👍': ['alex_curates']
  }
};

// Storage initialization & helper methods
export const getHistory = (): HistoryItem[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    // Seed initial data
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_BOARDS));
    return INITIAL_BOARDS;
  }
  return JSON.parse(stored);
};

export const saveItem = (type: 'PIN' | 'BOARD', data: any, author?: UserProfile) => {
  const history = getHistory();
  const currentUser = author || getCurrentUser();
  
  const newItem: HistoryItem = {
    id: crypto.randomUUID(),
    type,
    timestamp: Date.now(),
    data: { 
      ...data, 
      id: crypto.randomUUID(), 
      createdAt: Date.now(),
      authorHandle: currentUser.handle,
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      viewsCount: 1,
      trending: true
    }
  };
  
  history.unshift(newItem);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  return newItem;
};

export const deleteItem = (id: string) => {
  const history = getHistory();
  const filtered = history.filter(item => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

// User Profile Storage
export const getUserProfiles = (): UserProfile[] => {
  const stored = localStorage.getItem(PROFILES_KEY);
  if (!stored) {
    localStorage.setItem(PROFILES_KEY, JSON.stringify(INITIAL_USERS));
    return INITIAL_USERS;
  }
  return JSON.parse(stored);
};

export const getProfile = (handle: string): UserProfile | undefined => {
  const profiles = getUserProfiles();
  return profiles.find(p => p.handle.toLowerCase() === handle.toLowerCase());
};

export const updateProfile = (handle: string, updates: Partial<UserProfile>): UserProfile => {
  const profiles = getUserProfiles();
  const index = profiles.findIndex(p => p.handle.toLowerCase() === handle.toLowerCase());
  if (index !== -1) {
    profiles[index] = { ...profiles[index], ...updates };
    localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
    return profiles[index];
  }
  throw new Error('Profile not found');
};

export const getCurrentUser = (): UserProfile => {
  const currentHandle = localStorage.getItem(CURRENT_USER_KEY) || 'dusty';
  const profile = getProfile(currentHandle);
  if (profile) return profile;
  return INITIAL_USERS[0];
};

export const setCurrentUserHandle = (handle: string) => {
  localStorage.setItem(CURRENT_USER_KEY, handle);
};

// Follow System
export const getFollowedHandles = (): string[] => {
  const stored = localStorage.getItem(FOLLOWS_KEY);
  if (!stored) {
    const defaultFollows = ['sarah_creates', 'alex_curates'];
    localStorage.setItem(FOLLOWS_KEY, JSON.stringify(defaultFollows));
    return defaultFollows;
  }
  return JSON.parse(stored);
};

export const isFollowing = (targetHandle: string): boolean => {
  const follows = getFollowedHandles();
  return follows.includes(targetHandle.toLowerCase());
};

export const toggleFollow = (targetHandle: string): boolean => {
  const follows = getFollowedHandles();
  const lower = targetHandle.toLowerCase();
  let updated: string[];
  let followedNow = false;

  if (follows.includes(lower)) {
    updated = follows.filter(h => h !== lower);
    followedNow = false;
  } else {
    updated = [...follows, lower];
    followedNow = true;
  }

  localStorage.setItem(FOLLOWS_KEY, JSON.stringify(updated));

  // Update target follower count
  const profiles = getUserProfiles();
  const targetIndex = profiles.findIndex(p => p.handle.toLowerCase() === lower);
  if (targetIndex !== -1) {
    profiles[targetIndex].followersCount += followedNow ? 1 : -1;
    localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
  }

  return followedNow;
};

// Comments System
export const getComments = (targetId: string): Comment[] => {
  const stored = localStorage.getItem(COMMENTS_KEY);
  const commentsMap = stored ? JSON.parse(stored) : SEED_COMMENTS;
  return commentsMap[targetId] || [];
};

export const addComment = (targetId: string, content: string): Comment => {
  const stored = localStorage.getItem(COMMENTS_KEY);
  const commentsMap = stored ? JSON.parse(stored) : SEED_COMMENTS;
  const user = getCurrentUser();

  const newComment: Comment = {
    id: crypto.randomUUID(),
    targetId,
    userHandle: user.handle,
    userName: user.name,
    userAvatar: user.avatar,
    content,
    createdAt: Date.now()
  };

  if (!commentsMap[targetId]) {
    commentsMap[targetId] = [];
  }
  commentsMap[targetId].unshift(newComment);
  localStorage.setItem(COMMENTS_KEY, JSON.stringify(commentsMap));
  return newComment;
};

export const deleteComment = (commentId: string) => {
  const stored = localStorage.getItem(COMMENTS_KEY);
  const commentsMap = stored ? JSON.parse(stored) : SEED_COMMENTS;
  
  for (const targetId in commentsMap) {
    commentsMap[targetId] = commentsMap[targetId].filter((c: Comment) => c.id !== commentId);
  }
  localStorage.setItem(COMMENTS_KEY, JSON.stringify(commentsMap));
};

// Reactions System
export const getReactions = (targetId: string): ReactionMap => {
  const stored = localStorage.getItem(REACTIONS_KEY);
  const reactionsMap = stored ? JSON.parse(stored) : SEED_REACTIONS;
  return reactionsMap[targetId] || { '👍': [], '🔥': [], '❤️': [], '💡': [], '👏': [] };
};

export const toggleReaction = (targetId: string, emoji: string): ReactionMap => {
  const stored = localStorage.getItem(REACTIONS_KEY);
  const reactionsMap = stored ? JSON.parse(stored) : SEED_REACTIONS;
  const currentUser = getCurrentUser();
  const userHandle = currentUser.handle;

  if (!reactionsMap[targetId]) {
    reactionsMap[targetId] = { '👍': [], '🔥': [], '❤️': [], '💡': [], '👏': [] };
  }

  const list = reactionsMap[targetId][emoji] || [];
  if (list.includes(userHandle)) {
    reactionsMap[targetId][emoji] = list.filter(h => h !== userHandle);
  } else {
    reactionsMap[targetId][emoji] = [...list, userHandle];
  }

  localStorage.setItem(REACTIONS_KEY, JSON.stringify(reactionsMap));
  return reactionsMap[targetId];
};

// Search & Feed Queries
export const searchLists = (query: string, categoryFilter?: string): HistoryItem[] => {
  const all = getHistory();
  const q = query.toLowerCase().trim();

  return all.filter(item => {
    const isBoard = item.type === 'BOARD';
    const board = item.data as OptimizedBoard;
    const pin = item.data as OptimizedPin;

    const category = isBoard ? board.category : pin.category;
    if (categoryFilter && categoryFilter !== 'All' && category !== categoryFilter) {
      return false;
    }

    if (!q) return true;

    if (isBoard) {
      const matchTitle = board.title?.toLowerCase().includes(q);
      const matchDesc = board.description?.toLowerCase().includes(q);
      const matchTopic = board.topic?.toLowerCase().includes(q);
      const matchAuthor = board.authorName?.toLowerCase().includes(q) || board.authorHandle?.toLowerCase().includes(q);
      const matchItems = board.sections?.some(s => 
        s.sectionTitle.toLowerCase().includes(q) || 
        s.items.some(i => i.productName.toLowerCase().includes(q) || i.note.toLowerCase().includes(q) || i.tags?.some(t => t.toLowerCase().includes(q)))
      );
      return matchTitle || matchDesc || matchTopic || matchAuthor || matchItems;
    } else {
      const matchTitle = pin.productName?.toLowerCase().includes(q);
      const matchNote = pin.note?.toLowerCase().includes(q);
      const matchTags = pin.tags?.some(t => t.toLowerCase().includes(q));
      const matchAuthor = pin.authorName?.toLowerCase().includes(q) || pin.authorHandle?.toLowerCase().includes(q);
      return matchTitle || matchNote || matchTags || matchAuthor;
    }
  });
};

export const getTrendingLists = (): HistoryItem[] => {
  const all = getHistory();
  return all.filter(item => {
    if (item.type === 'BOARD') {
      const b = item.data as OptimizedBoard;
      return b.trending || (b.viewsCount && b.viewsCount > 1000);
    }
    return false;
  });
};

export const getFeaturedLists = (): HistoryItem[] => {
  const all = getHistory();
  return all.filter(item => {
    if (item.type === 'BOARD') {
      const b = item.data as OptimizedBoard;
      return b.featured;
    }
    return false;
  });
};

export const getSocialFeed = (): HistoryItem[] => {
  const followed = getFollowedHandles();
  const currentUser = getCurrentUser();
  const allowed = [...followed, currentUser.handle.toLowerCase()];
  
  const all = getHistory();
  return all.filter(item => {
    const author = (item.data as any).authorHandle?.toLowerCase();
    return author && allowed.includes(author);
  });
};

