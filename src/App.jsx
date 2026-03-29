import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Hero from './sections/Hero/Hero';
import Features from './sections/Features/Features';
import HowItWorks from './sections/HowItWorks/HowItWorks';
import Pricing from './sections/Pricing/Pricing';
import Team from './sections/Team/Team';
import ExtensionCTA from './sections/CTA/ExtensionCTA';
import BackToTop from './components/BackToTop/BackToTop';

// Default layout cleanup
import './App.css'; 

function App() {
  // Check for saved theme or default to light
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('finch-theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('finch-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="app-wrapper">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Pricing />
        <Team />
        <ExtensionCTA />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
