
import React from 'react';
import { Check } from 'lucide-react';

const PROMISES = [
  "Personalized Mentorship",
  "Structured Learning Roadmaps",
  "Hands-on Project Experience",
  "Research Methodology Training",
  "Continuous Feedback",
  "Ethical Practices",
  "Complete Understanding",
  "Real Outcomes & Readiness"
];

export const CallToAction = () => (
  <section className="py-32 md:py-64 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
      <div className="glass dark:glass-dark p-16 sm:p-24 md:p-40 rounded-[3rem] sm:rounded-[6rem] border border-black/5 dark:border-white/5 relative z-10 shadow-5xl overflow-hidden">
        <div className="absolute top-0 right-0 w-[50%] h-full bg-indigo-500/5 blur-[100px] pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="text-center lg:text-left space-y-12">
            <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-[1] md:leading-[0.8]">
              Join the <br/><span className="text-indigo-600 dark:text-indigo-500 text-gradient">Research.</span>
            </h2>
            <button onClick={() => document.getElementById('enroll')?.scrollIntoView({behavior:'smooth'})} className="w-full sm:w-auto px-16 md:px-32 py-5 md:py-10 bg-indigo-600 text-white rounded-2xl sm:rounded-[3rem] font-black text-xs md:text-sm uppercase tracking-[0.5em] md:tracking-[0.8em] shadow-5xl shadow-indigo-600/40 hover:bg-indigo-500 transition-all active:scale-95">
              Access_Hub
            </button>
          </div>
          
          <div className="bg-black/5 dark:bg-white/5 p-10 md:p-16 rounded-[2.5rem] border border-black/10 dark:border-white/10 space-y-8">
            <div className="text-[10px] mono font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest border-b border-black/10 dark:border-white/10 pb-6">
              THE_NX_PROMISE // VERIFIED
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {PROMISES.map((promise, i) => (
                <div key={i} className="flex items-center gap-4 text-slate-600 dark:text-slate-400">
                  <div className="w-5 h-5 rounded-full bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-500 shrink-0">
                    <Check size={12} strokeWidth={4} />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-tight">{promise}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="aurora-blob top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-500/10 w-[600px] h-[600px] md:w-[1400px] md:h-[1400px] -z-10" />
  </section>
);
