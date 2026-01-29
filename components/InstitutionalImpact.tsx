
import React from 'react';
import { IMPACT_METRICS, ICON_MAP } from '../constants';
import { SectionHeader, CornerBrackets } from './Shared';

export const InstitutionalImpact = () => (
  <section className="py-24 md:py-56 relative overflow-hidden bg-slate-900 text-white">
    <div className="max-w-7xl mx-auto px-6">
      <SectionHeader 
        badge="Metrics" 
        title="Institutional Impact." 
        subtitle="Quantifying our contribution to the global research ecosystem through decentralized nodes." 
        centered={false}
      />
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-32">
        {IMPACT_METRICS.map((metric, i) => {
          const Icon = ICON_MAP[metric.icon];
          return (
            <div key={i} className="glass-dark p-12 rounded-[3.5rem] border border-white/5 group hover:border-indigo-500/40 transition-all relative overflow-hidden">
               <CornerBrackets />
               <div className="space-y-8 relative z-10">
                 <div className="w-14 h-14 bg-indigo-600/10 rounded-2xl flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                   <Icon size={28} />
                 </div>
                 <div className="space-y-1">
                   <div className="text-6xl font-black tracking-tighter uppercase leading-none">{metric.value}</div>
                   <div className="text-[10px] mono font-bold text-slate-500 uppercase tracking-widest">{metric.label}</div>
                 </div>
               </div>
               <div className="absolute -bottom-4 -right-4 text-9xl font-black text-white/[0.02] group-hover:text-indigo-500/[0.05] transition-colors pointer-events-none">
                 {i + 1}
               </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="p-12 md:p-24 glass-dark rounded-[4rem] border border-white/5 relative overflow-hidden group">
          <CornerBrackets />
          <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-10 leading-none">The Sovereign <br/><span className="text-indigo-500">Advantage.</span></h3>
          <ul className="space-y-8">
            {[
              'Decentralized Peer-to-Peer Research Network',
              'Direct-to-Industry Skill Synthesis',
              'Open-Source Knowledge Sovereignty',
              'Institutional Resource Optimization'
            ].map((text, i) => (
              <li key={i} className="flex items-center gap-6">
                 <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
                    <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                 </div>
                 <span className="text-lg md:text-xl font-bold uppercase tracking-tight text-slate-300">{text}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="space-y-12">
          <div className="space-y-6">
            <h4 className="text-3xl font-black text-indigo-400 uppercase tracking-tighter">Applied Research Nodes</h4>
            <p className="text-slate-400 text-xl leading-relaxed">We operate beyond institutional borders. Every student and professional in our network becomes a contributing node to a larger, sovereign intelligence pool.</p>
          </div>
          <div className="h-px bg-white/5" />
          <div className="flex gap-10">
             <div className="space-y-2">
               <div className="text-[10px] mono font-bold text-slate-600 uppercase tracking-widest">Global_Status</div>
               <div className="text-2xl font-black text-teal-400 uppercase">FULLY_OPERATIONAL</div>
             </div>
             <div className="space-y-2">
               <div className="text-[10px] mono font-bold text-slate-600 uppercase tracking-widest">Network_Sync</div>
               <div className="text-2xl font-black text-indigo-400 uppercase">99.98%_UPTIME</div>
             </div>
          </div>
        </div>
      </div>
    </div>
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(99,102,241,0.05)_0%,transparent_50%)] pointer-events-none" />
  </section>
);
