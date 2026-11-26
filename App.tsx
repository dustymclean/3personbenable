import React, { useState } from 'react';
import ItemOptimizer from './components/ItemOptimizer';
import BoardGenerator from './components/BoardGenerator';
import MoneyMachineHub from './components/MoneyMachineHub';
import KnowledgeBase from './components/KnowledgeBase';
import SearchAndDiscovery from './components/SearchAndDiscovery';
import UserProfileView from './components/UserProfileView';
import { AppMode } from './types';
import { getCurrentUser } from './services/storageService';
import { Link2, Layers, Compass, User, Database, Sparkles, CheckCircle2, DollarSign, Zap } from 'lucide-react';

function App() {
  const [mode, setMode] = useState<AppMode>(AppMode.SINGLE_ITEM);
  const [selectedProfileHandle, setSelectedProfileHandle] = useState<string | undefined>(undefined);
  const currentUser = getCurrentUser();

  const handleSelectProfile = (handle: string) => {
    setSelectedProfileHandle(handle);
    setMode(AppMode.PROFILES);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      {/* Top Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setMode(AppMode.SINGLE_ITEM)}>
              <div className="h-9 w-9 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-xl flex items-center justify-center text-white font-extrabold text-xl shadow-md">
                B
              </div>
              <div className="flex flex-col">
                <span className="font-black text-xl tracking-tight text-slate-900 leading-none">
                  Benable<span className="text-purple-600">Auto</span>
                </span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                  High-Yield Affiliate & Viral Story Platform
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => setMode(AppMode.MONEY_MACHINE)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 text-xs font-black transition-all cursor-pointer shadow-2xs"
              >
                <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                <span>Money Machine</span>
              </button>

              <button
                onClick={() => handleSelectProfile(currentUser.handle)}
                className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors border border-slate-200 cursor-pointer"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-7 h-7 rounded-full object-cover border border-purple-300"
                />
                <div className="text-left hidden sm:block">
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-bold text-slate-900 leading-none">{currentUser.name}</span>
                    <CheckCircle2 className="w-3 h-3 text-indigo-600" />
                  </div>
                  <span className="text-[10px] text-slate-500 font-medium block">@{currentUser.handle}</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Header & Mode Selector */}
      <div className="bg-white border-b border-slate-200 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col items-center text-center mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-gradient-to-r from-purple-100 to-indigo-100 text-purple-900 mb-2 border border-purple-200/60">
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              Advanced Money Making & Entertaining Story Engine
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Create, Personalize & Monetize on Benable
            </h1>
          </div>
          
          {/* Main Navigation Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 max-w-5xl mx-auto bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
            <button
              onClick={() => setMode(AppMode.SINGLE_ITEM)}
              className={`flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-200 cursor-pointer ${
                mode === AppMode.SINGLE_ITEM
                  ? 'bg-white text-indigo-700 shadow-md ring-1 ring-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Link2 className="w-4 h-4" />
              <span>Single Link</span>
            </button>

            <button
              onClick={() => setMode(AppMode.FULL_BOARD)}
              className={`flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-200 cursor-pointer ${
                mode === AppMode.FULL_BOARD
                  ? 'bg-white text-purple-700 shadow-md ring-1 ring-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Full Board</span>
            </button>

            <button
              onClick={() => setMode(AppMode.MONEY_MACHINE)}
              className={`flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-200 cursor-pointer ${
                mode === AppMode.MONEY_MACHINE
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-emerald-700 hover:text-emerald-900 hover:bg-emerald-50'
              }`}
            >
              <DollarSign className="w-4 h-4" />
              <span>Money Hub</span>
            </button>

            <button
              onClick={() => setMode(AppMode.DISCOVERY)}
              className={`flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-200 cursor-pointer ${
                mode === AppMode.DISCOVERY
                  ? 'bg-white text-amber-700 shadow-md ring-1 ring-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Compass className="w-4 h-4 text-amber-500" />
              <span>Discover</span>
            </button>

            <button
              onClick={() => {
                setSelectedProfileHandle(currentUser.handle);
                setMode(AppMode.PROFILES);
              }}
              className={`flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-200 cursor-pointer ${
                mode === AppMode.PROFILES
                  ? 'bg-white text-blue-700 shadow-md ring-1 ring-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Profiles</span>
            </button>

            <button
              onClick={() => setMode(AppMode.KNOWLEDGE_BASE)}
              className={`flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-200 cursor-pointer ${
                mode === AppMode.KNOWLEDGE_BASE
                  ? 'bg-white text-slate-900 shadow-md ring-1 ring-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Database className="w-4 h-4" />
              <span>Archive</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        {mode === AppMode.SINGLE_ITEM && <ItemOptimizer />}
        {mode === AppMode.FULL_BOARD && <BoardGenerator />}
        {mode === AppMode.MONEY_MACHINE && <MoneyMachineHub />}
        {mode === AppMode.DISCOVERY && <SearchAndDiscovery onSelectProfile={handleSelectProfile} />}
        {mode === AppMode.PROFILES && <UserProfileView initialHandle={selectedProfileHandle} onSelectProfile={handleSelectProfile} />}
        {mode === AppMode.KNOWLEDGE_BASE && <KnowledgeBase />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-500 font-medium">
              System optimized for <strong className="text-slate-800">High-Converting Affiliate Stories & SEO Rankings</strong> • Personal anecdotes & high-intent buyer hooks
            </p>
            <div className="flex justify-center gap-2">
               <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-800">
                  Affiliate Monetized
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black bg-purple-100 text-purple-800">
                  Entertaining Stories
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black bg-blue-100 text-blue-800">
                  SEO Matrix
                </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
