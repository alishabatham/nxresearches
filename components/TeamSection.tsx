
import React from 'react';
import { TEAM_MEMBERS } from '../constants';
import { SectionHeader, CornerBrackets } from './Shared';

export const TeamSection = () => (
  <section id="about" className="py-24 md:py-56 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
      <SectionHeader 
        badge="Directorate" 
        title="Institutional Leads." 
        subtitle="Global nodes leading frontier research divisions with over 50+ combined years of industrial synthesis." 
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        {TEAM_MEMBERS.map((member, i) => (
          <div key={i} className="glass dark:glass-dark p-10 md:p-16 rounded-[2.5rem] md:rounded-[4rem] border border-black/5 dark:border-white/5 group hover:border-indigo-500/40 transition-all relative overflow-hidden">
            <CornerBrackets />
            <div className="w-16 h-16 md:w-24 md:h-24 rounded-2xl md:rounded-3xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 text-3xl md:text-5xl font-black mb-8 md:mb-12 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-xl shadow-indigo-600/20">
              {member.name.charAt(0)}
            </div>
            <h4 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mb-2 md:mb-3 tracking-tighter uppercase">{member.name}</h4>
            <div className="text-indigo-600 dark:text-indigo-400 text-[9px] md:text-[10px] mono font-bold uppercase tracking-[0.3em] md:tracking-[0.4em] mb-6 md:mb-10">{member.role}</div>
            <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl leading-relaxed mb-8 md:mb-12 font-medium">{member.bio}</p>
            <div className="flex flex-wrap gap-4 md:gap-6 mono text-[9px] md:text-[10px] font-black text-slate-400 dark:text-slate-600 uppercase tracking-widest">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-teal-500 dark:bg-teal-400"/>
                <span>Primary Node</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-teal-500 dark:bg-teal-400 animate-pulse"/>
                <span>Active</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
