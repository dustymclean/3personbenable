import React, { useState } from 'react';
import { generateOptimizedBoard } from '../services/geminiService';
import { saveItem, getCurrentUser } from '../services/storageService';
import { OptimizedBoard, PersonalizationAnswers } from '../types';
import AuthorCard from './AuthorCard';
import InteractionSection from './InteractionSection';
import PersonalizationWizard, { DEFAULT_PERSONALIZATION } from './PersonalizationWizard';
import { Sparkles, Check, Copy, DollarSign, TrendingUp, Layers, ExternalLink, ShieldCheck, Share2 } from 'lucide-react';

const BoardGenerator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [isSoleSource, setIsSoleSource] = useState(false);
  const [soleSourceUrl, setSoleSourceUrl] = useState('');
  const [personalization, setPersonalization] = useState<PersonalizationAnswers>(DEFAULT_PERSONALIZATION);
  const [loading, setLoading] = useState(false);
  const [board, setBoard] = useState<OptimizedBoard | null>(null);
  const [savedBoardId, setSavedBoardId] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const currentUser = getCurrentUser();

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    if (isSoleSource && !soleSourceUrl.trim()) {
      alert("Please enter a URL for the Sole Source.");
      return;
    }

    setLoading(true);
    try {
      const data = await generateOptimizedBoard(
        topic, 
        isSoleSource ? soleSourceUrl : undefined,
        personalization
      );
      data.topic = topic;
      data.soleSourceUrl = isSoleSource ? soleSourceUrl : undefined;
      data.authorHandle = currentUser.handle;
      data.authorName = currentUser.name;
      data.authorAvatar = currentUser.avatar;
      
      const saved = saveItem('BOARD', data);
      setBoard(data);
      setSavedBoardId(saved.id);
    } catch (error) {
      console.error(error);
      alert("Failed to generate board. Please check your network and API key.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const totalItems = board ? board.sections.reduce((acc, section) => acc + section.items.length, 0) : 0;
  const isOptimizedCount = totalItems >= 10 && totalItems <= 15;

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in pb-12">
      {/* Header Generator Card */}
      <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 border border-slate-200 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-tr from-purple-600 to-indigo-600 text-white rounded-2xl shadow-md">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">Full Board Revenue & SEO Generator</h2>
                <span className="bg-purple-100 text-purple-800 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                  10-12 Items
                </span>
              </div>
              <p className="text-slate-500 text-xs sm:text-sm font-medium">
                Generates a complete high-converting Benable board with witty authority bios, long-form true stories, and affiliate monetization hooks.
              </p>
            </div>
          </div>
        </div>
        
        <form onSubmit={handleGenerate} className="space-y-5">
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-1.5">
              Board Theme or Niche Topic
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input 
                type="text" 
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. 'Minimalist Travel Gear for Japan' or 'Ergonomic Desk Setup for Programmers'"
                className="flex-1 block w-full rounded-2xl border-slate-300 shadow-2xs focus:border-purple-500 focus:ring-purple-500 text-sm p-4 border bg-slate-50/50 focus:bg-white"
                required
              />
              <button 
                type="submit" 
                disabled={loading || !topic.trim()}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-transparent text-sm font-black rounded-2xl shadow-lg text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 focus:outline-none disabled:opacity-50 transition-all shrink-0 cursor-pointer"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    <span>Synthesizing Full Board...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>Generate Full Board</span>
                  </>
                )}
              </button>
            </div>
          </div>
          
          {/* Sole Source Mode Option */}
          <div className="flex items-start gap-3 bg-purple-50/50 p-4 rounded-2xl border border-purple-100">
             <div className="flex items-center h-5 mt-0.5">
               <input
                id="soleSource"
                name="soleSource"
                type="checkbox"
                checked={isSoleSource}
                onChange={(e) => setIsSoleSource(e.target.checked)}
                className="focus:ring-purple-500 h-4 w-4 text-purple-600 border-slate-300 rounded cursor-pointer"
              />
             </div>
             <div className="flex-1 text-xs">
                <label htmlFor="soleSource" className="font-extrabold text-slate-900 cursor-pointer">
                  Sole Source / Single Store Mode (Optional)
                </label>
                <p className="text-slate-500 font-medium">Force all 10-12 recommended items to be available at one specific website or storefront.</p>
                
                {isSoleSource && (
                  <div className="mt-2.5 animate-fade-in">
                    <input 
                      type="text" 
                      value={soleSourceUrl}
                      onChange={(e) => setSoleSourceUrl(e.target.value)}
                      placeholder="e.g. https://amazon.com/shop/dusty or https://sephora.com"
                      className="block w-full rounded-xl border-slate-300 shadow-2xs focus:border-purple-500 focus:ring-purple-500 text-xs p-3 border bg-white"
                    />
                  </div>
                )}
             </div>
          </div>

          {/* Interactive Personalization Questions Wizard */}
          <PersonalizationWizard 
            answers={personalization} 
            onChange={setPersonalization}
            compact={false}
          />
        </form>
      </div>

      {/* Generated Board Container */}
      {board && (
        <div className="animate-fade-in space-y-8">
          {/* Main Board Hero Header Card */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border-t-4 border-purple-600 border-x border-b border-slate-200">
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                <div className="space-y-3 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-purple-100 text-purple-800">
                      {board.category || 'Curated Board'}
                    </span>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-800 border border-emerald-200">
                      <Check className="w-3 h-3 mr-1" />
                      Benable SEO Ready
                    </span>
                    {isOptimizedCount ? (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black bg-blue-100 text-blue-800 border border-blue-200">
                        {totalItems} Items (Algorithm Sweet Spot)
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black bg-amber-100 text-amber-800 border border-amber-200">
                        {totalItems} Items
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                    {board.title}
                  </h3>

                  <div className="bg-amber-50/40 p-5 rounded-2xl border border-amber-200/60 text-slate-700 leading-relaxed text-sm sm:text-base">
                    <p>{board.description}</p>
                    {board.curatorBackstory && (
                      <p className="mt-2 text-xs font-bold text-amber-900 italic">
                        ⚡ Why Trust Me: "{board.curatorBackstory}"
                      </p>
                    )}
                  </div>

                  {board.soleSourceUrl && (
                     <p className="text-xs font-black text-purple-700 uppercase tracking-wide">
                        Main Affiliate Source: {board.soleSourceUrl}
                     </p>
                  )}
                </div>

                <div className="flex flex-row md:flex-col gap-2 shrink-0 w-full md:w-auto">
                  <button 
                    onClick={() => copyToClipboard(board.title, 'board-title')} 
                    className="flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 text-xs bg-slate-100 hover:bg-slate-200 text-slate-800 px-4 py-2.5 rounded-xl font-extrabold border border-slate-200 transition-colors"
                  >
                    {copiedKey === 'board-title' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedKey === 'board-title' ? 'Copied Title!' : 'Copy Title'}
                  </button>
                  <button 
                    onClick={() => copyToClipboard(board.description, 'board-desc')} 
                    className="flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 text-xs bg-slate-100 hover:bg-slate-200 text-slate-800 px-4 py-2.5 rounded-xl font-extrabold border border-slate-200 transition-colors"
                  >
                    {copiedKey === 'board-desc' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedKey === 'board-desc' ? 'Copied Desc!' : 'Copy Description'}
                  </button>
                </div>
              </div>

              {/* Monetization Summary Card */}
              {board.monetizationSummary && (
                <div className="bg-gradient-to-br from-emerald-50 via-teal-50/50 to-indigo-50/40 p-5 rounded-2xl border border-emerald-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-emerald-600 text-white rounded-xl">
                        <DollarSign className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-black text-slate-900 uppercase tracking-wide">Board Monetization Forecast</h4>
                        <p className="text-[11px] text-slate-500 font-medium">Estimated monthly revenue based on traffic & high buyer intent.</p>
                      </div>
                    </div>
                    <span className="text-xs font-black bg-emerald-600 text-white px-3 py-1 rounded-full uppercase tracking-wider">
                      {board.monetizationSummary.estimatedMonthlyRevenueRange}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="bg-white p-3 rounded-xl border border-emerald-100">
                      <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">Top Affiliate Partners:</span>
                      <span className="font-extrabold text-indigo-700">{board.monetizationSummary.topAffiliatePartners?.join(', ')}</span>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-emerald-100">
                      <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">High-Intent Buying Angle:</span>
                      <span className="font-extrabold text-slate-900">{board.monetizationSummary.highIntentAngle}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Author Attribution */}
              <div className="pt-2 border-t border-slate-100">
                <AuthorCard
                  authorHandle={currentUser.handle}
                  authorName={currentUser.name}
                  authorAvatar={currentUser.avatar}
                  compact={false}
                />
              </div>
            </div>
          </div>

          {/* Board Sections & Multi-Sentence Story Reviews */}
          <div className="space-y-8">
            {board.sections.map((section, sIndex) => (
              <div key={sIndex} className="bg-white rounded-3xl shadow-md border border-slate-200 overflow-hidden">
                <div className="bg-slate-50/90 px-6 sm:px-8 py-5 border-b border-slate-200">
                  <div className="flex justify-between items-start mb-1.5">
                    <h4 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-tight">
                      {section.sectionTitle}
                    </h4>
                    <button 
                      onClick={() => copyToClipboard(section.sectionTitle, `sec-${sIndex}`)} 
                      className="text-[10px] text-purple-600 hover:text-purple-800 font-extrabold tracking-widest uppercase cursor-pointer"
                    >
                      {copiedKey === `sec-${sIndex}` ? 'COPIED!' : 'COPY TITLE'}
                    </button>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-3xl">
                    {section.sectionDescription}
                  </p>
                </div>

                <div className="divide-y divide-slate-100">
                  {section.items.map((item, iIndex) => (
                    <div key={iIndex} className="p-6 sm:p-8 hover:bg-slate-50/40 transition-colors space-y-4">
                      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                        <div className="flex-1 min-w-0 space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <h5 className="font-black text-slate-900 text-base sm:text-lg">{item.productName}</h5>
                            <span className="px-2 py-0.5 rounded-lg text-[10px] bg-slate-200 text-slate-700 font-black uppercase shrink-0">
                              {item.brand}
                            </span>
                            {item.priceRange && (
                              <span className="px-2 py-0.5 rounded-lg text-[10px] bg-emerald-100 text-emerald-800 font-black shrink-0">
                                {item.priceRange}
                              </span>
                            )}
                          </div>

                          {/* Story Snippet Highlight */}
                          {item.storySnippet && (
                            <div className="text-xs font-bold text-purple-800 bg-purple-50 px-3 py-1.5 rounded-xl border border-purple-100 inline-block">
                              💡 {item.storySnippet}
                            </div>
                          )}

                          {/* Search Tags */}
                          <div className="flex flex-wrap gap-1">
                            {item.tags && item.tags.map(tag => (
                               <span key={tag} className="text-[10px] uppercase font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-lg border border-indigo-100">
                                 #{tag}
                               </span>
                            ))}
                          </div>

                          {/* Long, Entertaining, True-Feeling Review Note */}
                          <div className="bg-amber-50/40 p-5 rounded-2xl border border-amber-200/60 shadow-2xs">
                             <p className="text-slate-800 leading-relaxed text-xs sm:text-sm whitespace-pre-wrap">
                               {item.note}
                             </p>
                          </div>

                          {/* Pros and Highlights */}
                          {item.pros && item.pros.length > 0 && (
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                              {item.pros.map((pro, pIdx) => (
                                <div key={pIdx} className="flex items-center gap-1.5 text-slate-700 bg-white p-2 rounded-xl border border-slate-200">
                                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                  <span className="truncate">{pro}</span>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Retailer & Monetization Footnote */}
                          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs">
                            <div className="text-indigo-700 font-bold flex items-center gap-1">
                              <span className="text-slate-400 font-normal">Affiliate Retailer:</span>
                              <span className="font-extrabold">{item.potentialRetailer}</span>
                            </div>
                            {item.commissionEstimate && (
                              <div className="text-emerald-700 font-black bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-200">
                                {item.commissionEstimate}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Copy Buttons */}
                        <div className="flex sm:flex-col gap-2 shrink-0 w-full sm:w-auto">
                          <button 
                            onClick={() => copyToClipboard(item.productName, `item-name-${sIndex}-${iIndex}`)} 
                            className="flex-1 sm:flex-none px-3.5 py-2 border border-slate-300 rounded-xl text-xs font-extrabold text-slate-700 hover:bg-slate-100 transition-all flex items-center justify-center gap-1"
                          >
                            {copiedKey === `item-name-${sIndex}-${iIndex}` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                            <span>Name</span>
                          </button>
                          <button 
                            onClick={() => copyToClipboard(item.note, `item-note-${sIndex}-${iIndex}`)} 
                            className="flex-1 sm:flex-none px-3.5 py-2 bg-indigo-600 text-white rounded-xl text-xs font-black hover:bg-indigo-700 transition-all shadow-xs flex items-center justify-center gap-1"
                          >
                            {copiedKey === `item-note-${sIndex}-${iIndex}` ? <Check className="w-3 h-3 text-emerald-300" /> : <Copy className="w-3 h-3" />}
                            <span>Story</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Social Interaction Section */}
          {savedBoardId && <InteractionSection targetId={savedBoardId} title={board.title} />}
        </div>
      )}
    </div>
  );
};

export default BoardGenerator;
