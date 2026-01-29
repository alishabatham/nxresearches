
import React from 'react';
import { RESEARCH_CYCLE, ICON_MAP } from '../constants';
import { SectionHeader } from './Shared';
import { ChevronRight } from 'lucide-react';

export const ResearchCycle = () => (
  <section className="py-24 md:py-48 relative overflow-hidden bg-slate-500/[0.03] dark:bg-white/[0.01]">
    <div className="max-w-7xl mx-auto px-6">
      <SectionHeader 
        badge="Framework" 
        title="The Research Cycle." 
        subtitle="A clinical protocol for transforming technical curiosity into peer-validated institutional output." 
      />
      
      <div className="relative">
        <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-indigo-500/10 -translate-y-1/2 z-0" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 relative z-10">
          {RESEARCH_CYCLE.map((step, i) => {
            const Icon = ICON_MAP[step.icon];
            return (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="w-20 h-20 md:w-24 md:h-24 bg-nx-base dark:bg-[#010206] border-2 border-indigo-500/20 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-8 group-hover:border-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-xl">
                  <Icon size={32} />
                </div>
                <div className="space-y-4">
                  <div className="mono text-[10px] font-black text-slate-400 uppercase tracking-widest">Phase_0{i + 1}</div>
                  <h4 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">{step.title}</h4>
                  <p className="text-slate-500 dark:text-slate-500 text-sm font-medium leading-relaxed max-w-[200px] mx-auto uppercase">{step.desc}</p>
                </div>
                {i < RESEARCH_CYCLE.length - 1 && (
                  <ChevronRight className="hidden lg:block absolute -right-6 top-1/2 -translate-y-1/2 text-indigo-500/20" size={32} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);
