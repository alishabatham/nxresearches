
import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../constants';

export const FAQAccordion = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <div className="space-y-8">
      {FAQ_ITEMS.map((item, i) => (
        <div key={i} className={`glass dark:glass-dark rounded-[3rem] border transition-all duration-300 ${openIndex === i ? 'border-indigo-500/40 bg-indigo-500/[0.03] dark:bg-white/[0.04]' : 'border-black/5 dark:border-white/5 hover:border-black/10 dark:hover:border-white/10'}`}>
          <button onClick={() => setOpenIndex(openIndex === i ? null : i)} className="w-full px-8 sm:px-14 py-8 sm:py-12 flex justify-between items-center text-left">
            <span className="text-lg sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white uppercase">{item.q}</span>
            <div className={`p-2 sm:p-3 rounded-full border transition-all shrink-0 ${openIndex === i ? 'bg-indigo-600 border-indigo-500 rotate-45' : 'bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10'}`}><Plus size={24} className="text-indigo-600 dark:text-white group-hover:text-white" /></div>
          </button>
          {openIndex === i && <div className="px-8 sm:px-14 pb-10 sm:pb-14 text-slate-500 dark:text-slate-400 text-lg sm:text-2xl leading-relaxed animate-in slide-in-from-top-4 duration-300 font-medium tracking-tight">{item.a}</div>}
        </div>
      ))}
    </div>
  );
};
