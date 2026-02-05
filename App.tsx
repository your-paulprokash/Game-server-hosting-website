import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { GamesGrid } from './components/GamesGrid';
import { Features } from './components/Features';
import { Pricing } from './components/Pricing';
import { Locations } from './components/Locations';
import { Support } from './components/Support';
import { Footer } from './components/Footer';
import { PrivacyPolicy, TermsOfService, RefundPolicy, SLA } from './components/Legal';

const App: React.FC = () => {
  const [activeGame, setActiveGame] = useState('minecraft');
  const [currentView, setCurrentView] = useState('landing'); // 'landing', 'privacy', 'terms', 'refund', 'sla'

  return (
    <div className="min-h-screen bg-slate-950 font-sans selection:bg-zyro-500/30 selection:text-white">
      <Navbar 
        onNavigate={setCurrentView} 
        currentView={currentView}
      />
      
      <main>
        {currentView === 'landing' && (
          <>
            <Hero />
            <GamesGrid onGameSelect={setActiveGame} />
            <Features />
            <Locations />
            <Pricing activeGame={activeGame} setActiveGame={setActiveGame} />
            <Support />
          </>
        )}

        {/* Legal Pages */}
        {currentView === 'privacy' && <PrivacyPolicy />}
        {currentView === 'terms' && <TermsOfService />}
        {currentView === 'refund' && <RefundPolicy />}
        {currentView === 'sla' && <SLA />}
      </main>

      <Footer onGameSelect={setActiveGame} onNavigate={setCurrentView} />
    </div>
  );
};

export default App;