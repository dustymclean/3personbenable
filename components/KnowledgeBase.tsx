import React, { useState, useEffect } from 'react';
import { getHistory, deleteItem, HistoryItem } from '../services/storageService';
import { OptimizedBoard, OptimizedPin } from '../types';
import AuthorCard from './AuthorCard';
import InteractionSection from './InteractionSection';
import { Copy, Trash2, Database, Layers, Bookmark, Check, DollarSign, Search, Tag, Share2 } from 'lucide-react';

const KnowledgeBase: React.FC = () => {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<HistoryItem | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    const list = getHistory();
    setHistory(list);
    if (list.length > 0 && !selectedItem) {
      setSelectedItem(list[0]);
    }
  }, []);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if(confirm('Are you sure you want to delete this item?')) {
        deleteItem(id);
        const updated = getHistory();
        setHistory(updated);
        if (selectedItem?.id === id) {
          setSelectedItem(updated[0] || null);
        }
    }
  };

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const renderBoard = (item: HistoryItem, board: OptimizedBoard) => (
    <div className="animate-fade-in space-y-6">
      <div className="bg-white rounded-3xl shadow-lg overflow-hidden border-t-4 border-purple-600 border-x border-b border-slate-200">
        <div className="p-6 sm:p-8 space-y-4">
          <div className="flex justify-between items-start gap-4">
            <div>
              <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-purple-100 text-purple-800">
                {board.category || 'Full Curated Board'}
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 mb-2 leading-tight">{board.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">{board.description}</p>
              {board.soleSourceUrl && (
                 <p className="mt-2 text-xs font-bold text-purple-600 uppercase tracking-wide">
                    Main Source: {board.soleSourceUrl}
                 </p>
              )}
            </div>
            <div className="flex flex-col gap-2 shrink-0">
              <button 
                onClick={() => copyToClipboard(board.title, 'kb-board-title')} 
                className="inline-flex items-center gap-1 text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-xl font-bold border border-slate-200 transition-colors"
              >
                {copiedKey === 'kb-board-title' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />} 
                Copy Title
              </button>
              <button 
                onClick={() => copyToClipboard(board.description, 'kb-board-desc')} 
                className="inline-flex items-center gap-1 text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-xl font-bold border border-slate-200 transition-colors"
              >
                {copiedKey === 'kb-board-desc' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />} 
                Copy Desc
              </button>
            </div>
          </div>

          {board.monetizationSummary && (
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-emerald-600" />
                <span className="font-bold text-slate-800">Est. Revenue:</span>
                <span className="font-black text-emerald-800">{board.monetizationSummary.estimatedMonthlyRevenueRange}</span>
              </div>
              <span className="text-[11px] text-slate-500 font-semibold">{board.monetizationSummary.highIntentAngle}</span>
            </div>
          )}

          <AuthorCard
            authorHandle={board.authorHandle || 'dusty'}
            authorName={board.authorName || 'Dusty McLean'}
            authorAvatar={board.authorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
            compact={true}
          />
        </div>
      </div>

      <div className="space-y-6">
        {board.sections.map((section, sIndex) => (
          <div key={sIndex} className="bg-white rounded-3xl shadow-md border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 px-6 sm:px-8 py-5 border-b border-slate-200">
              <h4 className="text-base sm:text-lg font-black text-slate-800 uppercase mb-1 tracking-tight">{section.sectionTitle}</h4>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{section.sectionDescription}</p>
            </div>
            <div className="divide-y divide-slate-100">
              {section.items.map((it, iIndex) => (
                <div key={iIndex} className="p-6 hover:bg-slate-50/50 transition-colors">
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex items-center gap-2">
                        <h5 className="font-black text-slate-900 text-base sm:text-lg">{it.productName}</h5>
                        <span className="px-2 py-0.5 rounded-lg text-[10px] bg-slate-200 text-slate-700 font-black uppercase shrink-0">{it.brand}</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {it.tags && it.tags.map(tag => (
                           <span key={tag} className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-lg border border-indigo-100">#{tag}</span>
                        ))}
                      </div>
                      <div className="bg-amber-50/50 p-4 rounded-2xl border border-amber-200/60">
                         <p className="text-slate-800 leading-relaxed text-xs sm:text-sm whitespace-pre-wrap">{it.note}</p>
                      </div>
                      <div className="text-xs text-indigo-600 font-bold">
                        <span className="text-slate-400 font-normal mr-2">Retailer:</span>
                        {it.potentialRetailer}
                      </div>
                    </div>
                    <div className="flex sm:flex-col gap-2 shrink-0">
                      <button 
                        onClick={() => copyToClipboard(it.productName, `kb-it-name-${sIndex}-${iIndex}`)} 
                        className="px-3 py-1.5 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-1"
                      >
                        {copiedKey === `kb-it-name-${sIndex}-${iIndex}` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                        Name
                      </button>
                      <button 
                        onClick={() => copyToClipboard(it.note, `kb-it-note-${sIndex}-${iIndex}`)} 
                        className="px-3 py-1.5 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-all flex items-center gap-1"
                      >
                        {copiedKey === `kb-it-note-${sIndex}-${iIndex}` ? <Check className="w-3 h-3 text-emerald-300" /> : <Copy className="w-3 h-3" />}
                        Story
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <InteractionSection targetId={item.id} title={board.title} />
    </div>
  );

  const renderPin = (item: HistoryItem, pin: OptimizedPin) => (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden border border-slate-200 animate-fade-in p-6 sm:p-8 space-y-6">
      <div className="flex justify-between items-center border-b border-slate-100 pb-4">
        <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-100 text-indigo-800">
          Single Link Story Post
        </span>
        <button 
          onClick={() => copyToClipboard(pin.productName, 'kb-pin-title')} 
          className="inline-flex items-center gap-1 text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-xl font-bold"
        >
          {copiedKey === 'kb-pin-title' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />} 
          Copy Title
        </button>
      </div>

      <div>
        <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-1">{pin.productName}</h3>
        <p className="text-xs text-slate-500 font-bold uppercase">Category: {pin.category}</p>
      </div>

      {pin.storyAngle && (
        <div className="bg-purple-50 p-3 rounded-xl border border-purple-200 text-xs text-purple-900 font-semibold">
          📖 Story Angle: "{pin.storyAngle}"
        </div>
      )}

      <div className="bg-amber-50/50 p-6 rounded-3xl border border-amber-200/80">
        <p className="text-slate-800 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-normal">"{pin.note}"</p>
      </div>

      {pin.monetization && (
        <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200 space-y-2 text-xs">
          <div className="flex items-center justify-between font-black text-slate-900">
            <span className="flex items-center gap-1 text-emerald-700">
              <DollarSign className="w-4 h-4" /> Monetization Trigger:
            </span>
            <span className="text-emerald-800">{pin.monetization.estimatedCommissionRate}</span>
          </div>
          <p className="text-slate-700">{pin.monetization.conversionTrigger}</p>
        </div>
      )}

      <AuthorCard
        authorHandle={pin.authorHandle || 'dusty'}
        authorName={pin.authorName || 'Dusty McLean'}
        authorAvatar={pin.authorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
        compact={true}
      />

      <InteractionSection targetId={item.id} title={pin.productName} />
    </div>
  );

  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-220px)] gap-6">
       {/* Sidebar Repository List */}
       <div className="w-full md:w-80 bg-white rounded-3xl shadow-md border border-slate-200 overflow-hidden flex flex-col shrink-0">
          <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center gap-2">
             <Database className="w-4 h-4 text-purple-600" />
             <div>
                <h2 className="font-extrabold text-slate-900 text-sm">Archived Curations</h2>
                <p className="text-[10px] text-slate-500 font-bold uppercase">{history.length} SAVED STORIES</p>
             </div>
          </div>

          <div className="overflow-y-auto flex-1 p-3 space-y-2">
             {history.length === 0 && (
                <div className="text-center py-20 text-slate-400 text-sm font-medium">Repository Empty</div>
             )}
             {history.map(item => (
                <div 
                   key={item.id}
                   onClick={() => setSelectedItem(item)}
                   className={`p-3.5 rounded-2xl border cursor-pointer transition-all duration-200 ${
                     selectedItem?.id === item.id 
                       ? 'border-purple-600 bg-purple-50/60 ring-2 ring-purple-100 shadow-xs' 
                       : 'border-slate-200 bg-white hover:border-purple-300'
                   }`}
                >
                   <div className="flex justify-between items-start gap-2">
                      <div className="flex-1 min-w-0">
                         <span className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${item.type === 'BOARD' ? 'bg-purple-600 text-white' : 'bg-indigo-600 text-white'}`}>
                           {item.type}
                         </span>
                         <h4 className="text-xs font-extrabold text-slate-900 mt-2 truncate">
                            {item.type === 'BOARD' ? (item.data as OptimizedBoard).title : (item.data as OptimizedPin).productName}
                         </h4>
                         <p className="text-[10px] text-slate-400 font-medium mt-1">
                            {new Date(item.timestamp).toLocaleDateString()}
                         </p>
                      </div>
                      <button 
                         onClick={(e) => handleDelete(item.id, e)}
                         className="text-slate-300 hover:text-red-600 transition-colors p-1"
                         title="Delete item"
                      >
                         <Trash2 className="w-4 h-4" />
                      </button>
                   </div>
                </div>
             ))}
          </div>
       </div>

       {/* Selected Board/Pin Detail View */}
       <div className="flex-1 overflow-y-auto pr-2 pb-10">
          {selectedItem ? (
             selectedItem.type === 'BOARD' 
                ? renderBoard(selectedItem, selectedItem.data as OptimizedBoard)
                : renderPin(selectedItem, selectedItem.data as OptimizedPin)
          ) : (
             <div className="h-full flex flex-col items-center justify-center text-slate-400 bg-white rounded-3xl border-2 border-dashed border-slate-200 p-8">
                <Bookmark className="w-12 h-12 mb-3 text-slate-300" />
                <p className="text-base font-bold text-slate-700">Select a saved board to view details</p>
             </div>
          )}
       </div>
    </div>
  );
};

export default KnowledgeBase;
