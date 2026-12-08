import React from 'react';
import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => (
  <footer id="footer" className="scroll-mt-24 border-t border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))]">
    <div className="section-container py-12 sm:py-14">
      <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="eyebrow">Have a project in mind?</p>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-[-.04em] sm:text-4xl">Let’s build something <span className="text-[rgb(var(--color-accent))]">useful.</span></h2>
          <a href="mailto:iftekhar0six@gmail.com" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[rgb(var(--color-accent))] hover:underline">
            iftekhar0six@gmail.com <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
        <div className="flex items-center gap-2">
          <a href="https://github.com/iftekhar0six" target="_blank" rel="noopener noreferrer" aria-label="Visit GitHub profile" title="GitHub" className="icon-link flex h-10 w-10 items-center justify-center rounded-full border border-[rgb(var(--color-border))] text-[rgb(var(--color-muted))] transition-colors hover:text-[rgb(var(--color-accent))]"><Github size={17} aria-hidden="true" /></a>
          <a href="https://www.linkedin.com/in/iftekharansari" target="_blank" rel="noopener noreferrer" aria-label="Visit LinkedIn profile" title="LinkedIn" className="icon-link flex h-10 w-10 items-center justify-center rounded-full border border-[rgb(var(--color-border))] text-[rgb(var(--color-muted))] transition-colors hover:text-[rgb(var(--color-accent))]"><Linkedin size={17} aria-hidden="true" /></a>
          <a href="mailto:iftekhar0six@gmail.com" aria-label="Send an email" title="Email" className="icon-link flex h-10 w-10 items-center justify-center rounded-full border border-[rgb(var(--color-border))] text-[rgb(var(--color-muted))] transition-colors hover:text-[rgb(var(--color-accent))]"><Mail size={17} aria-hidden="true" /></a>
          <a href="#hero" aria-label="Back to top" title="Back to top" className="ml-2 flex h-10 w-10 items-center justify-center rounded-full bg-[rgb(var(--color-text))] text-[rgb(var(--color-background))] transition-opacity hover:opacity-80"><ArrowUp size={17} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="mt-10 flex flex-col gap-2 border-t border-[rgb(var(--color-border))] pt-5 text-xs text-[rgb(var(--color-muted))] sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Md. Iftekharali J. Ansari. All rights reserved.</p>
        <p>Ahmedabad, Gujarat, India</p>
      </div>
    </div>
  </footer>
);

export default Footer;
