import React from 'react';
import GrainOverlay from './components/GrainOverlay';
import Nav from './components/Nav';
import Hero from './components/Hero';
import SobreSection from './components/SobreSection';
import TrabalhoSection from './components/TrabalhoSection';
import GaleriaSection from './components/GaleriaSection';
import QuemSomosSection from './components/QuemSomosSection';
import ContatoSection from './components/ContatoSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <GrainOverlay />
      <Nav />

      <main>
        <Hero />
        <SobreSection />
        <TrabalhoSection />
        <GaleriaSection />
        <QuemSomosSection />
        <ContatoSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
