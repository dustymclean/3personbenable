export interface PersonalizationAnswers {
  personalExperience?: string;
  targetAudience?: string;
  toneStyle?: string;
  monetizationTrigger?: string;
  affiliateNetwork?: string;
  customAffiliateTag?: string;
  pricePoint?: string;
}

export interface SEOBreakdown {
  primaryKeyword?: string;
  longTailKeywords?: string[];
  searchIntent?: string;
  buyerQueries?: string[];
}

export interface MultiPlatformCopy {
  benablePost: string;
  pinterestTitle: string;
  pinterestDescription: string;
  socialCaption: string;
  newsletterSnippet: string;
}

export interface MonetizationInsights {
  conversionTrigger: string;
  recommendedAffiliateNetworks: string[];
  estimatedCommissionTier: 'HIGH_TICKET' | 'HIGH_VOLUME' | 'NICHE_PREMIUM' | 'EVERYDAY_ESSENTIAL';
  estimatedCommissionRate: string;
  callToActionHooks: string[];
}

export interface OptimizedPin {
  id?: string;
  createdAt?: number;
  productName: string;
  note: string;
  storyAngle?: string;
  category: string;
  tags: string[];
  seoBreakdown?: SEOBreakdown;
  monetization?: MonetizationInsights;
  multiPlatform?: MultiPlatformCopy;
  personalization?: PersonalizationAnswers;
  authorHandle?: string;
  authorName?: string;
  authorAvatar?: string;
  affiliateUrl?: string;
}

export interface BoardItem {
  productName: string;
  brand: string;
  note: string;
  storySnippet?: string;
  potentialRetailer: string;
  tags: string[];
  pros?: string[];
  priceRange?: string;
  commissionEstimate?: string;
  conversionHook?: string;
}

export interface BoardSection {
  sectionTitle: string;
  sectionDescription: string;
  items: BoardItem[];
}

export interface OptimizedBoard {
  id?: string;
  createdAt?: number;
  topic?: string;
  soleSourceUrl?: string;
  title: string;
  description: string;
  curatorBackstory?: string;
  category?: string;
  sections: BoardSection[];
  personalization?: PersonalizationAnswers;
  monetizationSummary?: {
    estimatedMonthlyRevenueRange?: string;
    topAffiliatePartners?: string[];
    highIntentAngle?: string;
  };
  authorHandle?: string;
  authorName?: string;
  authorAvatar?: string;
  viewsCount?: number;
  featured?: boolean;
  trending?: boolean;
}

export interface Comment {
  id: string;
  targetId: string;
  userHandle: string;
  userName: string;
  userAvatar: string;
  content: string;
  createdAt: number;
}

export interface ReactionMap {
  [emoji: string]: string[];
}

export interface UserProfile {
  handle: string;
  name: string;
  avatar: string;
  bio: string;
  location?: string;
  website?: string;
  badges?: string[];
  followersCount: number;
  followingCount: number;
  verified?: boolean;
  affiliateTagAmazon?: string;
  affiliateTagLtk?: string;
  affiliateTagGeneric?: string;
}

export enum AppMode {
  SINGLE_ITEM = 'SINGLE_ITEM',
  FULL_BOARD = 'FULL_BOARD',
  MONEY_MACHINE = 'MONEY_MACHINE',
  DISCOVERY = 'DISCOVERY',
  PROFILES = 'PROFILES',
  KNOWLEDGE_BASE = 'KNOWLEDGE_BASE',
}


