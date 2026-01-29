
import React from 'react';
import { WORKSHOP_TYPES } from '../constants';
import { SectionHeader, CornerBrackets } from './Shared';
import { Calendar, Sparkles, MoveRight, CheckCircle } from 'lucide-react';

export const Workshops = () => (
  <section className="py-24 md:py-56 relative overflow-hidden bg-slate-500/[0.02] dark:bg-white/[0.01]">
    <div className="max-w-7xl mx-auto px-6">
      <SectionHeader 
        badge="Live_Events" 
        title="Institutional Workshops." 
        subtitle="Intensive training sessions designed for immediate skill acquisition and research roadmap clarity." 
      />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        {WORKSHOP_TYPES.map((ws, i) => (
          <div key={i} className="glass dark:glass-dark p-12 rounded-[4rem] border border-black/5 dark:border-white/5 group hover:border-teal-500/40 transition-all relative overflow-hidden flex flex-col justify-between h-[600px] md:h-[650px]">
            <CornerBrackets />
            <div className="space-y-8 relative z-10">
              <div className="w-16 h-16 bg-teal-500/10 rounded-2xl flex items-center justify-center text-teal-600 dark:text-teal-400 group-hover:bg-teal-600 group-hover:text-white transition-all">
                <Calendar size={28} />
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tighter leading-none">{ws.title}</div>
                <div className="text-xl font-black text-indigo-600 dark:text-indigo-400 mono uppercase">{ws.fee}</div>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-lg font-medium leading-relaxed">{ws.desc}</p>
              
              <div className="pt-8 border-t border-black/5 dark:border-white/5 space-y-4">
                <div className="text-[10px] mono font-black text-slate-400 uppercase tracking-widest">Key_Themes</div>
                <ul className="space-y-3">
                  {ws.themes.map((theme, tIdx) => (
                    <li key={tIdx} className="flex items-center gap-3 text-slate-900 dark:text-slate-300 font-bold uppercase text-[10px] tracking-tight">
                      <CheckCircle size={14} className="text-teal-500" />
                      {theme}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <button className="relative z-10 w-full py-5 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-400 group-hover:bg-teal-600 group-hover:text-white group-hover:border-teal-600 transition-all flex items-center justify-center gap-4">
              Explore_Sessions <MoveRight size={14} />
            </button>

            <div className="absolute -bottom-10 -right-10 text-[10rem] font-black text-teal-500/[0.02] group-hover:text-teal-500/[0.05] transition-colors pointer-events-none">
              {i + 1}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 p-12 glass dark:glass-dark rounded-[3rem] border border-indigo-500/10 flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="flex items-center gap-6">
           <div className="w-16 h-16 bg-indigo-600/10 rounded-full flex items-center justify-center text-indigo-600">
             <Sparkles size={32} />
           </div>
           <div className="space-y-1">
             <h4 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Custom Corporate Training</h4>
             <p className="text-slate-500 font-medium">We deliver intensive bootcamps tailored for industrial R&D teams.</p>
           </div>
        </div>
        <a href="mailto:nxresearches@gmail.com" className="px-12 py-5 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.4em] shadow-xl hover:bg-indigo-500 transition-all shrink-0">
          Inquire_Training
        </a>
      </div>
    </div>
  </section>
);
