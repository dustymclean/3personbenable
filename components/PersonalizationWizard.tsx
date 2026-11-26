import React, { useState } from 'react';
import { PersonalizationAnswers } from '../types';
import { Sparkles, DollarSign, MessageSquare, Target, UserCheck, Flame, ChevronDown, ChevronUp, Check, RotateCcw } from 'lucide-react';

interface PersonalizationWizardProps {
  answers: PersonalizationAnswers;
  onChange: (updated: PersonalizationAnswers) => void;
  compact?: boolean;
}

export const DEFAULT_PERSONALIZATION: PersonalizationAnswers = {
  personalExperience: 'Tested for over 6 months in daily real-world conditions; thoroughly compared against competing models.',
  targetAudience: 'Discerning buyers seeking authentic quality without marketing fluff.',
  toneStyle: 'Brutally honest, witty, deeply entertaining, and transparent.',
  monetizationTrigger: 'Buy-It-For-Life (BIFL) — Eliminates replacement costs & pays for itself.',
  affiliateNetwork: 'Amazon Associates & Benable Auto-Affiliate',
  customAffiliateTag: 'dusty-20'
};

const EXPERIENCE_PRESETS = [
  '🛡️ Tested for 6+ months daily in real-world conditions',
  '💸 Bought 3 cheap alternatives that broke before finally upgrading to this',
  '✈️ Saved my vacation from becoming a total logistical nightmare',
  '🔬 Thought it was overhyped on social media until I tested the build quality',
  '☕ Daily morning workhorse that saved me 45 minutes every single day',
];

const AUDIENCE_PRESETS = [
  '🎒 Savvy travelers who hate checked luggage & heavy gear',
  '💻 Remote workers & desk setup obsessives seeking peak ergonomics',
  '🍳 Home cooks wanting restaurant-grade results without culinary school',
  '🌿 Skincare minimalists tired of 10-step routines that irritate skin',
  '🏠 Interior design lovers seeking timeless warmth on a reasonable budget',
];

const TONE_OPTIONS = [
  {
    id: 'witty_honest',
    label: 'Brutally Honest & Witty Storyteller',
    desc: 'Candid humor, real-world analogies, zero filter, supreme trust'
  },
  {
    id: 'gear_snob',
    label: 'Cynical Skeptic Turned True Believer',
    desc: 'Started off expecting disappointment, completely won over by nuance'
  },
  {
    id: 'best_friend',
    label: 'High-Energy Best Friend Spilling Tea',
    desc: 'Conversational, enthusiastic, juicy insider recommendations'
  },
  {
    id: 'quiet_luxury',
    label: 'Quiet Luxury & Aesthetic Connoisseur',
    desc: 'Sophisticated, design-focused, mindful, curated elegance'
  },
  {
    id: 'fast_roi',
    label: 'High-ROI Pragmatist & Money Saver',
    desc: 'Numbers-driven, cost-per-use breakdown, immediate utility'
  }
];

const BUYER_TRIGGERS = [
  {
    title: 'Buy-It-For-Life (BIFL)',
    desc: 'Justify the investment by eliminating cheap future replacements.'
  },
  {
    title: 'The Anti-Dupe / Stop Buying Cheap Knockoffs',
    desc: 'Why the cheap copies fail and why the original pays for itself.'
  },
  {
    title: 'Instant Problem-Solver & Time Saver',
    desc: 'Solves an agonizing daily frustration immediately.'
  },
  {
    title: 'Hidden Cult Favorite That Lives Up to Hype',
    desc: 'The secret weapon pros use that mainstream brands ignore.'
  },
  {
    title: 'The "No-Regrets" Gift Idea',
    desc: 'Guaranteed to delight even the pickiest recipient.'
  }
];

const AFFILIATE_NETWORKS = [
  'Amazon Associates',
  'Benable Auto-Affiliate',
  'LTK / RewardStyle',
  'ShopMy / Skimlinks',
  'Direct Brand Affiliate / Specific Store'
];

