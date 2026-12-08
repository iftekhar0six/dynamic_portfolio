import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

interface NavigationProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
];

const Navigation: React.FC<NavigationProps> = ({ isDarkMode, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-[rgb(var(--color-border))] bg-[rgb(var(--color-background)/.88)] backdrop-blur-xl">
      <nav aria-label="Main navigation" className="section-container flex min-h-[72px] items-center justify-between gap-4">
        <a href="#hero" onClick={closeMenu} className="group flex min-w-0 items-center gap-3 rounded-md" aria-label="Iftekhar Ansari, home">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[rgb(var(--color-text))] text-xs font-semibold tracking-tight text-[rgb(var(--color-background))]">IA</span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold tracking-tight">Iftekhar Ansari</span>
            <span className="hidden text-[10px] uppercase tracking-[.18em] text-[rgb(var(--color-muted))] sm:block">Software Engineer</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-link text-[13px] font-medium text-[rgb(var(--color-muted))] transition-colors hover:text-[rgb(var(--color-accent))]">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a href="#footer" className="hidden items-center gap-1.5 rounded-full border border-[rgb(var(--color-border))] px-4 py-2 text-xs font-semibold transition-colors hover:border-[rgb(var(--color-accent))] hover:text-[rgb(var(--color-accent))] sm:inline-flex">
            Contact <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <ThemeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
          <button
            type="button"
            onClick={() => setIsOpen((current) => !current)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgb(var(--color-border))] text-[rgb(var(--color-text))] md:hidden"
          >
            {isOpen ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div id="mobile-navigation" aria-hidden={!isOpen} className={`grid transition-[grid-template-rows,opacity] duration-200 md:hidden ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'pointer-events-none grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <div className="border-t border-[rgb(var(--color-border))] px-5 pb-4 pt-2">
            <div className="section-container flex flex-col">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} tabIndex={isOpen ? 0 : -1} onClick={closeMenu} className="border-b border-[rgb(var(--color-border))] py-3 text-sm text-[rgb(var(--color-muted))]">
                  {link.label}
                </a>
              ))}
              <a href="#footer" tabIndex={isOpen ? 0 : -1} onClick={closeMenu} className="mt-3 inline-flex items-center gap-2 py-2 text-sm font-semibold text-[rgb(var(--color-accent))]">
                Get in touch <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
