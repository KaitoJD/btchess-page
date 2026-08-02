import React from 'react';
import {
  HeroSection,
  BandSection,
  FeaturesSection,
  HowItWorksSection,
  QuoteSection,
  NotesSection,
  Footer,
} from './components';

function App() {
  return (
    <div className="page-shell">
      <div className="page-noise" aria-hidden="true" />
      <div className="page-glow page-glow-a" aria-hidden="true" />
      <div className="page-glow page-glow-b" aria-hidden="true" />

      <main id="top">
        <HeroSection />
        <BandSection />
        <FeaturesSection />
        <HowItWorksSection />
        <QuoteSection />
        <NotesSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
