"use client";

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Data
import contentData from './data/content.json';

// Components
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Fleet } from './components/Fleet';
import { Rates } from './components/Rates';
import { Airport } from './components/Airport';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [currentPage, setCurrentPage] = useState('HOME');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleNavClick = (page: string) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeTheme = contentData.designSystem.themes[theme];

  const renderPage = () => {
    switch (currentPage) {
      case 'FLEET': return <Fleet data={contentData.fleet} />;
      case 'RATES': return <Rates data={contentData.rates} />;
      case 'AIRPORT': return <Airport data={contentData.airport.rates} />;
      case 'CONTACT': return <Contact data={contentData.contact} />;
      default: return (
        <Hero
          content={contentData.designSystem.content}
          fleetData={contentData.fleet}
          onNavigate={handleNavClick}
        />
      );
    }
  };

  return (
    <div
      style={activeTheme as React.CSSProperties}
      className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] font-sans overflow-x-hidden selection:bg-[var(--accent-color)] selection:text-[var(--accent-contrast)] transition-colors duration-500"
    >
      <div
        className="fixed inset-0 pointer-events-none z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"
        style={{ mixBlendMode: activeTheme["--noise-blend"] as any, opacity: activeTheme["--noise-opacity"] }}
      ></div>

      <Navbar
        brandName={contentData.designSystem.content.brandName}
        navItems={['HOME', 'FLEET', 'RATES', 'AIRPORT', 'CONTACT']}
        currentPage={currentPage}
        onNavigate={handleNavClick}
        theme={theme}
        onToggleTheme={toggleTheme}
        isMobileMenuOpen={isMobileMenuOpen}
        onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      />

      <AnimatePresence mode="wait">
        <motion.main
          key={currentPage}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {renderPage()}
        </motion.main>
      </AnimatePresence>

      <Footer content={contentData.designSystem.content} />

      <style>{`.scrollbar-hide::-webkit-scrollbar { display: none; }`}</style>
      <style>{`.scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }`}</style>
    </div>
  );
}