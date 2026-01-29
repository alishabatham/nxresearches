
import React from 'react';
import { Target, Sparkles, BookOpen, Fingerprint } from 'lucide-react';

export const Vision = () => (
  <section className="py-24 md:py-64 relative overflow-hidden bg-[#000000] text-white">
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 md:gap-40 items-center">
        <div className="space-y-16">
          <div className="space-y-8">
            <div className="inline-block px-5 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-[10px] font-black uppercase tracking-[0.6em] mono">
              INSTITUTIONAL_VISION
            </div>
            <h2 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] uppercase">
              Curiosity <br/> <span className="text-indigo-500">To Clarity.</span>
            </h2>
            <p className="text-slate-400 text-xl md:text-3xl font-medium leading-relaxed tracking-tight max-w-xl">
              We envision a research-driven ecosystem where evidence leads to informed action and knowledge leads to meaningful societal impact.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            {[
              { label: 'Academic Impact', value: 'National Recognized' },
              { label: 'Problem Solving', value: 'Evidence-Based' },
              { label: 'Ethical Standards', value: 'Pure Integrity' },
              { label: 'Learner Journey', value: 'Ground-Up Learning' }
            ].map((item, i) => (
              <div key={i} className="space-y-2 border-l-2 border-indigo-500/30 pl-6">
                <div className="text-[10px] mono text-slate-600 uppercase font-black tracking-widest">{item.label}</div>
                <div className="text-xl font-black uppercase tracking-tight">{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="aspect-square glass-dark rounded-full border border-white/10 flex items-center justify-center p-12 md:p-24 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-transparent animate-pulse" />
            <div className="relative z-10 text-center space-y-10">
              <Sparkles size={64} className="text-indigo-400 mx-auto group-hover:scale-125 transition-transform duration-700" />
              <div className="space-y-4">
                <h3 className="text-4xl font-black uppercase tracking-tighter">The Vision_Node</h3>
                <p className="text-slate-500 mono text-xs uppercase tracking-[0.2em] leading-relaxed">
                  Research should not be limited to classrooms—it must contribute to solving real-world problems.
                </p>
              </div>
              <div className="flex justify-center gap-4">
                <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse delay-100" />
                <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse delay-200" />
              </div>
            </div>
          </div>
          {/* Orbiting Elements */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none animate-[spin_20s_linear_infinite]">
             <div className="absolute top-[10%] left-1/2 w-4 h-4 bg-teal-500 rounded-full blur-sm" />
             <div className="absolute bottom-[10%] right-1/2 w-3 h-3 bg-indigo-500 rounded-full blur-sm" />
          </div>
        </div>
      </div>
    </div>
  </section>
);
