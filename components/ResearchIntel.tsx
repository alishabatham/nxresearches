
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { RESEARCH_DOMAINS, ICON_MAP } from '../constants';
import { SectionHeader, CornerBrackets } from './Shared';
import { Loader2, Radio, Sparkles, MoveRight } from 'lucide-react';

export const ResearchIntel = () => {
  const [selectedDomain, setSelectedDomain] = useState(RESEARCH_DOMAINS[0]);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generateAnalysis = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `As the NX Research Intelligence unit, provide a high-level, highly technical, and futuristic 3-point analysis of current trends in: ${selectedDomain}. 
        Format as clear points. Use professional, clinical institutional tone. Keep it under 150 words.`,
      });
      setAnalysis(response.text || "SIGNAL_ERROR: UNABLE_TO_SYNTHESIZE_DATA");
    } catch (e) {
      setAnalysis("ERROR: CONNECTION_TIMEOUT_IN_AGI_CORE");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 md:py-56 relative overflow-hidden bg-indigo-900/[0.03] dark:bg-indigo-900/[0.01]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-32 items-center">
          <div className="space-y-12">
            <SectionHeader 
              badge="Intelligence" 
              title="Predictive Research." 
              subtitle="Query the NX Core for real-time trend synthesis and future technological trajectories." 
              centered={false} 
            />
            
            <div className="space-y-6">
              <label className="text-[10px] mono font-black text-slate-400 uppercase tracking-widest block ml-4">Select_Target_Domain</label>
              <div className="flex flex-wrap gap-3">
                {RESEARCH_DOMAINS.map((domain) => (
                  <button 
                    key={domain}
                    onClick={() => setSelectedDomain(domain)}
                    className={`px-6 py-3 rounded-full mono text-[10px] font-black uppercase tracking-widest border transition-all ${selectedDomain === domain ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10 text-slate-500 hover:border-indigo-500/50'}`}
                  >
                    {domain}
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={generateAnalysis}
              disabled={loading}
              className="px-12 py-5 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.4em] shadow-xl hover:bg-indigo-500 transition-all flex items-center gap-4 disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" /> : <><Radio size={16} /> Synthesis_Core_Pulse</>}
            </button>
          </div>

          <div className="relative">
            <div className="glass dark:glass-dark p-10 md:p-16 rounded-[4rem] border border-indigo-500/20 min-h-[400px] flex flex-col justify-center relative overflow-hidden group">
              <CornerBrackets />
              <div className="absolute top-0 right-0 p-8 text-indigo-500/10 group-hover:text-indigo-500/30 transition-colors">
                <Sparkles size={120} />
              </div>

              {loading ? (
                <div className="flex flex-col items-center gap-6 text-indigo-600 dark:text-indigo-400">
                  <div className="w-16 h-16 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin" />
                  <span className="mono text-[10px] font-black uppercase tracking-[0.4em]">Calibrating_Neural_Node...</span>
                </div>
              ) : analysis ? (
                <div className="space-y-8 animate-in fade-in zoom-in duration-500">
                  <div className="flex items-center gap-4 text-indigo-600 dark:text-indigo-400">
                    <Radio size={20} className="animate-pulse" />
                    <span className="mono text-[11px] font-black uppercase tracking-[0.4em]">Live_Intelligence_Feed</span>
                  </div>
                  <div className="prose dark:prose-invert max-w-none">
                    <p className="text-slate-600 dark:text-slate-300 text-lg md:text-xl font-medium leading-relaxed italic border-l-4 border-indigo-500/30 pl-8">
                      {analysis}
                    </p>
                  </div>
                  <div className="pt-6 border-t border-black/5 dark:border-white/5 flex justify-between items-center text-[9px] mono font-bold text-slate-400 uppercase tracking-widest">
                    <span>Verified_By: NX_AGI_V2</span>
                    <span>Confidence: 98.4%</span>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-6 opacity-30 group-hover:opacity-50 transition-opacity">
                  <div className="text-6xl text-indigo-500 flex justify-center"><Radio size={80} strokeWidth={1} /></div>
                  <p className="mono text-[10px] font-black uppercase tracking-[0.6em] max-w-xs mx-auto">Standby for intelligence synthesis... Select a domain to initialize.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
