import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Work' },
  { href: '#experience', label: 'Journey' },
];

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', isOpen);
    return () => document.body.classList.remove('menu-open');
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Main navigation">
        <a href="#home" className="brand-mark" onClick={closeMenu} aria-label="Iftekhar Ansari, home">
          <span className="brand-symbol" aria-hidden="true"><span>i</span><span>a</span></span>
          <span className="brand-copy"><strong>IFTEKHAR ANSARI</strong><small>SOFTWARE ENGINEER / INDIA</small></span>
        </a>

        <div className="desktop-nav">
          {navLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </div>

        <div className="nav-actions">
          <a href="#contact" className="nav-contact">Let’s talk <ArrowUpRight size={15} aria-hidden="true" /></a>
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setIsOpen((current) => !current)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div id="mobile-navigation" className={`mobile-nav ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen}>
        {navLinks.map((link, index) => (
          <a key={link.href} href={link.href} tabIndex={isOpen ? 0 : -1} onClick={closeMenu}>
            <span><small>0{index + 1}</small>{link.label}</span><ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ))}
        <a href="#education" tabIndex={isOpen ? 0 : -1} onClick={closeMenu}><span><small>04</small>Education</span><ArrowUpRight size={16} aria-hidden="true" /></a>
        <a href="#contact" tabIndex={isOpen ? 0 : -1} onClick={closeMenu}><span><small>05</small>Contact</span><ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
    </header>
  );
};

export default Navigation;
