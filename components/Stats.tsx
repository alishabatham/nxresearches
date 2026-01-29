
import React from 'react';

export const Stats = () => (
  <section className="py-20 md:py-32 border-y border-black/5 dark:border-white/5 bg-slate-500/[0.03] dark:bg-white/[0.01]">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-32">
      {[
        { label: "Sovereign Nodes", value: "500+" }, 
        { label: "Artifacts Published", value: "142" },
        { label: "Active Units", value: "09" }, 
        { label: "Accuracy Index", value: "94%" }
      ].map((stat, i) => (
        <div key={i} className="text-center md:text-left space-y-2 md:space-y-4">
          <div className="text-4xl sm:text-5xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-none">{stat.value}</div>
          <div className="text-[10px] md:text-[12px] mono font-bold text-slate-500 uppercase tracking-[0.3em] md:tracking-[0.5em]">{stat.label}</div>
        </div>
      ))}
    </div>
  </section>
);
