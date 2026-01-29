
import React from 'react';
import { Activity, ArrowDown, MoveRight } from 'lucide-react';

export const Hero = () => (
  <section className="relative pt-48 sm:pt-64 lg:pt-80 pb-32 sm:pb-48 overflow-hidden">
    <div className="aurora-blob top-[-20%] left-[-10%] md:top-[-30%] md:left-[-15%] bg-indigo-600/20 w-[600px] h-[600px] md:w-[1200px] md:h-[1200px]" />
    <div className="aurora-blob bottom-[10%] right-[-5%] md:bottom-[0%] md:right-[-10%] bg-teal-600/10 w-[500px] h-[500px] md:w-[1000px] md:h-[1000px]" />
    
    <div className="max-w-7xl mx-auto px-6 relative z-10 text-center lg:text-left">
      <div className="inline-flex items-center gap-4 px-6 py-2.5 glass dark:glass-dark rounded-full text-indigo-600 dark:text-indigo-400 text-[10px] md:text-[11px] mono font-black uppercase tracking-[0.6em] mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <Activity size={14} className="text-teal-500" /> 
        <span>Research_Innovation_Node // V2.6</span>
      </div>
      
      <h1 className="text-[10vw] lg:text-[10rem] font-black text-slate-900 dark:text-white tracking-tighter leading-[0.85] mb-12 animate-in fade-in slide-in-from-bottom-8 duration-1000 uppercase">
        Transforming <span className="text-indigo-600">Whys.</span><br />
        Discovering <span className="text-gradient">Hows.</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
        <div className="lg:col-span-7">
          <p className="text-xl md:text-3xl lg:text-4xl text-slate-500 dark:text-slate-400 font-medium leading-tight tracking-tight uppercase mb-10 max-w-3xl">
            Independent research & mentorship hub. We bridge the gap between academic theory and real-world industrial scale.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <button onClick={() => document.getElementById('enroll')?.scrollIntoView({behavior:'smooth'})} className="px-12 py-6 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.4em] shadow-4xl hover:bg-indigo-500 transition-all active:scale-95 flex items-center justify-center gap-4 group">
              Join_Program <MoveRight className="group-hover:translate-x-2 transition-transform" size={18} />
            </button>
            <button onClick={() => document.getElementById('programs')?.scrollIntoView({behavior:'smooth'})} className="px-12 py-6 glass dark:glass-dark text-slate-900 dark:text-white rounded-2xl font-black text-xs uppercase tracking-[0.4em] border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5 transition-all">
              Explore_Matrix
            </button>
          </div>
        </div>
        <div className="lg:col-span-5 hidden lg:flex flex-col gap-6">
          <div className="p-8 glass dark:glass-dark rounded-[2.5rem] border border-white/5 space-y-4">
            <div className="text-[10px] mono font-black text-teal-400 uppercase tracking-widest">CURRENT_INITIATIVE</div>
            <div className="text-2xl font-black text-white uppercase tracking-tighter">Sovereign Intelligence R&D</div>
            <div className="flex items-center gap-4 text-slate-500 mono text-[9px] font-bold uppercase">
              <span>ACTIVE_NODES: 500+</span>
              <span>SYNC: 94%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
