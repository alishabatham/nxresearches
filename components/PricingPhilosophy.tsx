
import React from 'react';
import { PRICING_LOGIC, ICON_MAP } from '../constants';
import { SectionHeader, CornerBrackets } from './Shared';

export const PricingPhilosophy = () => (
  <section className="py-24 md:py-48 bg-slate-500/[0.03] dark:bg-white/[0.01] relative">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col lg:flex-row items-center gap-16 md:gap-32">
        <div className="flex-1 space-y-12">
           <div className="space-y-6">
             <div className="inline-block px-5 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-[0.6em] mono">
               Economics
             </div>
             <h2 className="text-4xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-[0.9]">Dynamic Pricing <br/><span className="text-indigo-600">Philosophy.</span></h2>
           </div>
           <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl font-medium max-w-xl">Our premium fee structure is not arbitrary. It is calibrated based on three sovereign factors ensuring fair but elite value delivery.</p>
        </div>
        
        <div className="flex-1 grid grid-cols-1 gap-6 w-full">
           {PRICING_LOGIC.map((logic, i) => {
             const Icon = ICON_MAP[logic.icon];
             return (
               <div key={i} className="glass dark:glass-dark p-10 rounded-[2.5rem] border border-black/5 dark:border-white/5 flex items-center gap-8 group hover:border-indigo-500/30 transition-all">
                 <div className="w-16 h-16 bg-indigo-600/10 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-xl">
                   <Icon size={24} />
                 </div>
                 <div className="space-y-1">
                   <h4 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">{logic.title}</h4>
                   <p className="text-slate-500 dark:text-slate-500 text-sm font-medium">{logic.desc}</p>
                 </div>
               </div>
             );
           })}
        </div>
      </div>
    </div>
  </section>
);
