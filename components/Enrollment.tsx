
import React, { useState, useEffect } from 'react';
import { Loader2, Rocket, CheckCircle2, Mail, Phone, MessageSquare } from 'lucide-react';
import { MockAPI, EnrollmentData } from '../backend/api';
import { PROGRAM_CATEGORIES } from '../constants';
import { useToast } from './Shared';

export const EnrollmentForm = ({ preSelectedProgramId }: { preSelectedProgramId?: string }) => {
  const [formData, setFormData] = useState<EnrollmentData>({ 
    name: '', 
    email: '', 
    phone: '', 
    program: preSelectedProgramId || 'programming' 
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const { addToast } = useToast();

  useEffect(() => {
    if (preSelectedProgramId) {
      setFormData(prev => ({ ...prev, program: preSelectedProgramId }));
    }
  }, [preSelectedProgramId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    const result = await MockAPI.submitEnrollment(formData);
    if (result.success) {
      setStatus('success'); 
      setMessage(result.message);
      addToast('IDENTITY_VERIFIED: ACCESS_GRANTED', 'success');
      setFormData({ name: '', email: '', phone: '', program: 'programming' });
    } else {
      setStatus('error'); 
      setMessage(result.message);
      addToast('SIGNAL_ERROR: VERIFICATION_FAILED', 'error');
    }
  };

  return (
    <div className="glass dark:glass-dark p-10 sm:p-20 md:p-28 rounded-[3rem] sm:rounded-[6rem] shadow-2xl dark:shadow-5xl relative overflow-hidden ring-1 ring-black/5 dark:ring-white/10">
      <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-indigo-500/10 rounded-full blur-[80px] md:blur-[160px] pointer-events-none" />
      
      {status === 'success' ? (
        <div className="text-center py-20 md:py-40 space-y-10 md:space-y-16 animate-in zoom-in duration-500">
          <div className="w-24 h-24 md:w-40 md:h-40 bg-teal-500/10 text-teal-600 dark:text-teal-400 rounded-full flex items-center justify-center mx-auto border border-teal-500/20 shadow-2xl md:shadow-5xl shadow-teal-500/20">
            <CheckCircle2 size={48} className="md:w-20 md:h-20" />
          </div>
          <h3 className="text-4xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-none">Access_Granted.</h3>
          <p className="text-slate-500 dark:text-slate-400 text-xl md:text-3xl leading-relaxed max-w-sm mx-auto font-medium">{message}</p>
          <div className="pt-8">
            <p className="mono text-[10px] text-slate-400 uppercase tracking-widest mb-4">Official Verification Frequency</p>
            <a href="mailto:nxresearches@gmail.com" className="text-indigo-600 dark:text-indigo-400 font-black text-2xl underline">nxresearches@gmail.com</a>
          </div>
          <button onClick={() => setStatus('idle')} className="mt-8 text-indigo-600 dark:text-indigo-400 font-black mono uppercase text-[10px] md:text-[12px] tracking-[0.4em] md:tracking-[0.6em] border border-indigo-500/20 px-8 py-3 md:px-10 md:py-4 rounded-full">New_Protocol_Init +</button>
        </div>
      ) : (
        <div className="space-y-16 md:space-y-24">
          <form onSubmit={handleSubmit} className="space-y-10 md:space-y-20 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
              <div className="space-y-4 md:space-y-6">
                <label className="text-[10px] md:text-[11px] mono font-black text-slate-400 dark:text-slate-700 uppercase tracking-[0.4em] md:tracking-[0.6em] ml-2 md:ml-4">Agent_Identity</label>
                <input required type="text" placeholder="Legal Name" className="w-full px-8 md:px-12 py-5 md:py-8 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 focus:border-indigo-500/50 rounded-2xl md:rounded-[2.5rem] outline-none text-lg md:text-xl text-slate-900 dark:text-white uppercase tracking-tighter placeholder:text-slate-400 dark:placeholder:text-slate-600" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="space-y-4 md:space-y-6">
                <label className="text-[10px] md:text-[11px] mono font-black text-slate-400 dark:text-slate-700 uppercase tracking-[0.4em] md:tracking-[0.6em] ml-2 md:ml-4">Frequency</label>
                <input required type="email" placeholder="email@nxresearch.org" className="w-full px-8 md:px-12 py-5 md:py-8 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 focus:border-indigo-500/50 rounded-2xl md:rounded-[2.5rem] outline-none text-lg md:text-xl text-slate-900 dark:text-white uppercase tracking-tighter placeholder:text-slate-400 dark:placeholder:text-slate-600" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
              <div className="space-y-4 md:space-y-6">
                <label className="text-[10px] md:text-[11px] mono font-black text-slate-400 dark:text-slate-700 uppercase tracking-[0.4em] md:tracking-[0.6em] ml-2 md:ml-4">Direct_Link</label>
                <input required type="tel" placeholder="+XX 000 000 000" className="w-full px-8 md:px-12 py-5 md:py-8 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 focus:border-indigo-500/50 rounded-2xl md:rounded-[2.5rem] outline-none text-lg md:text-xl text-slate-900 dark:text-white uppercase tracking-tighter placeholder:text-slate-400 dark:placeholder:text-slate-600" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
              </div>
              <div className="space-y-4 md:space-y-6">
                <label className="text-[10px] md:text-[11px] mono font-black text-slate-400 dark:text-slate-700 uppercase tracking-[0.4em] md:tracking-[0.6em] ml-2 md:ml-4">Node_Stream</label>
                <select className="w-full px-8 md:px-12 py-5 md:py-8 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 focus:border-indigo-500/50 rounded-2xl md:rounded-[2.5rem] outline-none text-lg md:text-xl text-slate-900 dark:text-white appearance-none uppercase tracking-tighter" value={formData.program} onChange={e => setFormData({...formData, program: e.target.value})}>
                  {PROGRAM_CATEGORIES.map(cat => <option key={cat.id} value={cat.id} className="bg-white dark:bg-[#020617] text-slate-900 dark:text-white">{cat.title}</option>)}
                </select>
              </div>
            </div>
            <button disabled={status === 'loading'} className="w-full py-6 md:py-10 bg-indigo-600 text-white rounded-2xl md:rounded-[3rem] font-black text-xs md:text-sm uppercase tracking-[0.4em] md:tracking-[0.7em] shadow-2xl dark:shadow-5xl shadow-indigo-600/40 hover:bg-indigo-500 transition-all flex items-center justify-center gap-6 md:gap-10 group disabled:opacity-50">
              {status === 'loading' ? <Loader2 className="animate-spin" size={24} /> : <><span className="text-base md:text-lg">Initiate_Sync</span> <Rocket size={24} className="md:w-8 md:h-8 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" /></>}
            </button>
          </form>

          <div className="relative pt-10 border-t border-black/5 dark:border-white/5">
            <div className="flex flex-col md:flex-row gap-8 md:gap-16">
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3 text-indigo-600 dark:text-indigo-400">
                  <Mail size={20} />
                  <span className="mono text-[11px] font-black uppercase tracking-widest">Official_Mail</span>
                </div>
                <a href="mailto:nxresearches@gmail.com" className="block text-slate-900 dark:text-white font-black text-2xl hover:text-indigo-500 transition-colors uppercase tracking-tighter">nxresearches@gmail.com</a>
              </div>
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3 text-teal-600 dark:text-teal-400">
                  <MessageSquare size={20} />
                  <span className="mono text-[11px] font-black uppercase tracking-widest">WhatsApp_Node</span>
                </div>
                <span className="block text-slate-900 dark:text-white font-black text-2xl uppercase tracking-tighter">Institutional Support</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
