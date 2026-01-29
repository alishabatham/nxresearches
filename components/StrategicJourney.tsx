
import React from 'react';
import { JOURNEY_STEPS } from '../constants';
import { SectionHeader } from './Shared';

export const StrategicJourney = () => (
  <section id="journey" className="py-24 md:py-56 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
      <SectionHeader 
        badge="Protocol" 
        title="The Mastery Path." 
        subtitle="Our 6-phase onboarding protocol designed for deep technical evolution from confusion to clarity." 
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        {JOURNEY_STEPS.map((step, i) => (
          <div key={i} className="glass dark:glass-dark p-10 md:p-16 rounded-[3rem] md:rounded-[4rem] border border-black/5 dark:border-white/5 group hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-all relative overflow-hidden">
            <div className="text-7xl md:text-9xl font-black text-slate-900/5 dark:text-white/5 absolute -top-4 -right-4 group-hover:text-indigo-500/10 transition-colors pointer-events-none">
              0{step.number}
            </div>
            <div className="relative z-10 space-y-8">
              <div className="w-12 h-1 bg-indigo-600 rounded-full" />
              <div className="space-y-4">
                <h4 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tight">{step.title}</h4>
                <p className="text-slate-500 dark:text-slate-400 text-lg font-medium leading-relaxed">{step.description}</p>
              </div>
              <ul className="space-y-4">
                {step.points.map((pt, j) => (
                  <li key={j} className="flex items-center gap-3 text-[10px] md:text-xs mono font-black text-indigo-600 dark:text-indigo-400/60 uppercase tracking-widest">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" /> 
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
