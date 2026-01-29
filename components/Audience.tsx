
import React from 'react';
import { SectionHeader } from './Shared';
import { Users, Briefcase, GraduationCap, Search, Sparkles } from 'lucide-react';

const AUDIENCES = [
  { icon: GraduationCap, title: 'Students', desc: 'B.Tech, M.Tech, and PhD seeking real project and research skills beyond classrooms.' },
  { icon: Briefcase, title: 'Young Professionals', desc: 'Looking to master new technologies and master high-complexity technical domains.' },
  { icon: Search, title: 'Aspiring Researchers', desc: 'Who want to publish quality research and follow ethical research methodologies.' },
  { icon: Sparkles, title: 'Career Switchers', desc: 'Building technical competence from scratch through structured learning roadmaps.' }
];

export const Audience = () => (
  <section className="py-24 md:py-56 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
      <SectionHeader 
        badge="Engagement" 
        title="Who joins our Network?" 
        subtitle="NX Research is ideal for anyone committed to moving beyond theoretical knowledge to real-world application." 
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {AUDIENCES.map((item, i) => (
          <div key={i} className="glass dark:glass-dark p-12 rounded-[3.5rem] border border-black/5 dark:border-white/5 group hover:bg-indigo-600/5 transition-all text-center">
            <div className="w-16 h-16 bg-indigo-600/10 rounded-2xl flex items-center justify-center mx-auto mb-8 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
              <item.icon size={28} />
            </div>
            <h4 className="text-2xl font-black text-slate-900 dark:text-white uppercase mb-4 tracking-tighter">{item.title}</h4>
            <p className="text-slate-500 dark:text-slate-500 text-sm font-medium leading-relaxed uppercase">{item.desc}</p>
          </div>
        ))}
      </div>
      
      <div className="mt-20 p-12 glass dark:glass-dark rounded-[3rem] border border-indigo-500/10 flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="flex-1 space-y-4 text-center md:text-left">
          <h3 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Ready to recode your learning?</h3>
          <p className="text-slate-500 font-medium max-w-lg">At NX Research, we don't just teach—we mentor you until you've built something real and understand it completely.</p>
        </div>
        <button onClick={() => document.getElementById('enroll')?.scrollIntoView({behavior:'smooth'})} className="px-12 py-5 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.4em] shadow-xl hover:bg-indigo-500 transition-all shrink-0">
          Initialize_Entry
        </button>
      </div>
    </div>
  </section>
);
