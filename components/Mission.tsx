
import React from 'react';
import { Target, Zap, Shield, Layers, BookOpen, Fingerprint, Activity, Workflow } from 'lucide-react';

export const Mission = () => (
  <section id="mission" className="py-24 md:py-56 relative overflow-hidden border-b border-black/5 dark:border-white/5">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 md:gap-40 items-center">
      <div className="space-y-12 md:space-y-20">
        <div className="inline-block px-5 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-[0.6em] mono">
          CORE_PURPOSE
        </div>
        <h2 className="text-5xl md:text-8xl font-black text-slate-900 dark:text-white leading-[0.9] tracking-tighter uppercase">
          Real Mastery.<br/> <span className="text-indigo-600">Not just degrees.</span>
        </h2>
        <div className="space-y-8">
          <p className="text-slate-500 dark:text-slate-400 text-xl md:text-3xl font-medium leading-relaxed tracking-tight">
            NX Research bridges the gap between problems and evidence-based solutions through structured learning, ethical research, and impactful execution.
          </p>
          <ul className="space-y-4">
            {[
              "Learning results in practical competence",
              "Research results in meaningful outcomes",
              "Skills result in real-world applications"
            ].map((text, i) => (
              <li key={i} className="flex items-center gap-4 text-slate-400 dark:text-slate-600 mono text-xs uppercase tracking-widest font-black">
                <div className="w-2 h-2 rounded-full bg-teal-500" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {[
          { icon: BookOpen, title: 'Mentorship-Driven', desc: 'No pre-recorded videos. Live guidance and continuous feedback from industry leads.' },
          { icon: Workflow, title: 'Learning by Building', desc: 'Every concept is immediately applied to real projects. Build working systems, not just theories.' },
          { icon: Fingerprint, title: 'Ethical Integrity', desc: 'No shortcuts. No plagiarism. Complete originality and transparency in every research output.' },
          { icon: Activity, title: 'Real Outcomes', desc: 'Working projects, published research papers, and industrial job readiness.' },
        ].map((item, i) => (
          <div key={i} className="glass dark:glass-dark p-10 rounded-[3rem] border border-black/5 dark:border-white/5 hover:border-indigo-500/30 transition-all group relative overflow-hidden">
            <item.icon className="text-indigo-600 dark:text-indigo-400 mb-8 w-10 h-10 group-hover:scale-110 transition-transform" />
            <h4 className="text-xl font-black text-slate-900 dark:text-white uppercase mb-4 tracking-tight">{item.title}</h4>
            <p className="text-slate-500 text-sm font-medium leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
