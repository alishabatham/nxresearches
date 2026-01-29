
import React from 'react';
import { PROJECT_MASTERY_PLANS } from '../constants';
import { SectionHeader, CornerBrackets } from './Shared';
import { Zap, Check } from 'lucide-react';

export const ProjectMasteryPlans = () => (
  <section className="py-24 md:py-56 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
      <SectionHeader 
        badge="Institutional_Plans" 
        title="Academic Project Mastery." 
        subtitle="Tiered mentorship for B.Tech, M.Tech, and PhD candidates. Focused on high-speed build vs deep economic research." 
      />
      
      <div className="space-y-32">
        {PROJECT_MASTERY_PLANS.map((group, idx) => (
          <div key={idx} className="space-y-12">
            <div className="flex items-center gap-6">
              <div className="h-px flex-1 bg-black/5 dark:bg-white/5" />
              <h3 className="text-2xl md:text-4xl font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest px-8 py-3 glass dark:glass-dark rounded-full border border-indigo-500/20">{group.category}</h3>
              <div className="h-px flex-1 bg-black/5 dark:bg-white/5" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {group.plans.map((plan, pIdx) => (
                <div key={pIdx} className="glass dark:glass-dark p-10 md:p-14 rounded-[3.5rem] border border-black/5 dark:border-white/5 group hover:border-indigo-500/40 transition-all relative overflow-hidden flex flex-col justify-between">
                  <CornerBrackets />
                  <div className="space-y-8">
                    <div className="flex justify-between items-start">
                      <div className="w-12 h-12 bg-indigo-600/10 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                        <Zap size={20} />
                      </div>
                      <div className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter uppercase">{plan.price}</div>
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter leading-none">{plan.title}</h4>
                      <div className="h-px w-12 bg-indigo-500/30" />
                    </div>

                    <ul className="space-y-4">
                      {plan.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex gap-4 text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-tight items-start">
                          <Check size={16} className="text-teal-500 shrink-0 mt-0.5" strokeWidth={3} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button className="mt-12 w-full py-5 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-400 hover:bg-indigo-600 hover:text-white transition-all">
                    Initiate_Protocol
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
