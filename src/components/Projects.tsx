import React, { useEffect, useRef } from 'react';
import { Badge, Button } from '@fluentui/react-components';
import {
  ArrowUpRight,
  Calculator,
  Code2,
  ExternalLink,
  MessageCircle,
  MessagesSquare,
  Newspaper,
  ShoppingBag,
  Layers3,
} from 'lucide-react';

const githubProfile = 'https://github.com/iftekhar0six';

const deployedProjects = [
  {
    title: 'Wardrobe Chroma',
    subtitle: 'Men’s colour index',
    description: 'A web-based men’s colour index designed as a focused reference for wardrobe and clothing colours.',
    category: 'Personal project',
    url: 'https://wardrobe-chroma.vercel.app/',
    visual: 'wardrobe',
    number: '01',
    feature: 'Featured build',
  },
  {
    title: 'Digital Vault',
    subtitle: 'Personal document storage',
    description: 'A web app for storing and organizing important bank documents, government documents and other personal files.',
    category: 'Personal project',
    url: 'https://digital-vault-v1.vercel.app/',
    visual: 'vault',
    number: '02',
  },
  {
    title: 'E-Note',
    subtitle: 'Study notes workspace',
    description: 'A digital note-taking application designed to support studying, organizing notes and personal learning.',
    category: 'Study tool',
    url: 'https://enote-v1.vercel.app/',
    visual: 'enote',
    number: '03',
  },
  {
    title: 'Healthcare Hospital',
    subtitle: 'Hospital website template',
    description: 'A sample hospital website template presenting a healthcare organization and its services.',
    category: 'Website template',
    url: 'https://healthcarehospitala1.vercel.app/',
    visual: 'health',
    number: '04',
  },
  {
    title: 'Food Service',
    subtitle: 'Tiffin service template',
    description: 'A sample website for a tiffin service, designed to present meal offerings and service information.',
    category: 'Website template',
    url: 'https://food-service-a1.vercel.app/',
    visual: 'food',
    number: '05',
  },
];

const earlierProjects = [
  {
    title: 'Vehicle Management System',
    description: 'Microservices-based internal management system for a motorcycle company, with modules for finance, sales, audit and vendor management.',
    tech: ['Node.js', 'Prisma', 'PostgreSQL', 'React'],
    category: 'Internal platform',
    icon: Layers3,
  },
  {
    title: 'Agricultural Products E-commerce',
    description: 'End-to-end e-commerce platform with an admin panel and product management, optimized for inventory and performance.',
    tech: ['Node.js', 'PostgreSQL', 'Prisma', 'React'],
    category: 'E-commerce',
    icon: ShoppingBag,
  },
  {
    title: 'Web Forum (KITE)',
    description: 'University project enabling discussions and community interaction, featuring user authentication, replies and moderation tools.',
    tech: ['Node.js', 'Express', 'MongoDB', 'React'],
    category: 'Academic project',
    icon: MessagesSquare,
  },
  {
    title: 'ChatHub',
    description: 'Realtime chat web application with private messaging and online presence indicators using Socket.io.',
    tech: ['Node.js', 'Express', 'Socket.io', 'React'],
    category: 'Web app',
    icon: MessageCircle,
  },
  {
    title: 'News Web Application',
    description: 'Dynamic news application fetching and rendering articles using public APIs and React hooks.',
    tech: ['React', 'Public APIs'],
    category: 'Frontend',
    icon: Newspaper,
  },
  {
    title: 'Calculator App',
    description: 'Android calculator application with a clean interface and precise operations.',
    tech: ['Java', 'XML'],
    category: 'Mobile app',
    icon: Calculator,
  },
];

