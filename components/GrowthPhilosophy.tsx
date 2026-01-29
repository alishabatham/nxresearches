
import React from 'react';
import { GROWTH_PHASES } from '../constants';
import { SectionHeader, CornerBrackets } from './Shared';

export const GrowthPhilosophy = () => (
  <section className="py-24 md:py-56 relative overflow-hidden bg-slate-900 text-white">
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <SectionHeader 
        badge="Evolution" 
        title="Growth Philosophy." 
        subtitle="Our roadmap towards establishing NX Research University—a full-scale university focused on innovation." 
        centered={false}
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-20">
        {GROWTH_PHASES.map((phase, i) => (
          <div key={i} className="group relative">
            <div className="absolute -left-10 top-0 text-9xl font-black text-white/[0.03] pointer-events-none group-hover:text-indigo-500/10 transition-colors">
              0{phase.phase}
            </div>
            <div className="space-y-6 relative z-10">
              <div className="w-12 h-1 border-t-4 border-indigo-600" />
              <h4 className="text-3xl font-black uppercase tracking-tighter leading-none">{phase.title}</h4>
              <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-sm">{phase.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-32 p-12 md:p-24 glass-dark rounded-[4rem] border border-white/10 relative overflow-hidden text-center">
        <CornerBrackets />
        <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8">Ultimate Vision.</h3>
        <p className="text-xl md:text-3xl text-indigo-400 mono font-bold uppercase tracking-widest max-w-4xl mx-auto leading-relaxed">
          "Establishing NX Research University—a research-driven institution focused on applied technology and societal leadership."
        </p>
      </div>
    </div>
    <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 to-transparent pointer-events-none" />
  </section>
);
