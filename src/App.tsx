import React, { useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import CursorFollower from './components/CursorFollower';
import Footer from './components/Footer';

const App: React.FC = () => {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) return;

    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!targets.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });

    targets.forEach((target) => observer.observe(target));
    document.documentElement.classList.add('has-scroll-reveal');

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('has-scroll-reveal');
    };
  }, []);

  useEffect(() => {
    const bar = document.querySelector<HTMLElement>('.reading-progress span');
    if (!bar) return;
    let frame = 0;
    const update = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
        bar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <>
      <div className="site-shell">
      <div className="reading-progress" aria-hidden="true"><span /></div>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navigation />
      <main id="main-content">
        <Hero />
        <div className="marquee-band" aria-label="Full-stack development, systems, APIs, interfaces">
          <div className="marquee-track">
            {Array.from({ length: 4 }, (_, index) => (
              <span className="marquee-group" key={index} aria-hidden={index > 0}>
                <b>FULL-STACK DEVELOPMENT</b><i>✳</i><b>BACKEND SYSTEMS</b><i>✳</i><b>PRODUCT THINKING</b><i>✳</i><b>RESPONSIVE INTERFACES</b><i>✳</i>
              </span>
            ))}
          </div>
        </div>
        <About />
        <Projects />
        <Experience />
        <Footer />
      </main>
      </div>
      <CursorFollower />
    </>
  );
};

export default App;
