
import React from 'react';
import { CheckCircle2, Star, ShieldCheck } from 'lucide-react';
import { MENTORSHIP_LEVELS } from '../constants';
import { SectionHeader, CornerBrackets } from './Shared';

export const MentorshipTiers = () => (
  <section className="py-24 md:py-56 bg-slate-500/[0.03] dark:bg-white/[0.01]">
    <div className="max-w-7xl mx-auto px-6">
      <SectionHeader 
        badge="Engagement" 
        title="Mentorship Models." 
        subtitle="Tiered mentorship following our Dynamic Pricing Philosophy: Value is based on depth of mastery and personalization." 
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
        {MENTORSHIP_LEVELS.map((tier, i) => (
          <div key={i} className={`glass dark:glass-dark p-10 md:p-14 rounded-[3.5rem] border transition-all flex flex-col justify-between group relative ${tier.level === 4 ? 'border-indigo-500/40 bg-indigo-500/[0.02] shadow-5xl shadow-indigo-500/10 ring-1 ring-indigo-500/30' : 'border-black/5 dark:border-white/5'}`}>
            {tier.level === 4 && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] flex items-center gap-2">
                <ShieldCheck size={12} fill="white" /> TOP_TIER
              </div>
            )}
            <div className="space-y-8 md:space-y-12">
              <div className="flex justify-between items-center">
                <div className="text-[10px] mono font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">Protocol_0{tier.level}</div>
                <div className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">{tier.price}</div>
              </div>
              <div className="space-y-3">
                <h4 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tighter leading-none">{tier.title}</h4>
                <div className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.3em]">{tier.target}</div>
              </div>
              <div className="h-px bg-black/10 dark:bg-white/10" />
              <ul className="space-y-6">
                {tier.benefits.map((b, j) => (
                  <li key={j} className="flex gap-4 text-slate-500 dark:text-slate-400 text-sm font-medium leading-tight items-start">
                    <CheckCircle2 size={18} className="text-teal-500 shrink-0" /> 
                    <span className="uppercase tracking-tight font-black text-[10px]">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button 
              onClick={() => document.getElementById('enroll')?.scrollIntoView({behavior:'smooth'})}
              className={`mt-12 w-full py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.4em] transition-all ${tier.level === 4 ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20 hover:bg-indigo-50' : 'bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:bg-black/10 dark:hover:bg-white/10'}`}>
              Select_Plan
            </button>
          </div>
        ))}
      </div>
    </div>
  </section>
);
