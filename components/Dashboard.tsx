
import React from 'react';
import { Layout, Search, Bell, Settings, Award, Clock, FileText, Zap, ChevronRight, Activity, Terminal } from 'lucide-react';
import { CornerBrackets } from './Shared';

export const Dashboard = ({ user, onLogout }: { user: any, onLogout: () => void }) => {
  const stats = [
    { label: 'Research_Hours', value: '42.5h', icon: Clock, color: 'text-indigo-500' },
    { label: 'Artifacts_Built', value: '03', icon: FileText, color: 'text-teal-500' },
    { label: 'Network_Rank', value: 'Node_Lead', icon: Award, color: 'text-amber-500' },
    { label: 'Sync_Rate', value: '98.2%', icon: Zap, color: 'text-indigo-400' }
  ];

  const activeNodes = [
    { title: 'AI_Engineering_Systems', progress: 75, status: 'Active' },
    { title: 'Advanced_C++_Mastery', progress: 40, status: 'Pending_Sync' },
    { title: 'Research_Methodology_V2', progress: 95, status: 'Finalizing' }
  ];

  return (
    <div className="min-h-screen bg-nx-base dark:bg-[#010206] pt-32 pb-20 px-6 animate-in fade-in duration-700">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 border-b border-black/5 dark:border-white/5 pb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <img src={user.picture} className="w-16 h-16 rounded-2xl border-2 border-indigo-500/20 shadow-xl" alt="profile" />
              <div>
                <h1 className="text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Researcher_{user.name.split(' ')[0]}</h1>
                <div className="mono text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-[0.4em]">Auth_Level: Institutional_Lead</div>
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-3 glass dark:glass-dark rounded-xl mono text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-red-500 transition-colors" onClick={onLogout}>Terminate_Session</button>
            <button className="px-8 py-3 bg-indigo-600 text-white rounded-xl mono text-[10px] font-black uppercase tracking-widest shadow-xl shadow-indigo-600/20">System_Settings</button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="glass dark:glass-dark p-8 rounded-[2rem] border border-black/5 dark:border-white/5 relative overflow-hidden group">
              <CornerBrackets />
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <div className="text-[10px] mono font-bold text-slate-400 uppercase tracking-widest">{stat.label}</div>
                  <div className="text-3xl font-black text-slate-900 dark:text-white mono">{stat.value}</div>
                </div>
                <div className={`${stat.color} p-3 bg-black/5 dark:bg-white/5 rounded-xl group-hover:scale-110 transition-transform`}>
                  <stat.icon size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Active Learning Nodes */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-3">
                <Activity size={18} className="text-teal-500" /> ACTIVE_RESEARCH_NODES
              </h3>
              <button className="text-[10px] mono font-bold text-indigo-500 uppercase tracking-widest hover:underline">View_All_Matrix</button>
            </div>
            
            <div className="space-y-4">
              {activeNodes.map((node, i) => (
                <div key={i} className="glass dark:glass-dark p-8 rounded-[2rem] border border-black/5 dark:border-white/5 hover:border-indigo-500/20 transition-all flex flex-col md:flex-row justify-between items-center gap-8 group">
                  <div className="flex-1 space-y-4 w-full">
                    <div className="flex justify-between items-end">
                      <div className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-tight">{node.title}</div>
                      <div className="mono text-[10px] font-bold text-slate-400">{node.progress}%</div>
                    </div>
                    <div className="h-1.5 w-full bg-black/5 dark:bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-600 transition-all duration-1000" style={{ width: `${node.progress}%` }} />
                    </div>
                  </div>
                  <div className="flex items-center gap-6 shrink-0">
                    <div className={`px-4 py-1.5 rounded-full text-[9px] mono font-black uppercase tracking-widest ${node.status === 'Active' ? 'bg-teal-500/10 text-teal-500' : 'bg-amber-500/10 text-amber-500'}`}>
                      {node.status}
                    </div>
                    <button className="p-3 bg-black/5 dark:bg-white/5 rounded-xl text-slate-400 group-hover:text-indigo-500 group-hover:bg-indigo-500/10 transition-all">
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* System Terminal Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-3">
                <Terminal size={18} className="text-indigo-500" /> SYSTEM_LOGS
              </h3>
            </div>
            <div className="glass-dark p-8 rounded-[2rem] border border-white/5 bg-black h-[400px] font-mono text-[10px] text-indigo-400/60 overflow-y-auto space-y-2 relative">
               <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none text-indigo-500"><Terminal size={100} /></div>
               <div>[SYNC_START] Initializing node connection...</div>
               <div>[AUTH] Researcher identity verified.</div>
               <div className="text-teal-400">[SUCCESS] Lab_09 connection established.</div>
               <div>[INFO] Fetched 42.5h of research telemetry.</div>
               <div className="animate-pulse text-indigo-300">_ Waiting for incoming data packets...</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
