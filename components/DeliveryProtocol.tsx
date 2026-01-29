
import React from 'react';
import { SESSION_DELIVERY, ICON_MAP } from '../constants';
import { SectionHeader, CornerBrackets } from './Shared';
import { ArrowRight } from 'lucide-react';

export const DeliveryProtocol = () => (
  <section className="py-24 md:py-56 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
      <SectionHeader 
        badge="Protocol" 
        title="Delivery Structure." 
        subtitle="Clarifying the architecture of our engagement nodes. From community awareness to intensive conceptual deep dives." 
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16">
        {/* Free Sessions */}
        <div className="glass dark:glass-dark p-12 md:p-20 rounded-[4rem] border border-black/5 dark:border-white/5 relative group">
          <CornerBrackets />
          <div className="space-y-12">
            <div className="flex justify-between items-center">
              <h3 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Community Sessions</h3>
              <div className="px-4 py-1 bg-teal-500/10 text-teal-600 dark:text-teal-400 rounded-full mono text-[9px] font-black uppercase tracking-widest">Free_Access</div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SESSION_DELIVERY.free.map((item, i) => (
                <div key={i} className="p-6 bg-black/5 dark:bg-white/5 rounded-2xl flex items-center gap-4 group-hover:bg-white/10 transition-colors">
                  <div className="text-indigo-600 dark:text-indigo-400">
                    {React.createElement(ICON_MAP[item.icon] || ICON_MAP['Activity'], { size: 18 })}
                  </div>
                  <span className="mono text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-300">{item.title}</span>
                </div>
              ))}
            </div>
            <p className="text-slate-500 text-sm font-medium leading-relaxed italic">"Purpose: Awareness, exploration, and institutional guidance."</p>
          </div>
        </div>

        {/* Paid Sessions */}
        <div className="glass dark:glass-dark p-12 md:p-20 rounded-[4rem] border border-indigo-500/20 bg-indigo-500/[0.02] relative group">
          <CornerBrackets />
          <div className="space-y-12">
            <div className="flex justify-between items-center">
              <h3 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Mentorship Sessions</h3>
              <div className="px-4 py-1 bg-indigo-600 text-white rounded-full mono text-[9px] font-black uppercase tracking-widest">Paid_Protocol</div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SESSION_DELIVERY.paid.map((item, i) => (
                <div key={i} className="p-6 bg-indigo-600/10 rounded-2xl flex items-center gap-4 group-hover:bg-indigo-600 transition-all group-hover:text-white">
                  <div className="text-indigo-600 dark:text-indigo-400 group-hover:text-white">
                    {React.createElement(ICON_MAP[item.icon] || ICON_MAP['Zap'], { size: 18 })}
                  </div>
                  <span className="mono text-[10px] font-black uppercase tracking-widest">{item.title}</span>
                </div>
              ))}
            </div>
            <p className="text-indigo-600 dark:text-indigo-400 text-sm font-black uppercase tracking-widest">Concept deep dives + Practical execution + Feedback</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);
