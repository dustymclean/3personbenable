import React, { useState, useEffect } from 'react';
import { searchLists, getTrendingLists, getFeaturedLists, getSocialFeed, HistoryItem } from '../services/storageService';
import { OptimizedBoard, OptimizedPin } from '../types';
import AuthorCard from './AuthorCard';
import InteractionSection from './InteractionSection';
import { Search, Flame, Star, Users, ExternalLink, Tag, Copy, ChevronDown, ChevronUp, Eye, Sparkles } from 'lucide-react';

interface SearchAndDiscoveryProps {
  onSelectProfile?: (handle: string) => void;
}

const CATEGORIES = [
  'All',
  'Tech & Electronics',
  'Travel & Experiences',
  'Home & Living',
  'Beauty & Personal Care',
  'Fitness & Outdoor'
];

type DiscoveryTab = 'TRENDING' | 'FEATURED' | 'FEED' | 'SEARCH';

export const SearchAndDiscovery: React.FC<SearchAndDiscoveryProps> = ({ onSelectProfile }) => {
  const [activeTab, setActiveTab] = useState<DiscoveryTab>('TRENDING');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);

  useEffect(() => {
    loadTabContent();
  }, [activeTab, searchQuery, selectedCategory]);

  const loadTabContent = () => {
    if (searchQuery.trim()) {
      setActiveTab('SEARCH');
      setItems(searchLists(searchQuery, selectedCategory));
      return;
    }

    let results: HistoryItem[] = [];
    if (activeTab === 'TRENDING') {
      results = getTrendingLists();
    } else if (activeTab === 'FEATURED') {
      results = getFeaturedLists();
    } else if (activeTab === 'FEED') {
      results = getSocialFeed();
    } else if (activeTab === 'SEARCH') {
      results = searchLists(searchQuery, selectedCategory);
    }

    if (selectedCategory !== 'All') {
      results = results.filter(item => {
        const cat = item.type === 'BOARD' ? (item.data as OptimizedBoard).category : (item.data as OptimizedPin).category;
        return cat === selectedCategory;
      });
    }

    setItems(results);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const renderBoardCard = (item: HistoryItem, board: OptimizedBoard) => {
    const isExpanded = expandedItemId === item.id;
    const totalItems = board.sections?.reduce((acc, s) => acc + (s.items?.length || 0), 0) || 0;

    return (
      <div key={item.id} className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300">
        {/* Header */}
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-purple-100 text-purple-800">
                Full Board
              </span>
              {board.category && (
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                  {board.category}
                </span>
              )}
              {board.featured && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                  <Star className="w-3 h-3 text-amber-600 fill-amber-500" />
                  Featured
                </span>
              )}
            </div>
            
            <div className="flex items-center gap-2 text-xs text-slate-400 font-medium shrink-0">
              <Eye className="w-3.5 h-3.5 text-slate-400" />
              <span>{board.viewsCount || 120} views</span>
            </div>
          </div>

          <h3 className="text-2xl font-extrabold text-slate-900 leading-snug mb-3">
            {board.title}
          </h3>

          <p className="text-slate-600 text-sm leading-relaxed mb-4">
            {board.description}
          </p>

          {/* Author info */}
          <AuthorCard
            authorHandle={board.authorHandle || 'dusty'}
            authorName={board.authorName || 'Dusty McLean'}
            authorAvatar={board.authorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
            onSelectProfile={onSelectProfile}
            compact={true}
          />
        </div>

        {/* Section Preview or Expanded Sections */}
        <div className="bg-slate-50/50 p-6">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                {totalItems} Curated Items across {board.sections?.length || 0} Sections
              </span>
            </div>

            <button
              onClick={() => setExpandedItemId(isExpanded ? null : item.id)}
              className="inline-flex items-center gap-1 text-xs font-bold text-purple-600 hover:text-purple-800 transition-colors"
            >
              <span>{isExpanded ? 'Collapse Board' : 'View Full Board Items'}</span>
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>

          {/* Collapsible Sections view */}
          {isExpanded ? (
            <div className="space-y-6 pt-2 animate-fade-in">
              {board.sections?.map((section, sIdx) => (
                <div key={sIdx} className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
                  <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight mb-1">
                    {section.sectionTitle}
                  </h4>
                  <p className="text-xs text-slate-500 mb-4 leading-relaxed">{section.sectionDescription}</p>

                  <div className="space-y-4 divide-y divide-slate-100">
                    {section.items?.map((item, iIdx) => (
                      <div key={iIdx} className="pt-4 first:pt-0">
                        <div className="flex justify-between items-start gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h5 className="font-bold text-slate-900 text-base">{item.productName}</h5>
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700 uppercase">
                                {item.brand}
                              </span>
                            </div>

                            <div className="flex flex-wrap gap-1 mb-2">
                              {item.tags?.map(t => (
                                <span key={t} className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                                  #{t}
                                </span>
                              ))}
                            </div>

                            <p className="text-xs text-slate-700 leading-relaxed font-normal bg-slate-50/70 p-3.5 rounded-lg border border-slate-100 mb-2">
                              {item.note}
                            </p>

                            {item.pros && item.pros.length > 0 && (
                              <div className="flex flex-wrap gap-2 mb-2">
                                {item.pros.map((pro, pIdx) => (
                                  <span key={pIdx} className="text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-medium">
                                    ✓ {pro}
                                  </span>
                                ))}
                              </div>
                            )}

                            <div className="text-xs text-indigo-600 font-bold">
                              Affiliate Retailer: <span className="underline">{item.potentialRetailer}</span>
                            </div>
                          </div>

                          <button
                            onClick={() => copyToClipboard(`${item.productName}\n\n${item.note}`)}
                            className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors shrink-0"
                            title="Copy product post"
                          >
                            <Copy className="w-3.5 h-3.5" />
                            Copy
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Preview of top items */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {board.sections?.[0]?.items?.slice(0, 2).map((item, idx) => (
                <div key={idx} className="bg-white p-3.5 rounded-xl border border-slate-200 text-xs shadow-2xs">
                  <div className="font-bold text-slate-900 truncate mb-1">{item.productName}</div>
                  <p className="text-slate-600 line-clamp-2 leading-relaxed">{item.note}</p>
                </div>
              ))}
            </div>
          )}

          {/* Social Interactions Section */}
          <InteractionSection targetId={item.id} title={board.title} />
        </div>
      </div>
    );
  };

  const renderPinCard = (item: HistoryItem, pin: OptimizedPin) => {
    return (
      <div key={item.id} className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300 p-6">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-indigo-100 text-indigo-800">
              Single Link Post
            </span>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
              {pin.category}
            </span>
          </div>

          <button
            onClick={() => copyToClipboard(`${pin.productName}\n\n${pin.note}`)}
            className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <Copy className="w-3.5 h-3.5" />
            Copy Post
          </button>
        </div>

        <h3 className="text-xl font-bold text-slate-900 mb-3 leading-snug">
          {pin.productName}
        </h3>

        <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-200/60 mb-4">
          <p className="text-slate-800 text-sm leading-relaxed whitespace-pre-wrap">
            "{pin.note}"
          </p>
        </div>

        {/* SEO Breakdown tag if available */}
        {pin.seoBreakdown && (
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs mb-4">
            <span className="font-bold text-slate-700 mr-2">Targeted Primary Keyword:</span>
            <span className="text-indigo-600 font-bold">{pin.seoBreakdown.primaryKeyword}</span>
            <div className="flex flex-wrap gap-1 mt-1.5">
              {pin.seoBreakdown.longTailKeywords?.map(kw => (
                <span key={kw} className="text-[10px] bg-white border border-slate-200 text-slate-600 px-2 py-0.5 rounded">
                  🔍 {kw}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-1.5 mb-4">
          {pin.tags?.map(t => (
            <span key={t} className="inline-flex items-center gap-0.5 text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
              <Tag className="w-2.5 h-2.5" /> #{t}
            </span>
          ))}
        </div>

        <AuthorCard
          authorHandle={pin.authorHandle || 'dusty'}
          authorName={pin.authorName || 'Dusty McLean'}
          authorAvatar={pin.authorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
          onSelectProfile={onSelectProfile}
          compact={true}
        />

        <InteractionSection targetId={item.id} title={pin.productName} />
      </div>
    );
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Title & Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 transform translate-x-1/3 -translate-y-1/3 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 text-white backdrop-blur-md mb-3">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
            Discover Benable Curations
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
            Explore High-Converting Curations & Community Feeds
          </h2>
          <p className="text-purple-100 text-sm sm:text-base leading-relaxed">
            Search top-ranking lists, browse trending topics, follow expert curators, and leave real reactions and comments on Benable boards.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mt-8 relative z-10 max-w-2xl">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search lists by keywords, products, topics, or curator handle..."
              className="block w-full pl-12 pr-4 py-4 rounded-2xl bg-white text-slate-900 placeholder-slate-400 text-sm font-medium shadow-xl border-0 focus:ring-4 focus:ring-purple-300 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Tabs & Category Filters */}
      <div className="space-y-4">
        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 gap-2 sm:gap-6 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => { setActiveTab('TRENDING'); setSearchQuery(''); }}
            className={`flex items-center gap-2 py-3 px-1 font-bold text-sm border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'TRENDING' && !searchQuery
                ? 'border-purple-600 text-purple-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Flame className="w-4 h-4 text-amber-500" />
            Trending & Popular
          </button>

          <button
            onClick={() => { setActiveTab('FEATURED'); setSearchQuery(''); }}
            className={`flex items-center gap-2 py-3 px-1 font-bold text-sm border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'FEATURED' && !searchQuery
                ? 'border-purple-600 text-purple-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
            Featured Curations
          </button>

          <button
            onClick={() => { setActiveTab('FEED'); setSearchQuery(''); }}
            className={`flex items-center gap-2 py-3 px-1 font-bold text-sm border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'FEED' && !searchQuery
                ? 'border-purple-600 text-purple-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Users className="w-4 h-4 text-indigo-500" />
            Following Feed
          </button>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Feed */}
      <div className="space-y-6">
        {items.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-xs">
            <Search className="w-12 h-12 mx-auto text-slate-300 mb-3" />
            <h3 className="text-lg font-bold text-slate-800 mb-1">No lists found</h3>
            <p className="text-slate-500 text-sm max-w-md mx-auto">
              Try adjusting your search terms or category filter to discover more Benable boards.
            </p>
          </div>
        ) : (
          items.map(item => (
            item.type === 'BOARD'
              ? renderBoardCard(item, item.data as OptimizedBoard)
              : renderPinCard(item, item.data as OptimizedPin)
          ))
        )}
      </div>
    </div>
  );
};

export default SearchAndDiscovery;
