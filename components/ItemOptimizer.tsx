import React, { useState } from 'react';
import { optimizeSinglePin } from '../services/geminiService';
import { saveItem, getCurrentUser } from '../services/storageService';
import { OptimizedPin, PersonalizationAnswers } from '../types';
import AuthorCard from './AuthorCard';
import InteractionSection from './InteractionSection';
import PersonalizationWizard, { DEFAULT_PERSONALIZATION } from './PersonalizationWizard';
import { Sparkles, CheckCircle, Search, Tag, Copy, DollarSign, Share2, Layers, Bookmark, Check, ShieldCheck, ArrowRight, ExternalLink } from 'lucide-react';

const ItemOptimizer: React.FC = () => {
  const [input, setInput] = useState('');
  const [personalization, setPersonalization] = useState<PersonalizationAnswers>(DEFAULT_PERSONALIZATION);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<OptimizedPin | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeCopyTab, setActiveCopyTab] = useState<'benable' | 'pinterest' | 'social' | 'newsletter'>('benable');

  const currentUser = getCurrentUser();

  const handleOptimize = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    try {
      const data = await optimizeSinglePin(input, personalization);
      data.authorHandle = currentUser.handle;
      data.authorName = currentUser.name;
      data.authorAvatar = currentUser.avatar;

      // Generate monetized link if input is a URL
      if (input.startsWith('http')) {
        const tag = personalization.customAffiliateTag || currentUser.affiliateTagAmazon || 'dusty-20';
        const separator = input.includes('?') ? '&' : '?';
        data.affiliateUrl = `${input}${separator}tag=${tag}`;
      }

      const saved = saveItem('PIN', data);
      setResult(data);
      setSavedId(saved.id);
    } catch (error) {
      console.error(error);
      alert("Failed to optimize item. Please check your network and API key.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      {/* Header Form Card */}
      <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 border border-slate-200 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-tr from-indigo-600 to-purple-600 text-white rounded-2xl shadow-md">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">Single Link Viral & SEO Story Engine</h2>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                  Money Machine
                </span>
              </div>
              <p className="text-slate-500 text-xs sm:text-sm font-medium">
                Converts any product into a rich, witty, high-converting story post tailored to your personal experience.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleOptimize} className="space-y-5">
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-1.5">
              Product Link or Item Name
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g. 'Peak Design 45L Travel Bag' or https://amazon.com/dp/..."
                className="flex-1 block w-full rounded-2xl border-slate-300 shadow-2xs focus:border-indigo-500 focus:ring-indigo-500 text-sm p-4 border bg-slate-50/50 focus:bg-white"
                required
              />
              <button 
                type="submit" 
                disabled={loading || !input.trim()}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-transparent text-sm font-black rounded-2xl shadow-lg text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none disabled:opacity-50 transition-all shrink-0 cursor-pointer"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    <span>Crafting Long Story...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>Generate Story & SEO</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Interactive 3-5 Personalization Questions Wizard */}
          <PersonalizationWizard 
            answers={personalization} 
            onChange={setPersonalization}
            compact={false}
          />
        </form>
      </div>

      {/* Generated Result Container */}
      {result && (
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-indigo-200 animate-fade-in space-y-6">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700 px-6 sm:px-8 py-5 flex flex-col sm:flex-row justify-between sm:items-center gap-3 text-white">
            <div className="flex items-center gap-2.5">
              <CheckCircle className="w-6 h-6 text-emerald-300 shrink-0" />
              <div>
                <h3 className="font-black text-lg">Optimized Long-Form Story & High-Yield Post</h3>
                <p className="text-xs text-purple-200">100% human tone • Embedded long-tail queries • High conversion psychological trigger</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="bg-white/20 text-white text-xs font-bold px-3 py-1.5 rounded-xl backdrop-blur-md">
                Saved to Profile & Feed
              </span>
            </div>
          </div>
          
          <div className="p-6 sm:p-8 space-y-6">
            {/* Story Angle Pill */}
            {result.storyAngle && (
              <div className="bg-purple-50 p-3.5 rounded-2xl border border-purple-200/80 flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-purple-600 shrink-0"></span>
                <span className="text-xs font-black uppercase text-purple-800 tracking-wider">Story Narrative:</span>
                <span className="text-xs font-semibold text-purple-950 italic">{result.storyAngle}</span>
              </div>
            )}

            {/* Title Section */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-black text-slate-400 uppercase tracking-wider">
                  High-Converting Hook Title (Brand + Model + Key Benefit)
                </label>
                <button 
                  onClick={() => copyToClipboard(result.productName, 'title')} 
                  className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-800 text-xs font-extrabold"
                >
                  {copiedKey === 'title' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === 'title' ? 'Copied!' : 'Copy Title'}
                </button>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <span className="text-slate-900 font-extrabold text-base sm:text-lg">{result.productName}</span>
              </div>
            </div>

            {/* Long-Form Entertaining Story & Review Post */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <div className="flex items-center gap-2">
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-wider">
                    Long, Entertaining & True Story Review ({result.note.split(' ').length} words)
                  </label>
                  <span className="text-[10px] font-black uppercase bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                    Zero AI Clichés
                  </span>
                </div>
                <button 
                  onClick={() => copyToClipboard(result.note, 'note')} 
                  className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-800 text-xs font-extrabold"
                >
                  {copiedKey === 'note' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === 'note' ? 'Copied!' : 'Copy Story Text'}
                </button>
              </div>
              <div className="relative bg-amber-50/50 p-6 sm:p-7 rounded-3xl border border-amber-200/80 shadow-xs">
                <p className="text-slate-800 leading-relaxed text-sm sm:text-base whitespace-pre-wrap font-normal">
                  {result.note}
                </p>
              </div>
            </div>

            {/* Monetization & Conversion Insights */}
            {result.monetization && (
              <div className="bg-gradient-to-br from-emerald-50 via-teal-50/60 to-slate-50 p-6 rounded-3xl border border-emerald-200 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-emerald-600 text-white rounded-xl">
                      <DollarSign className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">Money-Making & Affiliate Conversion Matrix</h4>
                      <p className="text-[11px] text-slate-500">Tailored to maximize click-through rate and buyer checkout rates.</p>
                    </div>
                  </div>
                  <span className="text-xs font-black bg-emerald-600 text-white px-3 py-1 rounded-full uppercase tracking-wider">
                    {result.monetization.estimatedCommissionRate}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="bg-white p-3.5 rounded-2xl border border-emerald-100 space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Psychological Buying Trigger:</span>
                    <p className="font-extrabold text-slate-900">{result.monetization.conversionTrigger}</p>
                  </div>
                  <div className="bg-white p-3.5 rounded-2xl border border-emerald-100 space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Recommended Affiliate Partners:</span>
                    <p className="font-extrabold text-indigo-700">{result.monetization.recommendedAffiliateNetworks.join(', ')}</p>
                  </div>
                </div>

                {/* Call To Action Hooks */}
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block mb-1.5">
                    High-Converting CTA Copy Options (To paste in captions/links):
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {result.monetization.callToActionHooks.map((cta, i) => (
                      <div 
                        key={i} 
                        onClick={() => copyToClipboard(cta, `cta-${i}`)}
                        className="bg-white p-2.5 rounded-xl border border-slate-200 text-[11px] font-bold text-slate-800 hover:border-emerald-500 cursor-pointer flex items-center justify-between"
                      >
                        <span className="truncate">"{cta}"</span>
                        {copiedKey === `cta-${i}` ? <Check className="w-3 h-3 text-emerald-600 shrink-0 ml-1" /> : <Copy className="w-3 h-3 text-slate-400 shrink-0 ml-1" />}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Multi-Platform Repurposing Tabs */}
            {result.multiPlatform && (
              <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2">
                    <Share2 className="w-4 h-4 text-purple-600" />
                    <span className="text-xs font-black uppercase tracking-wider text-slate-800">
                      1-Click Multi-Platform Traffic & Conversion Copy
                    </span>
                  </div>
                  <div className="flex gap-1 bg-white p-1 rounded-xl border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setActiveCopyTab('benable')}
                      className={`text-xs font-extrabold px-3 py-1 rounded-lg transition-all ${
                        activeCopyTab === 'benable' ? 'bg-purple-600 text-white' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Benable
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveCopyTab('pinterest')}
                      className={`text-xs font-extrabold px-3 py-1 rounded-lg transition-all ${
                        activeCopyTab === 'pinterest' ? 'bg-red-600 text-white' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Pinterest
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveCopyTab('social')}
                      className={`text-xs font-extrabold px-3 py-1 rounded-lg transition-all ${
                        activeCopyTab === 'social' ? 'bg-pink-600 text-white' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      TikTok/IG
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveCopyTab('newsletter')}
                      className={`text-xs font-extrabold px-3 py-1 rounded-lg transition-all ${
                        activeCopyTab === 'newsletter' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Newsletter
                    </button>
                  </div>
                </div>

                {activeCopyTab === 'benable' && (
                  <div className="space-y-2 animate-fade-in">
                    <div className="flex justify-between items-center text-xs text-slate-500 font-medium">
                      <span>Benable Formatted Note</span>
                      <button onClick={() => copyToClipboard(result.multiPlatform!.benablePost, 'mp-benable')} className="text-purple-600 font-bold hover:underline flex items-center gap-1">
                        {copiedKey === 'mp-benable' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />} Copy Benable Post
                      </button>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-slate-200 text-xs sm:text-sm text-slate-800 whitespace-pre-wrap">
                      {result.multiPlatform.benablePost}
                    </div>
                  </div>
                )}

                {activeCopyTab === 'pinterest' && (
                  <div className="space-y-3 animate-fade-in">
                    <div>
                      <div className="flex justify-between items-center text-xs text-slate-500 font-medium mb-1">
                        <span>Pinterest Pin Title</span>
                        <button onClick={() => copyToClipboard(result.multiPlatform!.pinterestTitle, 'mp-pin-title')} className="text-red-600 font-bold hover:underline flex items-center gap-1">
                          {copiedKey === 'mp-pin-title' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />} Copy Title
                        </button>
                      </div>
                      <div className="bg-white p-3 rounded-xl border border-slate-200 text-xs font-bold text-slate-800">
                        {result.multiPlatform.pinterestTitle}
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center text-xs text-slate-500 font-medium mb-1">
                        <span>Pinterest Pin Description</span>
                        <button onClick={() => copyToClipboard(result.multiPlatform!.pinterestDescription, 'mp-pin-desc')} className="text-red-600 font-bold hover:underline flex items-center gap-1">
                          {copiedKey === 'mp-pin-desc' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />} Copy Description
                        </button>
                      </div>
                      <div className="bg-white p-3.5 rounded-xl border border-slate-200 text-xs text-slate-800 whitespace-pre-wrap">
                        {result.multiPlatform.pinterestDescription}
                      </div>
                    </div>
                  </div>
                )}

                {activeCopyTab === 'social' && (
                  <div className="space-y-2 animate-fade-in">
                    <div className="flex justify-between items-center text-xs text-slate-500 font-medium">
                      <span>Instagram / TikTok Reel Caption with Bio Link Hook</span>
                      <button onClick={() => copyToClipboard(result.multiPlatform!.socialCaption, 'mp-social')} className="text-pink-600 font-bold hover:underline flex items-center gap-1">
                        {copiedKey === 'mp-social' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />} Copy Caption
                      </button>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-slate-200 text-xs sm:text-sm text-slate-800 whitespace-pre-wrap">
                      {result.multiPlatform.socialCaption}
                    </div>
                  </div>
                )}

                {activeCopyTab === 'newsletter' && (
                  <div className="space-y-2 animate-fade-in">
                    <div className="flex justify-between items-center text-xs text-slate-500 font-medium">
                      <span>Email / Substack Roundup Blurb</span>
                      <button onClick={() => copyToClipboard(result.multiPlatform!.newsletterSnippet, 'mp-news')} className="text-indigo-600 font-bold hover:underline flex items-center gap-1">
                        {copiedKey === 'mp-news' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />} Copy Blurb
                      </button>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-slate-200 text-xs sm:text-sm text-slate-800 whitespace-pre-wrap">
                      {result.multiPlatform.newsletterSnippet}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* SEO Strategy Breakdown */}
            {result.seoBreakdown && (
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-3">
                <div className="flex items-center gap-2 text-xs font-black text-slate-800 uppercase tracking-wide">
                  <Search className="w-4 h-4 text-indigo-600" />
                  <span>Google & Benable Semantic Search Optimization</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-500 font-medium">Primary Head Keyword:</span>
                    <p className="font-black text-slate-900 mt-0.5">{result.seoBreakdown.primaryKeyword}</p>
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium">Search Intent Type:</span>
                    <p className="font-black text-indigo-700 mt-0.5">{result.seoBreakdown.searchIntent}</p>
                  </div>
                </div>

                <div>
                  <span className="text-slate-500 font-medium text-xs">Targeted Long-Tail Search Queries:</span>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {result.seoBreakdown.longTailKeywords?.map(kw => (
                      <span key={kw} className="text-[11px] font-bold bg-white border border-slate-200 text-slate-800 px-2.5 py-1 rounded-xl shadow-2xs">
                        🔍 {kw}
                      </span>
                    ))}
                  </div>
                </div>

                {result.seoBreakdown.buyerQueries && (
                  <div>
                    <span className="text-slate-500 font-medium text-xs">High-Converting Buyer Queries:</span>
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      {result.seoBreakdown.buyerQueries?.map(bq => (
                        <span key={bq} className="text-[11px] font-bold bg-emerald-50 border border-emerald-200 text-emerald-800 px-2.5 py-1 rounded-xl shadow-2xs">
                          ⚡ "{bq}"
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Meta Data & Tags */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-wider mb-1">Recommended Category</label>
                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 text-slate-800 text-xs font-black">
                  {result.category}
                </div>
              </div>
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-wider mb-1">High-Volume Search Tags</label>
                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 flex flex-wrap gap-1.5">
                  {result.tags.map(tag => (
                    <span key={tag} className="inline-flex items-center gap-0.5 text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-xl border border-indigo-100">
                      <Tag className="w-3 h-3" /> #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Author Attribution */}
            <div className="pt-2">
              <label className="block text-xs font-black text-slate-400 uppercase tracking-wider mb-2">Curator Attribution</label>
              <AuthorCard
                authorHandle={currentUser.handle}
                authorName={currentUser.name}
                authorAvatar={currentUser.avatar}
                compact={false}
              />
            </div>

            {/* Interactive Commenting and Reactions */}
            {savedId && <InteractionSection targetId={savedId} title={result.productName} />}
          </div>
        </div>
      )}
    </div>
  );
};

export default ItemOptimizer;
