
import React from 'react';
import { BrainCircuit, Stethoscope, Leaf, Globe, Landmark, Activity, HeartPulse } from 'lucide-react';
import { SectionHeader, CornerBrackets } from './Shared';

export const LabsSection = () => (
  <section id="research" className="py-24 md:py-56 relative">
    <div className="max-w-7xl mx-auto px-6">
      <SectionHeader badge="Global_Impact" title="Applied Research." subtitle="Executing high-impact initiatives across healthcare, sustainability, and government innovation." />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
        <div className="lg:col-span-8 glass dark:glass-dark rounded-[4rem] p-10 md:p-24 relative overflow-hidden group hover:bg-indigo-600/5 transition-all ring-1 ring-black/5 dark:ring-white/10">
          <CornerBrackets />
          <Globe className="text-indigo-600 dark:text-indigo-400 mb-12 w-16 h-16 md:w-24 md:h-24 group-hover:scale-110 transition-transform" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-none">Open Innovation</h3>
              <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl font-bold uppercase tracking-tight">Contributing to high-impact global topics via open-source tools and datasets.</p>
            </div>
            <div className="grid grid-cols-1 gap-6">
              {[
                { icon: HeartPulse, text: 'Healthcare & Biomedical' },
                { icon: Leaf, text: 'Climate & Sustainability' },
                { icon: Activity, text: 'Smart Systems & IoT' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
                  <item.icon size={20} className="text-indigo-500" />
                  <span className="mono text-[11px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-300">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 glass dark:glass-dark rounded-[4rem] p-10 md:p-16 relative overflow-hidden group hover:bg-teal-600/5 transition-all ring-1 ring-black/5 dark:ring-white/10 flex flex-col justify-between">
          <Landmark className="text-teal-600 dark:text-teal-400 mb-12 w-16 h-16 md:w-24 md:h-24 group-hover:scale-110 transition-transform" />
          <div className="space-y-8">
            <h3 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-none">Govt Grants</h3>
            <p className="text-slate-500 dark:text-slate-400 text-lg font-bold uppercase tracking-tight">Lifecycle support for funded research initiatives aligned with innovation goals.</p>
            <div className="p-6 bg-teal-500/10 rounded-2xl border border-teal-500/20 text-[10px] mono text-teal-600 dark:text-teal-400 uppercase font-black tracking-widest">
              Proposal Development // Impact Framework // Execution
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
