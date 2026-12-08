import React, { useEffect, useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
    try {
      localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    } catch {
      // Theme switching remains available when browser storage is disabled.
    }
  }, [isDarkMode]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[rgb(var(--color-background))] text-[rgb(var(--color-text))] transition-colors duration-300">
      <Navigation
        isDarkMode={isDarkMode}
        toggleTheme={() => setIsDarkMode((current) => !current)}
      />
      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Projects />
      </main>
      <Footer />
    </div>
  );
};

export default App;