const ProjectPreview: React.FC<{ visual: string }> = ({ visual }) => {
  if (visual === 'wardrobe') {
    return (
      <div className="preview-window">
        <div className="preview-topbar"><span className="preview-dots"><i /><i /><i /></span><span className="preview-url">wardrobe-chroma / palette</span><span className="preview-window-mark">↗</span></div>
        <div className="preview-app wardrobe-preview">
          <aside className="preview-sidebar"><b className="preview-brand">W<span>.</span></b><span className="preview-active">Discover</span><span>Colour guide</span><span>My palette</span><span>Saved looks</span><small>WARDROBE / 01</small></aside>
          <div className="preview-main wardrobe-main"><div className="preview-mini-nav"><span>THE MEN’S COLOUR INDEX</span><span>SEASON / 2026</span></div><p className="preview-eyebrow">COLOUR, MADE SIMPLE</p><h4>Find your<br /><em>colour.</em></h4><p className="preview-copy">Build a wardrobe around tones that work together.</p><div className="wardrobe-swatches"><i /><i /><i /><i /><i /><i /></div><div className="preview-bottom-note"><span>EXPLORE THE PALETTE</span><b>↗</b></div></div>
        </div>
      </div>
    );
  }

  if (visual === 'vault') {
    return (
      <div className="preview-window">
        <div className="preview-topbar"><span className="preview-dots"><i /><i /><i /></span><span className="preview-url">digital-vault / dashboard</span><span className="preview-window-mark">↗</span></div>
        <div className="preview-app vault-preview"><aside className="preview-sidebar"><b className="preview-brand">DV<span>.</span></b><span className="preview-active">Overview</span><span>My documents</span><span>Categories</span><span>Shared files</span><small>PRIVATE SPACE</small></aside><div className="preview-main"><div className="preview-mini-nav"><span>MY WORKSPACE</span><span className="preview-avatar">IA</span></div><h4 className="preview-screen-title">Your files,<br /><em>in order.</em></h4><div className="vault-stat-row"><span><b>24</b><small>DOCUMENTS</small></span><span><b>06</b><small>FOLDERS</small></span><span><b>100%</b><small>PRIVATE</small></span></div><div className="vault-file-list"><span>NAME <small>TYPE</small></span><i>◫ &nbsp; Bank statement.pdf <small>PDF</small></i><i>▤ &nbsp; Identity proof.pdf <small>PDF</small></i><i>◫ &nbsp; Insurance details.pdf <small>PDF</small></i></div></div></div>
      </div>
    );
  }

  if (visual === 'enote') {
    return (
      <div className="preview-window">
        <div className="preview-topbar"><span className="preview-dots"><i /><i /><i /></span><span className="preview-url">e-note / workspace</span><span className="preview-window-mark">↗</span></div>
        <div className="preview-app note-preview"><aside className="preview-sidebar"><b className="preview-brand">E<span>.</span></b><span className="preview-active">All notes</span><span>Recently viewed</span><span>Starred</span><span>Archived</span><small>MY WORKSPACE</small></aside><div className="preview-main"><div className="preview-mini-nav"><span>YOUR STUDY SPACE</span><span className="preview-new-note">＋ NEW NOTE</span></div><h4 className="preview-screen-title">Ideas worth<br /><em>keeping.</em></h4><div className="note-preview-grid"><article><small>PRODUCTIVITY / 04</small><b>Build a better<br />study routine</b><span>Edited today</span></article><article><small>DEVELOPMENT / 02</small><b>API design<br />checklist</b><span>Edited yesterday</span></article><article><small>PERSONAL / 08</small><b>Things to<br />remember</b><span>Edited Monday</span></article></div></div></div>
      </div>
    );
  }

  if (visual === 'health') {
    return (
      <div className="preview-window">
        <div className="preview-topbar"><span className="preview-dots"><i /><i /><i /></span><span className="preview-url">healthcare-hospital / home</span><span className="preview-window-mark">↗</span></div>
        <div className="preview-app health-preview"><div className="health-nav"><b>H<span>+</span> CARE</b><span>Home</span><span>Departments</span><span>Doctors</span><span>Contact</span><i>BOOK A VISIT ↗</i></div><div className="health-hero"><div><small>CARE THAT COMES FIRST</small><h4>Here for<br /><em>your health.</em></h4><p>Thoughtful care, clear information and a better way to connect.</p><span className="health-cta">OUR SERVICES ↗</span></div><div className="health-visual"><b>+</b><i>CARE<br />CENTER</i><span>01 / 04</span></div></div><div className="health-footer-line"><span>GENERAL MEDICINE</span><span>EMERGENCY SUPPORT</span><span>HEALTH CHECKUPS</span></div></div>
      </div>
    );
  }

  return (
    <div className="preview-window">
      <div className="preview-topbar"><span className="preview-dots"><i /><i /><i /></span><span className="preview-url">food-service / menu</span><span className="preview-window-mark">↗</span></div>
      <div className="preview-app food-preview"><div className="food-nav"><b>daily<span>.</span>plate</b><span>MENU</span><span>HOW IT WORKS</span><span>ABOUT</span><i>ORDER NOW ↗</i></div><div className="food-hero"><small>FRESHLY MADE / EVERY DAY</small><h4>Good food.<br /><em>Good days.</em></h4><p>Simple, comforting meals made for your everyday routine.</p><div className="food-menu-cards"><article><i className="food-bowl bowl-one" /><b>Daily thali</b><small>FRESH / BALANCED</small></article><article><i className="food-bowl bowl-two" /><b>Home-style meal</b><small>MADE WITH CARE</small></article><article><i className="food-bowl bowl-three" /><b>Weekly plan</b><small>YOUR ROUTINE</small></article></div></div></div>
    </div>
  );
};

