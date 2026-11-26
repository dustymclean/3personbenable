import React, { useState } from 'react';
import { DollarSign, TrendingUp, Sparkles, Link, Copy, Check, Calculator, Award, Zap, ShieldCheck, ArrowRight } from 'lucide-react';
import { getCurrentUser, updateProfile } from '../services/storageService';

const MoneyMachineHub: React.FC = () => {
  const currentUser = getCurrentUser();

  // Affiliate Tag Manager State
  const [amazonTag, setAmazonTag] = useState(currentUser.affiliateTagAmazon || 'dusty-20');
  const [ltkTag, setLtkTag] = useState(currentUser.affiliateTagLtk || 'dustymclean');
  const [genericTag, setGenericTag] = useState(currentUser.affiliateTagGeneric || 'dusty');
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Quick Link Monetizer
  const [rawLink, setRawLink] = useState('');
  const [monetizedLink, setMonetizedLink] = useState('');
  const [linkCopied, setLinkCopied] = useState(false);

  // Revenue Simulator State
  const [views, setViews] = useState(12500);
  const [ctr, setCtr] = useState(18); // 18% CTR on Benable boards
  const [cr, setCr] = useState(6.5); // 6.5% conversion rate
  const [aov, setAov] = useState(85); // $85 average order value
  const [commRate, setCommRate] = useState(10); // 10% average commission

  // Calculated Metrics
  const estimatedClicks = Math.round(views * (ctr / 100));
  const estimatedOrders = Math.round(estimatedClicks * (cr / 100));
  const estimatedGrossMerchandise = estimatedOrders * aov;
  const estimatedMonthlyIncome = Math.round(estimatedGrossMerchandise * (commRate / 100));
  const estimatedAnnualIncome = estimatedMonthlyIncome * 12;

  const handleSaveAffiliateTags = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(currentUser.handle, {
      affiliateTagAmazon: amazonTag,
      affiliateTagLtk: ltkTag,
      affiliateTagGeneric: genericTag
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleMonetizeLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rawLink.trim()) return;

    let url = rawLink.trim();
    try {
      if (url.includes('amazon.com') || url.includes('amzn.to')) {
        const separator = url.includes('?') ? '&' : '?';
        url = `${url}${separator}tag=${amazonTag || 'dusty-20'}`;
      } else if (url.includes('benable.com')) {
        url = `${url}?a=${genericTag || currentUser.handle}`;
      } else {
        const separator = url.includes('?') ? '&' : '?';
        url = `${url}${separator}ref=${genericTag || 'dusty'}&utm_source=benable&utm_medium=curated_list`;
      }
      setMonetizedLink(url);
    } catch {
      setMonetizedLink(url);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2500);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-700 via-teal-700 to-indigo-800 rounded-3xl p-8 sm:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-black uppercase tracking-wider mb-4 text-emerald-200">
            <DollarSign className="w-3.5 h-3.5" />
            <span>High-Yield Affiliate Monetization Engine</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
            The Benable Money-Making Machine
          </h1>
          <p className="mt-3 text-emerald-100 text-sm sm:text-base leading-relaxed">
            Turn authentic personal stories into predictable passive income. Optimize conversion triggers, manage your affiliate tracking tags, and forecast your monthly revenue potential.
          </p>
        </div>

        <div className="absolute right-6 -bottom-10 opacity-15 hidden md:block">
          <TrendingUp className="w-80 h-80 text-white" />
        </div>
      </div>

      {/* Revenue Simulator Section */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-black">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900">Affiliate Revenue & Yield Simulator</h2>
              <p className="text-xs text-slate-500 font-medium">Model your passive income potential based on traffic, conversion rate, and commission rates.</p>
            </div>
          </div>

          <div className="text-right bg-emerald-50 px-5 py-3 rounded-2xl border border-emerald-200/80">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 block">Est. Monthly Earnings</span>
            <span className="text-3xl font-black text-emerald-800">${estimatedMonthlyIncome.toLocaleString()}</span>
            <span className="text-[11px] text-emerald-600 block font-semibold">≈ ${estimatedAnnualIncome.toLocaleString()} / year</span>
          </div>
        </div>

        {/* Sliders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-xs font-extrabold text-slate-700 mb-2">
                <span>Monthly Board & Post Views</span>
                <span className="text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">{views.toLocaleString()} views</span>
              </div>
              <input
                type="range"
                min="1000"
                max="100000"
                step="1000"
                value={views}
                onChange={(e) => setViews(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>1,000 (New list)</span>
                <span>50,000 (Viral list)</span>
                <span>100,000+ (SEO Evergreen)</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-extrabold text-slate-700 mb-2">
                <span>Affiliate Click-Through Rate (CTR)</span>
                <span className="text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">{ctr}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="35"
                step="1"
                value={ctr}
                onChange={(e) => setCtr(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <p className="text-[11px] text-slate-500 mt-1">Benable average is 15-22% because users are in high research/buy mode.</p>
            </div>

            <div>
              <div className="flex justify-between text-xs font-extrabold text-slate-700 mb-2">
                <span>Buyer Conversion Rate (CR)</span>
                <span className="text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">{cr}%</span>
              </div>
              <input
                type="range"
                min="2"
                max="15"
                step="0.5"
                value={cr}
                onChange={(e) => setCr(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-xs font-extrabold text-slate-700 mb-2">
                <span>Average Order Value (AOV)</span>
                <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">${aov}</span>
              </div>
              <input
                type="range"
                min="20"
                max="300"
                step="5"
                value={aov}
                onChange={(e) => setAov(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-extrabold text-slate-700 mb-2">
                <span>Average Commission Rate</span>
                <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">{commRate}%</span>
              </div>
              <input
                type="range"
                min="3"
                max="25"
                step="1"
                value={commRate}
                onChange={(e) => setCommRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <p className="text-[11px] text-slate-500 mt-1">Amazon: 3-10% | LTK / Fashion: 8-15% | Direct Brands: 12-25%</p>
            </div>

            {/* Calculated Breakdown Badges */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Est. Monthly Clicks</span>
                <span className="text-base font-extrabold text-slate-900">{estimatedClicks.toLocaleString()}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Est. Monthly Orders</span>
                <span className="text-base font-extrabold text-slate-900">{estimatedOrders.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Two Column Section: Link Injector & Affiliate Tag Manager */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Affiliate Tag Presets */}
        <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-md space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">Your Affiliate ID Manager</h3>
              <p className="text-xs text-slate-500 font-medium">Saved tags auto-embed into all generated links.</p>
            </div>
          </div>

          <form onSubmit={handleSaveAffiliateTags} className="space-y-3.5 pt-2">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1">Amazon Associates Tag</label>
              <input
                type="text"
                value={amazonTag}
                onChange={(e) => setAmazonTag(e.target.value)}
                placeholder="e.g. dusty-20"
                className="w-full text-xs font-mono font-bold p-3 rounded-xl border border-slate-300 bg-slate-50/50 focus:bg-white focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1">LTK / RewardStyle Handle</label>
              <input
                type="text"
                value={ltkTag}
                onChange={(e) => setLtkTag(e.target.value)}
                placeholder="e.g. dustymclean"
                className="w-full text-xs font-mono font-bold p-3 rounded-xl border border-slate-300 bg-slate-50/50 focus:bg-white focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1">Generic / Benable Referral Code</label>
              <input
                type="text"
                value={genericTag}
                onChange={(e) => setGenericTag(e.target.value)}
                placeholder="e.g. dusty"
                className="w-full text-xs font-mono font-bold p-3 rounded-xl border border-slate-300 bg-slate-50/50 focus:bg-white focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs tracking-wider uppercase transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
            >
              {savedSuccess ? (
                <>
                  <Check className="w-4 h-4 text-emerald-300" />
                  Saved to Profile!
                </>
              ) : (
                'Save Affiliate Tags'
              )}
            </button>
          </form>
        </div>

        {/* 1-Click Link Monetizer */}
        <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-md space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
              <Link className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">Instant Link Monetizer</h3>
              <p className="text-xs text-slate-500 font-medium">Paste any raw store URL to inject your affiliate tags instantly.</p>
            </div>
          </div>

          <form onSubmit={handleMonetizeLink} className="space-y-3 pt-2">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1">Raw Product Link</label>
              <input
                type="text"
                value={rawLink}
                onChange={(e) => setRawLink(e.target.value)}
                placeholder="https://amazon.com/dp/B07P... or brand store link"
                className="w-full text-xs p-3 rounded-xl border border-slate-300 bg-slate-50/50 focus:bg-white focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs tracking-wider uppercase transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Generate Monetized Link
            </button>
          </form>

          {monetizedLink && (
            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 animate-fade-in space-y-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 block">Monetized Affiliate URL:</span>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={monetizedLink}
                  className="w-full text-xs font-mono bg-white p-2 rounded-lg border border-emerald-300 text-slate-800"
                />
                <button
                  type="button"
                  onClick={() => copyToClipboard(monetizedLink)}
                  className="p-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors shrink-0"
                  title="Copy Link"
                >
                  {linkCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* High Conversion Playbook */}
      <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-purple-500/20 text-purple-300 rounded-xl border border-purple-400/30">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-white">The 4-Step Benable High-Commission Playbook</h3>
            <p className="text-xs text-slate-400">How top creators make $2,000–$8,000/month on Benable without a massive following.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 space-y-2">
            <span className="w-6 h-6 rounded-full bg-purple-500 text-white text-xs font-black flex items-center justify-center">1</span>
            <h4 className="font-extrabold text-sm text-slate-100">10-14 Item Sweet Spot</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Boards with 10-14 items get 3.2x more bookmark saves than 4-item lists, qualifying for Benable's trending algorithm.
            </p>
          </div>

          <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 space-y-2">
            <span className="w-6 h-6 rounded-full bg-indigo-500 text-white text-xs font-black flex items-center justify-center">2</span>
            <h4 className="font-extrabold text-sm text-slate-100">Personal Pain Stories</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Stories explaining what broke, why cheap dupes failed, and exact daily friction build 5x higher purchase trust.
            </p>
          </div>

          <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 space-y-2">
            <span className="w-6 h-6 rounded-full bg-pink-500 text-white text-xs font-black flex items-center justify-center">3</span>
            <h4 className="font-extrabold text-sm text-slate-100">Long-Tail SEO Queries</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Target "is X worth it for small apartments" rather than just "best blender". High search intent drives instant buyers.
            </p>
          </div>

          <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 space-y-2">
            <span className="w-6 h-6 rounded-full bg-emerald-500 text-white text-xs font-black flex items-center justify-center">4</span>
            <h4 className="font-extrabold text-sm text-slate-100">Pinterest & TikTok Loops</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Repurpose your board title into curiosity-driven Pinterest pins linking to your Benable board for evergreen viral traffic.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MoneyMachineHub;
