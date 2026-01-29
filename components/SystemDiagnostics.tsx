
import React, { useState, useEffect } from 'react';
import { Cpu, Activity, Database, Shield } from 'lucide-react';

export const SystemDiagnostics = () => {
  const [load, setLoad] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setLoad(Math.floor(Math.random() * 40) + 20);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 bg-nx-base dark:bg-[#010206] border-y border-black/5 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-6 glass dark:glass-dark p-8 rounded-[2.5rem] border border-black/5 dark:border-white/5">
          <div className="flex items-center justify-between text-indigo-600 dark:text-indigo-400">
            <Cpu size={20} />
            <span className="mono text-[10px] font-black uppercase tracking-widest">CPU_CORE_LOAD</span>
          </div>
          <div className="h-2 w-full bg-black/5 dark:bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500 transition-all duration-1000" style={{ width: `${load}%` }} />
          </div>
          <div className="flex justify-between mono text-[9px] font-bold text-slate-400 dark:text-slate-500">
            <span>THREAD_01</span>
            <span>{load}%_USAGE</span>
          </div>
        </div>
        
        <div className="space-y-6 glass dark:glass-dark p-8 rounded-[2.5rem] border border-black/5 dark:border-white/5">
          <div className="flex items-center justify-between text-teal-600 dark:text-teal-400">
            <Activity size={20} />
            <span className="mono text-[10px] font-black uppercase tracking-widest">NETWORK_LATENCY</span>
          </div>
          <div className="flex gap-1 h-8 items-end">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="flex-1 bg-teal-500/20 rounded-t-sm" style={{ height: `${Math.random() * 100}%` }} />
            ))}
          </div>
          <div className="flex justify-between mono text-[9px] font-bold text-slate-400 dark:text-slate-500">
            <span>PACKET_LOSS</span>
            <span>0.002%</span>
          </div>
        </div>

        <div className="space-y-6 glass dark:glass-dark p-8 rounded-[2.5rem] border border-black/5 dark:border-white/5">
          <div className="flex items-center justify-between text-indigo-600 dark:text-indigo-400">
            <Database size={20} />
            <span className="mono text-[10px] font-black uppercase tracking-widest">STORAGE_ARRAY</span>
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white mono uppercase tracking-tighter">1.2_PB</div>
          <div className="flex justify-between mono text-[9px] font-bold text-slate-400 dark:text-slate-500">
            <span>AVAILABLE_SECTORS</span>
            <span>94.2%</span>
          </div>
        </div>

        <div className="space-y-6 glass dark:glass-dark p-8 rounded-[2.5rem] border border-black/5 dark:border-white/5">
          <div className="flex items-center justify-between text-teal-600 dark:text-teal-400">
            <Shield size={20} />
            <span className="mono text-[10px] font-black uppercase tracking-widest">SECURITY_STATUS</span>
          </div>
          <div className="px-4 py-2 bg-teal-500/10 border border-teal-500/20 rounded-lg text-teal-600 dark:text-teal-400 mono text-[11px] font-black text-center uppercase tracking-widest">
            ENCRYPTION_ACTIVE
          </div>
          <div className="flex justify-between mono text-[9px] font-bold text-slate-400 dark:text-slate-500">
            <span>PROTO_VER</span>
            <span>X_DH_512</span>
          </div>
        </div>
      </div>
    </section>
  );
};
