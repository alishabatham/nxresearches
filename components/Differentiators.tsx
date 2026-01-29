
import React from 'react';
import { UserCheck, Construction, Lightbulb, ShieldCheck, Target, Key } from 'lucide-react';
import { SectionHeader, CornerBrackets } from './Shared';

const DIFFS = [
  { icon: UserCheck, title: 'Mentorship-Driven', desc: 'No pre-recorded lectures. Personalized live guidance and continuous feedback from industry leads.' },
  { icon: Construction, title: 'Learning by Building', desc: 'Immediate application of theory to real-world projects and robust technical systems.' },
  { icon: Lightbulb, title: 'Confusion to Mastery', desc: 'Step-by-step guidance from beginner foundations to complete industrial and academic mastery.' },
  { icon: ShieldCheck, title: 'Ethical Integrity', desc: 'Strict adherence to original work, absolute transparency, and rigorous research ethics.' },
  { icon: Target, title: 'Real-World Outcomes', desc: 'Focus on practical competence—published papers and job-ready skills, not just certificates.' },
  { icon: Key, title: 'Complete Ownership', desc: 'You don\'t just get a finished project—you understand every line of code and architectural choice.' }
];

export const Differentiators = () => (
  <section className="py-24 md:py-56 relative bg-slate-500/[0.03] dark:bg-white/[0.01]">
    <div className="max-w-7xl mx-auto px-6">
      <SectionHeader 
        badge="Differentiation" 
        title="The NX Advantage." 
        subtitle="What makes our institution the benchmark for research-driven skill development." 
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        {DIFFS.map((diff, i) => (
          <div key={i} className="glass dark:glass-dark p-10 md:p-14 rounded-[3.5rem] border border-black/5 dark:border-white/5 hover:border-indigo-500/30 transition-all group relative overflow-hidden">
            <CornerBrackets />
            <div className="w-14 h-14 bg-indigo-600/10 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-8 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-xl shadow-indigo-600/10">
              <diff.icon size={28} />
            </div>
            <h4 className="text-2xl font-black text-slate-900 dark:text-white uppercase mb-4 tracking-tighter leading-none">{diff.title}</h4>
            <p className="text-slate-500 dark:text-slate-500 text-lg font-medium leading-relaxed">{diff.desc}</p>
            <div className="absolute -bottom-4 -right-4 text-9xl font-black text-indigo-500/5 group-hover:text-indigo-500/10 transition-colors pointer-events-none">
              {i + 1}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