const PersonalizationWizard: React.FC<PersonalizationWizardProps> = ({
  answers,
  onChange,
  compact = false
}) => {
  const [isOpen, setIsOpen] = useState(!compact);

  const handleFieldChange = (key: keyof PersonalizationAnswers, val: string) => {
    onChange({
      ...answers,
      [key]: val
    });
  };

  const handleResetToDefault = () => {
    onChange(DEFAULT_PERSONALIZATION);
  };

  return (
    <div className="bg-gradient-to-br from-purple-50/70 via-indigo-50/50 to-amber-50/40 rounded-2xl border border-purple-200/80 shadow-xs overflow-hidden transition-all">
      {/* Header */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="p-4 sm:p-5 flex items-center justify-between cursor-pointer bg-white/60 hover:bg-white/90 transition-colors border-b border-purple-100"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-xs">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                Personalization & Money-Making Engine
              </h3>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black bg-purple-100 text-purple-800 uppercase tracking-wide">
                3-5 Custom Answers
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Tailor true-to-life stories, witty humor, buyer psychology, and affiliate tracking tags.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleResetToDefault();
            }}
            className="text-[11px] font-bold text-slate-500 hover:text-purple-600 flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 bg-white shadow-2xs"
            title="Reset to optimized defaults"
          >
            <RotateCcw className="w-3 h-3" />
            <span className="hidden sm:inline">Reset Defaults</span>
          </button>
          {isOpen ? (
            <ChevronUp className="w-5 h-5 text-slate-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-400" />
          )}
        </div>
      </div>

      {isOpen && (
        <div className="p-5 sm:p-6 space-y-6 animate-fade-in">
          {/* Question 1: Personal Experience & True Story */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-800">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-purple-600 text-white text-[10px] font-black">1</span>
                <span>Personal Experience & True Testing Story</span>
              </label>
              <span className="text-[11px] text-purple-700 font-semibold">Makes copy 100% human & believable</span>
            </div>

            <textarea
              rows={2}
              value={answers.personalExperience || ''}
              onChange={(e) => handleFieldChange('personalExperience', e.target.value)}
              placeholder="e.g. 'I used this bag across 5 countries and 40 train stations. The side zip was a lifesaver when security flagged my laptop.'"
              className="w-full text-xs sm:text-sm p-3 rounded-xl border border-purple-200 bg-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />

            <div className="flex flex-wrap gap-1.5 pt-1">
              {EXPERIENCE_PRESETS.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleFieldChange('personalExperience', preset)}
                  className={`text-[11px] font-medium px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                    answers.personalExperience === preset
                      ? 'bg-purple-600 text-white border-purple-600 font-bold shadow-2xs'
                      : 'bg-white text-slate-700 border-purple-100 hover:border-purple-300 hover:bg-purple-50/50'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Question 2: Target Audience & Problem Solved */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-800">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-indigo-600 text-white text-[10px] font-black">2</span>
                <span>Target Buyer & Core Frustration</span>
              </label>
              <span className="text-[11px] text-indigo-700 font-semibold">High-intent search match</span>
            </div>

            <input
              type="text"
              value={answers.targetAudience || ''}
              onChange={(e) => handleFieldChange('targetAudience', e.target.value)}
              placeholder="e.g. 'One-bag minimalist travelers who refuse to pay airline luggage fees'"
              className="w-full text-xs sm:text-sm p-3 rounded-xl border border-indigo-200 bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />

            <div className="flex flex-wrap gap-1.5 pt-1">
              {AUDIENCE_PRESETS.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleFieldChange('targetAudience', preset)}
                  className={`text-[11px] font-medium px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                    answers.targetAudience === preset
                      ? 'bg-indigo-600 text-white border-indigo-600 font-bold shadow-2xs'
                      : 'bg-white text-slate-700 border-indigo-100 hover:border-indigo-300 hover:bg-indigo-50/50'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Question 3: Tone & Entertainment Style */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-800">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-pink-600 text-white text-[10px] font-black">3</span>
                <span>Entertaining Tone & Humor Style</span>
              </label>
              <span className="text-[11px] text-pink-700 font-semibold">Bypasses boring AI style</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {TONE_OPTIONS.map((tone) => {
                const isSelected = answers.toneStyle === tone.label || (answers.toneStyle?.includes(tone.label.slice(0, 10)));
                return (
                  <div
                    key={tone.id}
                    onClick={() => handleFieldChange('toneStyle', `${tone.label} — ${tone.desc}`)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start gap-2.5 ${
                      isSelected
                        ? 'bg-pink-50 border-pink-500 ring-2 ring-pink-200'
                        : 'bg-white border-slate-200 hover:border-pink-300 hover:bg-pink-50/30'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-pink-600 border-pink-600 text-white' : 'border-slate-300'
                    }`}>
                      {isSelected && <Check className="w-2.5 h-2.5" />}
                    </div>
                    <div>
                      <div className="text-xs font-extrabold text-slate-900 leading-snug">{tone.label}</div>
                      <div className="text-[11px] text-slate-500 leading-tight mt-0.5">{tone.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Question 4: Monetization & Buying Trigger */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-800">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-600 text-white text-[10px] font-black">4</span>
                <span>Monetization Trigger (Affiliate Conversion Engine)</span>
              </label>
              <span className="text-[11px] text-emerald-700 font-semibold">High buying intent</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {BUYER_TRIGGERS.map((trigger, idx) => {
                const isSelected = answers.monetizationTrigger?.includes(trigger.title);
                return (
                  <div
                    key={idx}
                    onClick={() => handleFieldChange('monetizationTrigger', `${trigger.title} — ${trigger.desc}`)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start gap-2.5 ${
                      isSelected
                        ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200'
                        : 'bg-white border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/30'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300'
                    }`}>
                      {isSelected && <Check className="w-2.5 h-2.5" />}
                    </div>
                    <div>
                      <div className="text-xs font-extrabold text-slate-900 leading-snug">{trigger.title}</div>
                      <div className="text-[11px] text-slate-500 leading-tight mt-0.5">{trigger.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Question 5: Affiliate Network & Custom Tracking Tag */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-purple-100">
            <div>
              <label className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-800 mb-1.5">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-amber-600 text-white text-[10px] font-black">5</span>
                <span>Preferred Affiliate Network</span>
              </label>
              <select
                value={answers.affiliateNetwork || 'Amazon Associates'}
                onChange={(e) => handleFieldChange('affiliateNetwork', e.target.value)}
                className="w-full text-xs font-bold p-3 rounded-xl border border-amber-200 bg-white focus:ring-2 focus:ring-amber-500 focus:border-transparent text-slate-800"
              >
                {AFFILIATE_NETWORKS.map((net) => (
                  <option key={net} value={net}>
                    {net}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="flex items-center justify-between text-xs font-black uppercase tracking-wider text-slate-800 mb-1.5">
                <span>Affiliate Tracking Tag / Handle</span>
                <span className="text-[10px] text-slate-400 font-bold">Auto-injected in links</span>
              </label>
              <input
                type="text"
                value={answers.customAffiliateTag || ''}
                onChange={(e) => handleFieldChange('customAffiliateTag', e.target.value)}
                placeholder="e.g. dusty-20 or ltk/dusty"
                className="w-full text-xs font-mono font-bold p-3 rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PersonalizationWizard;
