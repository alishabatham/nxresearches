
import React, { useState, useRef, useEffect } from 'react';
import { Terminal, X, Send, Loader2, Sparkles } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { PROGRAM_CATEGORIES } from '../constants';

export const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'assistant', content: string}[]>([
    { role: 'assistant', content: "SYSTEM_ONLINE: I am the NX Intelligence Unit. Describe your technical goals and I will route you to the appropriate research node." }
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const assistantRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    const handleEvents = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent && e.key === 'Escape') {
        setIsOpen(false);
      }
      if (e instanceof MouseEvent && assistantRef.current && !assistantRef.current.contains(e.target as Node)) {
        // Only close if it's not the trigger button
        const isTrigger = (e.target as HTMLElement).closest('[aria-label="Open AI Assistant"]');
        if (!isTrigger) setIsOpen(false);
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleEvents);
      window.addEventListener('mousedown', handleEvents);
    }
    return () => {
      window.removeEventListener('keydown', handleEvents);
      window.removeEventListener('mousedown', handleEvents);
    };
  }, [isOpen]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const context = JSON.stringify(PROGRAM_CATEGORIES);
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are the NX Research Intelligence Unit. Context: ${context}. User says: "${userMsg}". 
        Be concise, professional, and use terminal-style language. Suggest specific NX programs. Official email for enrollment: nxresearches@gmail.com.`,
      });

      const text = response.text || "PROTOCOL_ERROR: UNABLE_TO_SYNTHESIZE_RESPONSE";
      setMessages(prev => [...prev, { role: 'assistant', content: text }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "ERROR: SIGNAL_INTERRUPTED. PLEASE_RETRY." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[100] w-14 h-14 md:w-20 md:h-20 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-5xl hover:scale-110 transition-all border border-indigo-400/30 active:scale-95"
        aria-label="Open AI Assistant"
      >
        <Terminal className="w-6 h-6 md:w-8 md:h-8" />
        <div className="absolute -top-0.5 -right-0.5 md:-top-1 md:-right-1 w-3.5 h-3.5 md:w-5 md:h-5 bg-teal-400 rounded-full animate-pulse border-2 md:border-4 border-white dark:border-[#010206]" />
      </button>

      {isOpen && (
        <div 
          ref={assistantRef}
          className="fixed inset-4 sm:inset-auto sm:bottom-32 sm:right-10 z-[110] sm:w-[450px] sm:h-[680px] glass dark:glass-dark rounded-3xl sm:rounded-[3rem] border border-black/10 dark:border-white/10 shadow-5xl flex flex-col overflow-hidden animate-in zoom-in duration-300"
        >
          <div className="p-6 md:p-8 border-b border-black/5 dark:border-white/5 flex justify-between items-center bg-black/5 dark:bg-white/5">
            <div className="flex items-center gap-4">
              <Sparkles className="text-indigo-600 dark:text-indigo-400 w-4 h-4 md:w-5 md:h-5" />
              <span className="mono font-black text-[10px] md:text-[12px] uppercase tracking-[0.4em] text-slate-900 dark:text-white">NX_INTELLIGENCE</span>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="text-slate-500 hover:text-red-500 transition-colors p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full"
              aria-label="Close Assistant"
            >
              <X size={24} strokeWidth={3} />
            </button>
          </div>
          
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 md:p-10 space-y-6 md:space-y-8 mono text-[12px] md:text-[13px]">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] sm:max-w-[85%] p-4 md:p-6 rounded-2xl ${m.role === 'user' ? 'bg-indigo-600/10 dark:bg-indigo-600/20 border border-indigo-500/30 text-indigo-900 dark:text-indigo-100' : 'bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-slate-600 dark:text-slate-300'}`}>
                  <div className="text-[9px] font-black mb-2 opacity-40 uppercase tracking-widest">{m.role === 'user' ? 'RESEARCHER' : 'NX_SYSTEM'}</div>
                  <div className="leading-relaxed whitespace-pre-wrap">{m.content}</div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 p-4 md:p-6 rounded-2xl text-indigo-600 dark:text-indigo-400">
                  <Loader2 className="animate-spin w-5 h-5" />
                </div>
              </div>
            )}
          </div>

          <div className="p-6 md:p-8 bg-black/5 dark:bg-white/5 border-t border-black/10 dark:border-white/10 flex gap-3 md:gap-4">
            <input 
              autoFocus
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="ASK_NX..."
              className="flex-1 bg-white/50 dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-xl px-4 md:px-6 py-3 md:py-4 outline-none focus:border-indigo-500 text-slate-900 dark:text-white mono uppercase text-[10px] md:text-[12px] tracking-widest"
            />
            <button 
              onClick={handleSend}
              className="w-12 h-12 md:w-14 md:h-14 bg-indigo-600 rounded-xl flex items-center justify-center text-white hover:bg-indigo-500 transition-colors shadow-lg shrink-0"
            >
              <Send size={18} className="md:w-5 md:h-5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
