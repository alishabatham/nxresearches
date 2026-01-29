
import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, ShieldAlert, Fingerprint, Loader2, LayoutDashboard, Globe } from 'lucide-react';
import { useToast, Modal } from './Shared';
import { MockAPI, User } from '../backend/api';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  user: User | null;
  onLoginSuccess: (user: User) => void;
  onLogout: () => void;
  onDashboardToggle: () => void;
}

export const Navbar = ({ theme, onToggleTheme, user, onLoginSuccess, onLogout, onDashboardToggle }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  const handleGoogleLogin = async () => {
    setIsLoggingIn(true);
    const result = await MockAPI.googleLogin();
    setIsLoggingIn(false);
    if (result.success && result.user) {
      onLoginSuccess(result.user);
      addToast(`G-AUTH_SUCCESS: WELCOME ${result.user.name.toUpperCase()}`, 'success');
      setTimeout(() => setIsAuthModalOpen(false), 1200);
    } else {
      addToast('G-AUTH_FAILED: CONNECTION_TIMEOUT', 'error');
    }
  };

  const navItems = [
    { name: 'Mission', id: 'mission' },
    { name: 'About', id: 'about' },
    { name: 'Programs', id: 'programs' },
    { name: 'Research', id: 'research' },
    { name: 'Artifacts', id: 'artifacts' }
  ];

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled || isOpen ? 'glass dark:glass-dark py-4 md:py-6 border-b border-black/5 dark:border-white/5' : 'bg-transparent py-8 md:py-14'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-3 md:space-x-4 group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="w-10 h-10 md:w-12 md:h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl md:text-2xl shadow-xl">NX</div>
            <span className="text-2xl md:text-3xl font-black tracking-tighter text-slate-900 dark:text-white uppercase">RESEARCH</span>
          </div>
          
          <div className="hidden lg:flex space-x-10 text-[10px] mono font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.5em]">
            {navItems.map(item => (
              <button key={item.id} onClick={() => document.getElementById(item.id)?.scrollIntoView({behavior:'smooth'})} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors relative group">
                {item.name}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <button onClick={onToggleTheme} className="w-12 h-12 rounded-full glass dark:glass-dark flex items-center justify-center text-slate-700 dark:text-indigo-400 hover:scale-110 transition-all border border-black/10 dark:border-white/10">
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            
            <button 
              onClick={() => user ? onDashboardToggle() : setIsAuthModalOpen(true)} 
              className="bg-slate-900 dark:bg-white/5 border border-white/10 text-white px-8 py-3 rounded-full font-black text-[9px] uppercase tracking-widest hover:bg-slate-800 dark:hover:bg-indigo-500 transition-all flex items-center gap-2 group shadow-xl hover:shadow-indigo-500/20 overflow-hidden"
            >
              {user ? (
                <div className="flex items-center gap-3">
                  <LayoutDashboard size={14} className="text-teal-400" />
                  <span>DASHBOARD</span>
                </div>
              ) : (
                <>
                  <ShieldAlert size={14} className="group-hover:rotate-12 transition-transform" />
                  MEMBER_PORTAL
                </>
              )}
            </button>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-slate-900 dark:text-white p-2 relative z-[60]">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`lg:hidden fixed inset-0 z-50 glass dark:glass-dark flex flex-col items-center justify-center space-y-8 p-10 transition-all duration-500 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
          {navItems.map((item, i) => (
            <button 
              key={item.id} 
              onClick={() => { setIsOpen(false); document.getElementById(item.id)?.scrollIntoView({behavior:'smooth'}); }} 
              className={`block text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tighter hover:text-indigo-600 transition-all transform ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {item.name}
            </button>
          ))}
          <div className={`pt-10 flex flex-col items-center gap-8 transform transition-all ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ transitionDelay: `${navItems.length * 100}ms` }}>
             <button onClick={() => { setIsOpen(false); user ? onDashboardToggle() : setIsAuthModalOpen(true); }} className="bg-indigo-600 text-white px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl flex items-center gap-3">
               {user ? <LayoutDashboard size={18} /> : <ShieldAlert size={18} />}
               {user ? 'DASHBOARD' : 'MEMBER_PORTAL'}
             </button>
          </div>
        </div>
      </nav>

      <Modal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} title="MEMBER_VERIFICATION_GATE">
        <div className="text-center space-y-10">
          <div className={`w-32 h-32 md:w-48 md:h-48 rounded-full border-4 mx-auto flex items-center justify-center transition-all duration-700 ${isLoggingIn ? 'border-teal-500 animate-pulse scale-110 shadow-[0_0_50px_rgba(45,212,191,0.3)]' : 'border-indigo-500/20'}`}>
            {user ? (
               <img src={user.picture} className="w-full h-full rounded-full" alt="profile" />
            ) : (
               <Fingerprint size={64} className={isLoggingIn ? 'text-teal-500' : 'text-slate-300 dark:text-slate-700'} />
            )}
          </div>
          <div className="space-y-4">
            <h3 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">
              {user ? `Welcome, ${user.name}` : 'Researcher Authentication'}
            </h3>
            <p className="text-slate-500 dark:text-slate-400 mono text-[11px] uppercase leading-relaxed max-w-sm mx-auto">
              Secure institutional login for contributors, students, and project leads.
            </p>
          </div>
          
          <div className="flex flex-col gap-4">
            {!user ? (
              <button 
                disabled={isLoggingIn}
                onClick={handleGoogleLogin}
                className="w-full py-6 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl hover:bg-slate-100 flex items-center justify-center gap-4 transition-all disabled:opacity-50 border border-slate-200"
              >
                {isLoggingIn ? <Loader2 className="animate-spin" /> : (
                  <>
                    <img src="https://www.gstatic.com/images/branding/product/1x/googleg_48dp.png" className="w-5 h-5" alt="google" />
                    Login with Google
                  </>
                )}
              </button>
            ) : (
               <button onClick={onLogout} className="py-4 text-red-500 hover:text-red-600 mono text-[10px] uppercase tracking-widest font-black transition-colors">
                  Terminate_Session
               </button>
            )}
            <button onClick={() => setIsAuthModalOpen(false)} className="py-4 text-slate-400 hover:text-slate-900 dark:hover:text-white mono text-[9px] uppercase tracking-[0.4em] transition-colors font-black">
              Return_to_Main
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};
