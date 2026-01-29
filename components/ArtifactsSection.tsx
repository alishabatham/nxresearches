
import React, { useState } from 'react';
import { Github, Search, Filter } from 'lucide-react';
import { ARTIFACTS, ICON_MAP } from '../constants';
import { CornerBrackets } from './Shared';

export const ArtifactsSection = () => {
  const [filter, setFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredArtifacts = ARTIFACTS.filter(art => {
    const matchesFilter = filter === 'ALL' || art.type.toUpperCase().includes(filter);
    const matchesSearch = art.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         art.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const categories = ['ALL', 'SOURCE CODE', 'WHITEPAPER', 'DATA MODEL'];

  return (
    <section id="artifacts" className="py-24 md:py-56 relative bg-slate-500/[0.02] dark:bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-20 md:mb-24">
          <div className="space-y-6">
            <div className="inline-block px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-600 dark:text-indigo-400 text-[9px] font-black uppercase tracking-[0.5em] mono">
              REPOSITORY
            </div>
            <h2 className="text-5xl md:text-8xl font-black text-slate-900 dark:text-white leading-[0.9] tracking-tighter uppercase">Institutional Artifacts.</h2>
          </div>
          <div className="w-full md:w-auto flex flex-col sm:flex-row gap-4">
             <div className="relative group flex-1 sm:w-64">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
                <input 
                  type="text" 
                  placeholder="SEARCH_ARCHIVE..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-6 py-4 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl outline-none focus:border-indigo-500/50 text-slate-900 dark:text-white mono text-[11px] uppercase tracking-widest"
                />
             </div>
             <button className="flex items-center justify-center gap-4 px-8 py-4 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-600/20">
              <Github size={18} />
              <span>GITHUB_SYNC</span>
            </button>
          </div>
        </div>

        <div className="flex overflow-x-auto gap-4 mb-16 no-scrollbar pb-2">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full mono text-[9px] font-black uppercase tracking-widest whitespace-nowrap border transition-all ${filter === cat ? 'bg-indigo-500 border-indigo-400 text-white' : 'bg-black/5 dark:bg-white/5 border-black/5 dark:border-white/10 text-slate-500 hover:border-black/20 dark:hover:border-white/20'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 min-h-[400px]">
          {filteredArtifacts.length > 0 ? filteredArtifacts.map((art, i) => {
            const Icon = ICON_MAP[art.icon];
            return (
              <div key={i} className="glass dark:glass-dark p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] border border-black/5 dark:border-white/5 group hover:border-indigo-500/40 transition-all relative overflow-hidden animate-in fade-in zoom-in duration-500">
                <CornerBrackets />
                <div className="flex justify-between items-start mb-8 md:mb-12">
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-xl group-hover:shadow-indigo-600/20">
                    <Icon size={28} className="md:w-8 md:h-8" />
                  </div>
                  <div className="text-[9px] md:text-[10px] mono font-black text-slate-400 dark:text-slate-600 uppercase tracking-widest bg-black/5 dark:bg-white/5 px-4 py-1.5 rounded-full">
                    {art.type}
                  </div>
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mb-4 md:mb-6 tracking-tight uppercase">{art.title}</h3>
                <div className="flex flex-wrap gap-2 md:gap-3 mb-8 md:mb-12">
                  {art.tags.map(tag => (
                    <span key={tag} className="text-[9px] md:text-[10px] mono text-indigo-600 dark:text-indigo-400/60 font-bold uppercase border border-indigo-500/10 px-3 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between items-center pt-8 md:pt-10 border-t border-black/5 dark:border-white/5">
                  <div className="space-y-1 md:space-y-2">
                    <div className="text-[8px] md:text-[9px] mono text-slate-400 dark:text-slate-600 font-bold uppercase tracking-widest">Complexity</div>
                    <div className="text-xs md:text-sm font-black text-slate-900 dark:text-white mono uppercase">{art.complexity}</div>
                  </div>
                  <div className="space-y-1 md:space-y-2 text-right">
                    <div className="text-[8px] md:text-[9px] mono text-slate-400 dark:text-slate-600 font-bold uppercase tracking-widest">Status</div>
                    <div className="text-xs md:text-sm font-black text-teal-600 dark:text-teal-400 mono uppercase">{art.status}</div>
                  </div>
                </div>
              </div>
            );
          }) : (
            <div className="col-span-full flex flex-col items-center justify-center py-40 text-center space-y-6">
               <div className="w-20 h-20 bg-black/5 dark:bg-white/5 rounded-full flex items-center justify-center text-slate-400 dark:text-slate-700">
                 <Search size={40} />
               </div>
               <div className="mono text-[12px] font-black uppercase tracking-[0.4em] text-slate-400 dark:text-slate-500">NO_ARTIFACTS_MATCHING_CRITERIA</div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
