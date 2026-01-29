
import React, { useState, useEffect } from 'react';
import { HashRouter as Router } from 'react-router-dom';

// --- Modular Imports ---
import { SystemLog, SectionHeader, ToastProvider, Preloader } from './components/Shared';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { Vision } from './components/Vision';
import { Mission } from './components/Mission';
import { SystemDiagnostics } from './components/SystemDiagnostics';
import { ValuesSection } from './components/ValuesSection';
import { StrategicJourney } from './components/StrategicJourney';
import { ProgramMatrix } from './components/ProgramMatrix';
import { Differentiators } from './components/Differentiators';
import { MentorshipTiers } from './components/MentorshipTiers';
import { ProjectMasteryPlans } from './components/ProjectMasteryPlans';
import { Workshops } from './components/Workshops';
import { DeliveryProtocol } from './components/DeliveryProtocol';
import { PricingPhilosophy } from './components/PricingPhilosophy';
import { GrowthPhilosophy } from './components/GrowthPhilosophy';
import { InstitutionalImpact } from './components/InstitutionalImpact';
import { ResearchIntel } from './components/ResearchIntel';
import { ResearchCycle } from './components/ResearchCycle';
import { Audience } from './components/Audience';
import { LabsSection } from './components/LabsSection';
import { ArtifactsSection } from './components/ArtifactsSection';
import { NetworkTopology } from './components/NetworkTopology';
import { Testimonials } from './components/Testimonials';
import { TeamSection } from './components/TeamSection';
import { FAQAccordion } from './components/FAQAccordion';
import { EnrollmentForm } from './components/Enrollment';
import { CallToAction } from './components/CallToAction';
import { Footer } from './components/Footer';
import { AIAssistant } from './components/AIAssistant';
import { Dashboard } from './components/Dashboard';
import { MockAPI, User } from './backend/api';

const App = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [selectedProgramId, setSelectedProgramId] = useState('programming');
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  const handleSelectTrack = (programId: string) => {
    setSelectedProgramId(programId);
    document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    setView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setView('landing');
  };

  if (isLoading) {
    return <Preloader onComplete={() => setIsLoading(false)} />;
  }

  return (
    <Router>
      <ToastProvider>
        <div className="min-h-screen relative bg-nx-base dark:bg-[#010206] transition-colors duration-500 selection:bg-indigo-500/30 dark:selection:text-white">
          <Navbar 
            theme={theme} 
            onToggleTheme={toggleTheme} 
            user={user} 
            onLoginSuccess={handleLoginSuccess}
            onLogout={handleLogout}
            onDashboardToggle={() => setView(v => v === 'landing' ? 'dashboard' : 'landing')}
          />
          <SystemLog />
          <AIAssistant />
          
          {view === 'dashboard' && user ? (
            <Dashboard user={user} onLogout={handleLogout} />
          ) : (
            <>
              <Hero />
              <Stats />
              <Vision />
              <div id="mission"><Mission /></div>
              <Audience />
              <div id="programs"><ProgramMatrix onSelectTrack={handleSelectTrack} /></div>
              <ResearchIntel />
              <Differentiators />
              <Workshops />
              <ProjectMasteryPlans />
              <ResearchCycle />
              <DeliveryProtocol />
              <InstitutionalImpact />
              <MentorshipTiers />
              <PricingPhilosophy />
              <div id="about"><ValuesSection /></div>
              <div id="journey"><StrategicJourney /></div>
              <GrowthPhilosophy />
              <div id="research"><LabsSection /></div>
              <SystemDiagnostics />
              <div id="artifacts"><ArtifactsSection /></div>
              <div id="network-map"><NetworkTopology /></div>
              <Testimonials />
              <TeamSection />
              <section id="enroll" className="py-24 md:py-64 bg-slate-500/[0.03] dark:bg-white/[0.01]">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-48">
                  <div className="space-y-16 md:space-y-32">
                    <SectionHeader badge="Access" title="Initialize Entry." subtitle="Verification process is intensive. Secure focus before applying." centered={false} />
                    <FAQAccordion />
                  </div>
                  <EnrollmentForm preSelectedProgramId={selectedProgramId} />
                </div>
              </section>
              <CallToAction />
            </>
          )}

          <Footer />
        </div>
      </ToastProvider>
    </Router>
  );
};

export default App;