const Projects: React.FC = () => {
  const railSectionRef = useRef<HTMLDivElement>(null);
  const railViewportRef = useRef<HTMLDivElement>(null);
  const railTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = railSectionRef.current;
    const viewport = railViewportRef.current;
    const track = railTrackRef.current;
    if (!section || !viewport || !track) return;

    const desktopMotion = window.matchMedia('(min-width: 1000px) and (prefers-reduced-motion: no-preference)');
    const stickyTop = 76;
    let travelDistance = 0;
    let animationFrame = 0;
    let isEnabled = false;

    const resetRail = () => {
      isEnabled = false;
      section.classList.remove('is-horizontal');
      section.style.removeProperty('height');
      track.style.removeProperty('transform');
      viewport.style.removeProperty('--rail-progress');
    };

    const updateRail = () => {
      if (!isEnabled) return;
      window.cancelAnimationFrame(animationFrame);
      animationFrame = window.requestAnimationFrame(() => {
        // Measure the section in document coordinates so progress remains stable
        // while the sticky viewport is pinned to the top of the screen.
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        const scrollStart = sectionTop - stickyTop;
        const progress = travelDistance > 0
          ? Math.min(1, Math.max(0, (window.scrollY - scrollStart) / travelDistance))
          : 0;
        track.style.transform = `translate3d(${-travelDistance * progress}px, 0, 0)`;
        viewport.style.setProperty('--rail-progress', `${progress * 100}%`);
      });
    };

    const measureRail = () => {
      if (!desktopMotion.matches) {
        resetRail();
        return;
      }

      // The sticky rail is enabled only after its desktop layout is applied.
      section.classList.add('is-horizontal');
      isEnabled = true;
      track.style.transform = 'translate3d(0, 0, 0)';

      const measuredViewportWidth = viewport.clientWidth;
      travelDistance = Math.max(0, track.scrollWidth - measuredViewportWidth);

      // Match the containing section's height to the actual sticky viewport plus
      // the horizontal travel. This avoids an oversized trailing blank region.
      const stickyHeight = viewport.clientHeight || Math.max(520, window.innerHeight - stickyTop);
      section.style.height = `${stickyHeight + travelDistance}px`;
      updateRail();
    };

    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measureRail) : null;
    resizeObserver?.observe(viewport);
    resizeObserver?.observe(track);
    window.addEventListener('scroll', updateRail, { passive: true });
    window.addEventListener('resize', measureRail);
    desktopMotion.addEventListener('change', measureRail);
    measureRail();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', updateRail);
      window.removeEventListener('resize', measureRail);
      desktopMotion.removeEventListener('change', measureRail);
      resetRail();
    };
  }, []);

  return (
    <section id="projects" className="section section-projects">
      <div className="page-container">
        <div className="section-index-row"><span>03 / SELECTED WORK</span><span>LIVE / EXPERIMENTS / BUILDS</span></div>
        <div className="projects-heading" data-reveal>
          <div>
            <p className="eyebrow"><span>ABILITY TO MESS THINGS UP</span></p>
            <h2>MY BUILD<br /><em>LOG.</em></h2>
          </div>
          <div className="projects-heading-side"><span className="projects-count">05 <small>LIVE PROJECTS</small></span><p>Real ideas, brought into the browser. Scroll through a few things I’ve been building.</p><span className="projects-scroll-cue">SCROLL TO EXPLORE <b>↓</b></span></div>
        </div>

        <div className="project-rail-section" ref={railSectionRef}>
          <div className="project-rail-sticky" ref={railViewportRef}>
            <div className="project-rail-track" ref={railTrackRef}>
              {deployedProjects.map((project) => (
                <article key={project.title} className={`live-project-card project-${project.visual}`}>
                  <a className="project-visual-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} live website`}>
                    <div className={`project-visual visual-${project.visual}`}>
                      <ProjectPreview visual={project.visual} />
                      <span className="visual-index">{project.number} / 05</span>
                    </div>
                  </a>
                  <div className="project-card-content">
                    <div className="project-card-meta"><Badge appearance="outline" color="subtle" size="small" className="fluent-project-badge">{project.category}</Badge>{project.feature && <Badge appearance="filled" color="danger" size="small" className="fluent-feature-badge">{project.feature}</Badge>}</div>
                    <div className="project-title-row"><h3>{project.title}</h3><span>{project.number}</span></div>
                    <p className="project-subtitle">{project.subtitle}</p>
                    <p className="project-description">{project.description}</p>
                    <Button as="a" href={project.url} target="_blank" rel="noopener noreferrer" appearance="subtle" className="fluent-project-link" icon={<ExternalLink size={14} aria-hidden="true" />} iconPosition="after">Visit live project</Button>
                    <span className="project-content-foot">INDEPENDENT BUILD / {project.number}</span>
                  </div>
                </article>
              ))}
            </div>
            <div className="rail-progress" aria-hidden="true"><span className="rail-progress-fill" /></div>
            <span className="rail-progress-label" aria-hidden="true">01 <i /> 05</span>
          </div>
        </div>

        <div className="more-work-heading" data-reveal>
          <div><p className="eyebrow"><span>ALSO IN THE WORKSHOP</span></p><h3>MORE THINGS<br />I’VE <em>BUILT.</em></h3></div>
          <a href={githubProfile} target="_blank" rel="noopener noreferrer" className="text-link">Explore GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
        <div className="earlier-project-grid">
          {earlierProjects.map((project, index) => {
            const Icon = project.icon;
            return (
              <article key={project.title} className="earlier-project-card" data-reveal="up" data-reveal-delay={String(index % 3 + 1)}>
                <div className="earlier-card-top"><span className="earlier-icon"><Icon size={19} aria-hidden="true" /></span><span className="earlier-index">{String(index + 6).padStart(2, '0')}</span></div>
                <span className="earlier-category">{project.category}</span>
                <h4>{project.title}</h4>
                <p>{project.description}</p>
                <div className="tech-list">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
              </article>
            );
          })}
        </div>
        <div className="github-callout" data-reveal>
          <Code2 size={23} aria-hidden="true" /><p>More experiments, code and repositories live on GitHub.</p>
          <a href={githubProfile} target="_blank" rel="noopener noreferrer">Browse repositories <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
