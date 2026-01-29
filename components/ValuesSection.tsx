
import React from 'react';
import { CORE_VALUES, ICON_MAP } from '../constants';
import { SectionHeader } from './Shared';

export const ValuesSection = () => (
  <section className="py-24 md:py-56 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
      <SectionHeader badge="Principles" title="Institutional Values." subtitle="The ethical framework governing our decentralized operations." />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8">
        {CORE_VALUES.map((val, i) => {
          const Icon = ICON_MAP[val.icon];
          return (
            <div key={i} className="glass dark:glass-dark p-8 md:p-10 rounded-3xl md:rounded-[3rem] border border-black/5 dark:border-white/5 group hover:border-teal-500/30 transition-all">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-teal-500/10 rounded-xl flex items-center justify-center text-teal-600 dark:text-teal-400 mb-6 md:mb-8 group-hover:bg-teal-500 group-hover:text-white transition-all">
                <Icon size={20} className="md:w-6 md:h-6" />
              </div>
              <h4 className="text-lg md:text-xl font-black text-slate-900 dark:text-white mb-3 md:mb-4 uppercase tracking-tighter">{val.title}</h4>
              <p className="text-slate-500 dark:text-slate-500 text-sm leading-relaxed font-medium">{val.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);
