import React from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="scroll-mt-24 pt-28 sm:pt-32">
      <div className="section-container grid min-h-[670px] items-center gap-12 pb-20 pt-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-20 lg:pb-24">
        <div className="order-2 min-w-0 lg:order-1">
          <div className="mb-7 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[.2em] text-[rgb(var(--color-accent))]">
            <span className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--color-accent))]" />
            Software Development &amp; Management
          </div>

          <p className="mb-3 text-sm text-[rgb(var(--color-muted))]">Hello, I’m</p>
          <h1 className="max-w-3xl text-[clamp(2.8rem,6vw,5.4rem)] font-semibold leading-[1.02] tracking-[-.065em]">
            Md. Iftekharali
            <span className="mt-1 block">J. Ansari<span className="text-[rgb(var(--color-accent))]">.</span></span>
          </h1>
          <h2 className="mt-6 text-lg font-medium tracking-tight text-[rgb(var(--color-muted))] sm:text-xl">
            Full Stack Web Developer
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-7 text-[rgb(var(--color-muted))] sm:text-base sm:leading-8">
            Building modern, responsive web experiences with thoughtful design, reliable engineering, and a focus on turning ideas into practical digital solutions.
          </p>

          <div className="mt-8 flex flex-col gap-3 text-sm text-[rgb(var(--color-muted))] sm:flex-row sm:flex-wrap sm:gap-x-6">
            <span className="inline-flex items-center gap-2"><MapPin size={15} className="text-[rgb(var(--color-accent))]" aria-hidden="true" />Ahmedabad, Gujarat, India</span>
            <a href="tel:+919408896800" className="inline-flex items-center gap-2 transition-colors hover:text-[rgb(var(--color-accent))]"><Phone size={15} className="text-[rgb(var(--color-accent))]" aria-hidden="true" />+91 94088 96800</a>
            <a href="mailto:iftekhar0six@gmail.com" className="inline-flex items-center gap-2 transition-colors hover:text-[rgb(var(--color-accent))]"><Mail size={15} className="text-[rgb(var(--color-accent))]" aria-hidden="true" />iftekhar0six@gmail.com</a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="/Iftekhar_Ansari_WebDeveloper_Resume.pdf" download className="button-primary inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all">
              <Download size={16} aria-hidden="true" /> Download Resume
            </a>
            <a href="https://github.com/iftekhar0six" target="_blank" rel="noopener noreferrer" className="button-secondary inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all">
              <Github size={16} aria-hidden="true" /> GitHub <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href="https://www.linkedin.com/in/iftekharansari" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="icon-link flex h-11 w-11 items-center justify-center rounded-full border border-[rgb(var(--color-border))] text-[rgb(var(--color-muted))] transition-colors hover:text-[rgb(var(--color-accent))]">
              <Linkedin size={16} aria-hidden="true" />
            </a>
          </div>

          <a href="#about" className="mt-12 inline-flex items-center gap-2 text-xs font-medium text-[rgb(var(--color-muted))] transition-colors hover:text-[rgb(var(--color-accent))]">
            Explore portfolio <ArrowDown size={14} aria-hidden="true" />
          </a>
        </div>

        <div className="order-1 mx-auto w-full max-w-[390px] lg:order-2 lg:ml-auto lg:mr-3">
          <div className="portrait-frame relative overflow-hidden rounded-[2rem] border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] p-3">
            <img
              src="/Banner_Model_1.png"
              alt="Portrait of Md. Iftekharali J. Ansari"
              width={400}
              height={400}
              fetchPriority="high"
              className="aspect-[4/4.6] w-full rounded-[1.4rem] object-cover object-center"
            />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-2xl border border-white/20 bg-[#111713]/80 px-4 py-3 text-white backdrop-blur-md">
              <div>
                <p className="text-xs font-semibold">Full Stack Developer</p>
                <p className="mt-1 text-[10px] text-white/65">Node.js · React · Databases</p>
              </div>
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-label="Active" />
            </div>
          </div>
          <p className="mt-4 text-right text-[10px] uppercase tracking-[.18em] text-[rgb(var(--color-muted))]">Based in Ahmedabad, India</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
