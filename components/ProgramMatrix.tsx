
import React, { useState } from 'react';
import { Clock, ChevronRight, Check } from 'lucide-react';
import { PROGRAM_CATEGORIES, ICON_MAP } from '../constants';
import { SectionHeader, CornerBrackets } from './Shared';

interface ProgramMatrixProps {
  onSelectTrack: (id: string) => void;
}

export const ProgramMatrix = ({ onSelectTrack }: ProgramMatrixProps) => {
  const [activeTab, setActiveTab] = useState(PROGRAM_CATEGORIES[0].id);
  const activeCategory = PROGRAM_CATEGORIES.find(c => c.id === activeTab);
  
  return (
    <section className="py-32 md:py-56 relative bg-slate-500/[0.02] dark:bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader badge="Matrix" title="Research Catalog." subtitle="Precision mentorship tracks across technical, academic, and industrial domains." />
        
        <div className="flex flex-col lg:flex-row gap-10 md:gap-16">
          <div className="w-full lg:w-1/3 flex lg:flex-col overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 gap-4 no-scrollbar">
            {PROGRAM_CATEGORIES.map(cat => (
              <button 
                key={cat.id} 
                onClick={() => setActiveTab(cat.id)} 
                className={`flex-shrink-0 w-80 lg:w-full p-8 rounded-[2rem] border transition-all text-left group flex items-center justify-between ${activeTab === cat.id ? 'glass dark:glass-dark border-indigo-500/50 bg-indigo-500/5 dark:bg-indigo-500/5' : 'border-black/5 dark:border-white/5 hover:bg-black/[0.02] dark:hover:bg-white/[0.02]'}`}
              >
                <div className="flex items-center gap-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${activeTab === cat.id ? 'bg-indigo-600 text-white' : 'bg-black/5 dark:bg-white/5 text-slate-400 dark:text-slate-500'}`}>
                    {React.createElement(ICON_MAP[cat.icon], { size: 24 })}
                  </div>
                  <div>
                    <span className={`block text-xl font-black tracking-tight uppercase ${activeTab === cat.id ? 'text-slate-900 dark:text-white' : 'text-slate-400 dark:text-slate-500'}`}>
                      {cat.title}
                    </span>
                    <span className="text-[10px] mono font-bold text-slate-400 dark:text-slate-600 uppercase tracking-widest">{cat.items.length} Modules</span>
                  </div>
                </div>
                <ChevronRight className={`hidden lg:block transition-transform text-slate-400 ${activeTab === cat.id ? 'rotate-90 text-indigo-500' : ''}`} />
              </button>
            ))}
          </div>

          <div className="w-full lg:w-2/3 glass dark:glass-dark rounded-[3rem] p-8 md:p-16 border border-black/5 dark:border-white/5 relative overflow-hidden">
            <CornerBrackets />
            <div className="space-y-12 relative z-10">
              <div className="space-y-4">
                <h3 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-none">{activeCategory?.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">{activeCategory?.tagline}</p>
              </div>

              <div className="grid grid-cols-1 gap-8">
                {activeCategory?.items.map((item, i) => (
                  <div key={i} className="bg-black/[0.03] dark:bg-white/[0.02] border border-black/5 dark:border-white/5 p-8 md:p-12 rounded-[2.5rem] group hover:border-indigo-500/30 transition-all">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 pb-10 border-b border-black/5 dark:border-white/5">
                      <div className="space-y-2">
                        <h4 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tight">{item.name}</h4>
                        {item.description && <p className="text-slate-500 dark:text-slate-500 text-sm mono uppercase tracking-widest">{item.description}</p>}
                      </div>
                      {item.fee && (
                        <div className="text-3xl font-black text-indigo-600 dark:text-indigo-400 tracking-tighter uppercase">{item.fee}</div>
                      )}
                    </div>

                    {item.tiers ? (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {item.tiers.map((tier, idx) => (
                          <div key={idx} className="glass dark:glass-dark p-6 rounded-2xl border border-black/5 dark:border-white/10 flex flex-col justify-between hover:border-indigo-500/40 transition-all">
                            <div className="space-y-2 mb-8">
                              <div className="text-[10px] mono font-black text-slate-400 dark:text-slate-600 uppercase tracking-widest">{tier.duration}</div>
                              <div className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-tight">{tier.label}</div>
                            </div>
                            <div className="space-y-4">
                              <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400">{tier.fee}</div>
                              <button 
                                onClick={() => onSelectTrack(activeTab)}
                                className="w-full py-3 bg-indigo-600 text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-indigo-500 transition-all"
                              >
                                Select_Unit
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <button 
                        onClick={() => onSelectTrack(activeTab)}
                        className="px-12 py-4 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-600/20"
                      >
                        Enroll_Unit
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
