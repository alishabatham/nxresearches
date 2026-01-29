
import React from 'react';
import { Mail, Phone, MessageSquare, ShieldCheck } from 'lucide-react';

export const Footer = () => (
  <footer className="bg-[#000000] pt-48 md:pt-80 pb-16 md:pb-32 border-t border-white/5 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 md:gap-48 pb-32 md:pb-64">
        <div className="sm:col-span-2 space-y-10 md:space-y-20">
          <div className="flex items-center space-x-4 md:space-x-8">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-indigo-600 rounded-xl md:rounded-2xl flex items-center justify-center text-white font-bold text-2xl md:text-4xl shadow-2xl">NX</div>
            <span className="text-3xl md:text-5xl font-black tracking-tighter text-white uppercase">RESEARCH</span>
          </div>
          <p className="text-slate-500 text-3xl md:text-4xl max-w-xl leading-[1] md:leading-[0.9] font-black tracking-tighter uppercase">
            Transforming Curiosity into Evidence-Based Clarity.
          </p>
          <div className="flex flex-wrap gap-10 md:gap-20"> 
            {['GITHUB', 'TWITTER', 'LINKEDIN'].map(s => (
              <a key={s} href="#" className="mono text-[12px] md:text-[14px] font-black uppercase tracking-[0.6em] md:tracking-[0.8em] text-slate-600 hover:text-indigo-400 transition-colors">{s}</a>
            ))} 
          </div>
        </div>
        
        <div className="space-y-8 md:space-y-16">
          <h5 className="text-[10px] md:text-[12px] mono font-black text-white uppercase tracking-[0.6em] md:tracking-[0.8em]">Direct_Access</h5>
          <ul className="space-y-6 md:space-y-10 text-slate-500 font-bold text-base md:text-lg mono">
            <li>
              <a href="mailto:nxresearches@gmail.com" className="hover:text-indigo-400 uppercase transition-all flex items-center gap-4">
                <Mail size={22} className="shrink-0" />
                nxresearches@gmail.com
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-teal-400 uppercase transition-all flex items-center gap-4">
                <MessageSquare size={22} className="shrink-0" />
                WhatsApp Node
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-8 md:space-y-16">
          <h5 className="text-[10px] md:text-[12px] mono font-black text-white uppercase tracking-[0.6em] md:tracking-[0.8em]">Institutional_Info</h5>
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-indigo-400 font-black mono text-lg uppercase">
               <ShieldCheck size={20} /> 
               SECURE_DOMAIN
            </div>
            <p className="text-slate-600 mono text-[11px] uppercase tracking-widest leading-relaxed">
              NX Research is a sovereign innovation hub bridging academia and industry.
            </p>
          </div>
          <div className="pt-6 border-t border-white/5 text-[10px] mono text-slate-800 font-bold uppercase tracking-[0.4em]">VERIFIED_ENVIRONMENT</div>
        </div>
      </div>

      <div className="pt-16 md:pt-24 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10 text-[10px] md:text-[12px] mono font-black uppercase tracking-[0.5em] text-slate-700 text-center">
        <p>© 2024 NX RESEARCH ORGANIZATION. ALL_NODES_ACTIVE.</p>
        <div className="flex flex-wrap justify-center gap-10 md:gap-20"> 
          <a href="#" className="hover:text-white transition-colors">Legal_Protocols</a> 
          <a href="#" className="hover:text-white transition-colors">Data_Security</a> 
          <a href="#" className="hover:text-white transition-colors">Ethical_Code</a> 
        </div>
      </div>
    </div>
  </footer>
);
