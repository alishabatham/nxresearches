
import React from 'react';
import { SectionHeader } from './Shared';

export const NetworkTopology = () => (
  <section className="py-24 md:py-56 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="glass-dark p-10 md:p-24 rounded-[3rem] md:rounded-[6rem] border border-white/5 relative overflow-hidden flex flex-col lg:flex-row items-center gap-16 md:gap-32">
        <div className="flex-1 space-y-8 md:space-y-12">
          <div className="inline-block px-4 md:px-5 py-1.5 md:py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] md:tracking-[0.6em] mono">
            NETWORK_MAP
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-8xl font-black text-white leading-[1] md:leading-[0.9] tracking-tighter uppercase">Global Node <br/><span className="text-indigo-500">Topology.</span></h2>
          <p className="text-slate-400 text-lg md:text-xl leading-relaxed max-w-lg font-medium">Our intelligence is decentralized. We operate through sovereign nodes connected via encrypted collaboration protocols across the globe.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-10 pt-4 md:pt-8">
            {['Berlin_Node_01', 'Mumbai_Node_02', 'SF_Node_03', 'London_Node_04'].map(node => (
              <div key={node} className="flex items-center gap-4 group cursor-default">
                <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-teal-400 shadow-[0_0_15px_rgba(45,212,191,0.5)] animate-pulse" />
                <span className="mono text-[10px] md:text-[11px] font-black text-white uppercase tracking-widest opacity-60 group-hover:opacity-100 transition-opacity">{node}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex-1 w-full flex justify-center items-center relative h-[300px] md:h-[500px]">
          <svg className="w-full h-full opacity-60" viewBox="0 0 400 400">
            <circle cx="200" cy="200" r="180" fill="none" stroke="rgba(99,102,241,0.1)" strokeWidth="1" />
            <circle cx="200" cy="200" r="130" fill="none" stroke="rgba(99,102,241,0.05)" strokeWidth="1" />
            
            <circle cx="200" cy="50" r="6" fill="#6366f1">
              <animate attributeName="opacity" values="0.2;1;0.2" dur="3s" repeatCount="indefinite" />
            </circle>
            <circle cx="350" cy="200" r="6" fill="#6366f1">
              <animate attributeName="opacity" values="0.2;1;0.2" dur="3s" repeatCount="indefinite" begin="0.7s" />
            </circle>
            <circle cx="200" cy="350" r="6" fill="#6366f1">
              <animate attributeName="opacity" values="0.2;1;0.2" dur="3s" repeatCount="indefinite" begin="1.4s" />
            </circle>
            <circle cx="50" cy="200" r="6" fill="#6366f1">
              <animate attributeName="opacity" values="0.2;1;0.2" dur="3s" repeatCount="indefinite" begin="2.1s" />
            </circle>

            <line x1="200" y1="50" x2="350" y2="200" stroke="rgba(99,102,241,0.2)" strokeWidth="0.5" strokeDasharray="5,5" />
            <line x1="350" y1="200" x2="200" y2="350" stroke="rgba(99,102,241,0.2)" strokeWidth="0.5" strokeDasharray="5,5" />
            <line x1="200" y1="350" x2="50" y2="200" stroke="rgba(99,102,241,0.2)" strokeWidth="0.5" strokeDasharray="5,5" />
            <line x1="50" y1="200" x2="200" y2="50" stroke="rgba(99,102,241,0.2)" strokeWidth="0.5" strokeDasharray="5,5" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-3xl md:text-6xl font-black text-indigo-500/10 mono tracking-[0.3em] md:tracking-[0.5em] select-none uppercase">NX_CORE</div>
          </div>
        </div>
      </div>
    </div>
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[1400px] md:h-[1400px] bg-indigo-600/5 rounded-full blur-[100px] md:blur-[200px] pointer-events-none" />
  </section>
);
