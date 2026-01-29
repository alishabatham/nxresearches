
import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import { Server, Activity, ShieldCheck, Cpu, X, CheckCircle2, AlertCircle, Loader2, Terminal as TerminalIcon } from 'lucide-react';

export const CornerBrackets = () => (
  <div className="absolute inset-0 pointer-events-none opacity-20">
    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-indigo-500 rounded-tl-sm" />
    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-indigo-500 rounded-tr-sm" />
    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-indigo-500 rounded-bl-sm" />
    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-indigo-500 rounded-br-sm" />
  </div>
);

export const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [percent, setPercent] = useState(0);
  const [status, setStatus] = useState('Initializing NX_Core...');

  useEffect(() => {
    const sequence = [
      { p: 15, s: 'Verifying Security_Protocols...' },
      { p: 35, s: 'Mapping Global_Nodes...' },
      { p: 65, s: 'Syncing Research_Artifacts...' },
      { p: 85, s: 'Establishing Neural_Link...' },
      { p: 100, s: 'SYSTEM_ONLINE' }
    ];

    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 8;
      if (current >= 100) {
        setPercent(100);
        clearInterval(interval);
        setTimeout(onComplete, 1000);
      } else {
        setPercent(Math.floor(current));
        const step = sequence.find(s => current <= s.p);
        if (step) setStatus(step.s);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[1000] bg-[#010206] flex flex-col items-center justify-center p-10 font-mono">
      <div className="w-full max-w-md space-y-12">
        <div className="flex items-center gap-6 justify-center">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-black text-3xl shadow-2xl animate-pulse">NX</div>
          <div className="space-y-1">
             <div className="text-2xl font-black text-white tracking-tighter uppercase">RESEARCH</div>
             <div className="text-[10px] text-indigo-500 uppercase tracking-[0.5em] font-black">Institutional_Sync</div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex justify-between items-end">
            <div className="text-[10px] text-indigo-400 font-black uppercase tracking-widest">{status}</div>
            <div className="text-xl text-white font-black">{percent}%</div>
          </div>
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-600 transition-all duration-300" style={{ width: `${percent}%` }} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
           {['NODE_SF', 'NODE_MUMBAI', 'NODE_BERLIN', 'NODE_LONDON'].map(node => (
             <div key={node} className="flex items-center gap-3 text-[8px] text-slate-600 font-black uppercase tracking-widest">
               <div className="w-1 h-1 rounded-full bg-teal-500/20" />
               {node}: [PENDING]
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export const SectionHeader = ({ badge, title, subtitle, centered = true }: any) => (
  <div className={`space-y-6 md:space-y-8 mb-16 md:mb-32 ${centered ? 'text-center' : 'text-left'}`}>
    <div className={`inline-block px-4 md:px-5 py-1.5 md:py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-600 dark:text-indigo-400 text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] md:tracking-[0.6em] mono`}>
      {badge}
    </div>
    <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[8rem] font-black text-slate-900 dark:text-white leading-[0.95] md:leading-[0.85] tracking-tighter uppercase break-words">
      {title}
    </h2>
    <p className={`text-slate-500 dark:text-slate-400 max-w-2xl text-lg sm:text-xl md:text-2xl leading-relaxed font-medium ${centered ? 'mx-auto' : ''}`}>
      {subtitle}
    </p>
  </div>
);

export const Modal = ({ isOpen, onClose, title, children }: { isOpen: boolean, onClose: () => void, title: string, children: React.ReactNode }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-nx-base/80 dark:bg-black/80 backdrop-blur-xl animate-in fade-in duration-300" onClick={onClose} />
      <div className="glass dark:glass-dark w-full max-w-xl rounded-[3rem] border border-black/10 dark:border-white/10 shadow-5xl relative z-10 animate-in zoom-in duration-300 overflow-hidden">
        <div className="p-8 md:p-12 border-b border-black/5 dark:border-white/5 flex justify-between items-center bg-black/5 dark:bg-white/5">
          <span className="mono font-black text-[12px] uppercase tracking-[0.4em] text-indigo-600 dark:text-indigo-400">{title}</span>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>
        <div className="p-8 md:p-12">
          {children}
        </div>
      </div>
    </div>
  );
};

type ToastType = 'success' | 'error' | 'info';
interface Toast { id: string; message: string; type: ToastType; }
const ToastContext = createContext<{ addToast: (message: string, type: ToastType) => void; }>({ addToast: () => {} });
export const useToast = () => useContext(ToastContext);
export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const addToast = (message: string, type: ToastType) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => { setToasts(prev => prev.filter(t => t.id !== id)); }, 5000);
  };
  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="fixed top-24 right-6 z-[200] space-y-4 max-w-sm w-full">
        {toasts.map(toast => (
          <div key={toast.id} className={`glass dark:glass-dark p-6 rounded-2xl border flex items-start gap-4 shadow-2xl animate-in slide-in-from-right-10 duration-500 ${toast.type === 'success' ? 'border-teal-500/30' : toast.type === 'error' ? 'border-red-500/30' : 'border-indigo-500/30'}`}>
            <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${toast.type === 'success' ? 'bg-teal-500/10 text-teal-600' : toast.type === 'error' ? 'bg-red-500/10 text-red-600' : 'bg-indigo-500/10 text-indigo-600'}`}>
              {toast.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
            </div>
            <div className="flex-1 space-y-1">
              <div className="text-[10px] mono font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">{toast.type}_NOTIFICATION</div>
              <div className="text-sm font-bold text-slate-900 dark:text-white uppercase leading-tight tracking-tight">{toast.message}</div>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const SystemLog = () => {
  const [logs, setLogs] = useState<string[]>([]);
  useEffect(() => {
    const messages = ["AUTH_GATE: ACTIVE", "NODE_BERLIN: SYNCING", "LAB_09: ONLINE", "SYS_STATUS: OPTIMAL"];
    const interval = setInterval(() => {
      setLogs(prev => [...prev.slice(-4), `[${new Date().toLocaleTimeString()}] ${messages[Math.floor(Math.random() * messages.length)]}`]);
    }, 5000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="fixed bottom-6 left-6 z-40 hidden 2xl:block w-80 glass dark:glass-dark p-6 rounded-3xl border border-black/5 dark:border-white/5 font-mono text-[9px] text-indigo-600 dark:text-indigo-400/60 uppercase tracking-widest overflow-hidden">
      <div className="flex items-center justify-between mb-4 text-slate-900 dark:text-white border-b border-black/5 dark:border-white/5 pb-3">
        <div className="flex items-center gap-3"><Server size={12} className="text-teal-600 dark:text-teal-400" /> <span className="font-black">LIVE_FEED</span></div>
        <div className="flex gap-1"><div className="w-1 h-1 rounded-full bg-teal-500 animate-pulse" /><div className="w-1 h-1 rounded-full bg-teal-500 animate-pulse delay-75" /></div>
      </div>
      <div className="space-y-2">{logs.map((log, i) => (<div key={i} className="animate-in fade-in slide-in-from-bottom-1 duration-500 flex items-start gap-2"><span className="text-teal-500/40 shrink-0">></span><span className="leading-tight">{log}</span></div>))}</div>
    </div>
  );
};
