
import React, { useState, useEffect } from 'react';
import { Quote } from 'lucide-react';
import { MockAPI } from '../backend/api';
import { SectionHeader } from './Shared';

export const Testimonials = () => {
  const [data, setData] = useState<any[]>([]);
  useEffect(() => { 
    MockAPI.getTestimonials().then(setData); 
  }, []);
  
  return (
    <section className="py-56 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader badge="Social Proof" title="Researcher Feed." subtitle="Voices from our active global nodes." />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {data.map((t) => (
            <div key={t.id} className="glass dark:glass-dark p-12 md:p-16 rounded-[3rem] md:rounded-[5rem] border border-black/5 dark:border-white/5 relative group overflow-hidden">
              <Quote size={80} className="absolute -top-4 -right-4 opacity-5 text-indigo-500 rotate-12" />
              <p className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-12 leading-tight tracking-tight uppercase italic">"{t.content}"</p>
              <div className="flex items-center gap-6">
                <img src={t.avatar} className="w-14 h-14 md:w-16 md:h-16 rounded-2xl border border-black/5 dark:border-white/10" alt={t.name} />
                <div>
                  <div className="text-lg md:text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">{t.name}</div>
                  <div className="text-[9px] md:text-[10px] mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
