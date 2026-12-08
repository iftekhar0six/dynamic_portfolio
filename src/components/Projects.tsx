import React from 'react';
import {
  ArrowUpRight,
  Calculator,
  Code2,
  ExternalLink,
  Layers3,
  MessageCircle,
  MessagesSquare,
  Newspaper,
  ShoppingBag,
} from 'lucide-react';

const githubProfile = 'https://github.com/iftekhar0six';

const deployedProjects = [
  {
    title: 'Digital Vault',
    subtitle: 'Personal document storage',
    description: 'A web app for storing and organizing important bank documents, government documents, and other personal files.',
    category: 'Personal project',
    url: 'https://digital-vault-v1.vercel.app/',
    number: '01',
  },
  {
    title: 'E-Note',
    subtitle: 'Study notes workspace',
    description: 'A digital note-taking application designed to support studying, organizing notes, and personal learning.',
    category: 'Study tool',
    url: 'https://enote-v1.vercel.app/',
    number: '02',
  },
  {
    title: 'Healthcare Hospital',
    subtitle: 'Hospital website template',
    description: 'A sample hospital website template presenting a healthcare organization and its services.',
    category: 'Website template',
    url: 'https://healthcarehospitala1.vercel.app/',
    number: '03',
  },
  {
    title: 'Food Service',
    subtitle: 'Tiffin service template',
    description: 'A sample website template for a tiffin service, designed to present meal offerings and service information.',
    category: 'Website template',
    url: 'https://food-service-a1.vercel.app/',
    number: '04',
  },
];

const earlierProjects = [
  {
    title: 'Vehicle Management System',
    description: 'Microservices-based internal management system for a motorcycle company — built modules for finance, sales, audit, and vendor management.',
    tech: ['Node.js', 'Prisma', 'PostgreSQL', 'React'],
    category: 'Web App',
    icon: Layers3,
  },
  {
    title: 'Agricultural Products E-commerce',
    description: 'End-to-end e-commerce platform with admin panel and product management, optimized for inventory and performance.',
    tech: ['Node.js', 'PostgreSQL', 'Prisma', 'React'],
    category: 'E-commerce',
    icon: ShoppingBag,
  },
  {
    title: 'Web Forum (KITE)',
    description: 'University project enabling discussions and community interaction, featuring user authentication, replies, and moderation tools.',
    tech: ['Node.js', 'Express', 'MongoDB', 'React'],
    category: 'Full Stack',
    icon: MessagesSquare,
  },
  {
    title: 'ChatHub',
    description: 'Realtime chat web application with private messaging and online presence indicators using Socket.io.',
    tech: ['Node.js', 'Express', 'Socket.io', 'React'],
    category: 'Web App',
    icon: MessageCircle,
  },
  {
    title: 'News Web Application',
    description: 'Dynamic news application fetching and rendering articles using public APIs and React hooks.',
    tech: ['React', 'APIs'],
    category: 'Frontend',
    icon: Newspaper,
  },
  {
    title: 'Calculator App',
    description: 'Android calculator application with a clean interface and precise operations.',
    tech: ['Java', 'XML'],
    category: 'Mobile App',
    icon: Calculator,
  },
];

const Projects: React.FC = () => (
  <section id="projects" className="section-block scroll-mt-24">
    <div className="section-container">
      <div className="section-heading">
        <p className="eyebrow">04 / Selected work</p>
        <h2 className="section-title">Projects <span className="text-[rgb(var(--color-accent))]">&amp; builds</span></h2>
        <p className="section-copy">A selection of applications and systems I've worked on, covering full-stack development, backend architecture, and user-focused interfaces.</p>
      </div>

      <div className="mb-7 flex items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-[rgb(var(--color-accent))]">Live deployments</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight">Recently built</h3>
        </div>
        <span className="hidden text-xs text-[rgb(var(--color-muted))] sm:block">04 projects · Open live site ↗</span>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {deployedProjects.map((project) => (
          <article key={project.title} className="project-card group relative flex min-h-[255px] flex-col rounded-2xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface)/.55)] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[rgb(var(--color-accent)/.55)] sm:p-7">
            <div className="mb-7 flex items-start justify-between gap-4">
              <span className="text-[11px] font-semibold tracking-[.16em] text-[rgb(var(--color-muted))]">{project.number} / 04</span>
              <span className="rounded-full bg-[rgb(var(--color-accent)/.08)] px-3 py-1.5 text-[10px] font-medium text-[rgb(var(--color-accent))]">{project.category}</span>
            </div>
            <div className="mb-2">
              <h4 className="text-xl font-semibold tracking-tight">{project.title}</h4>
              <p className="mt-1 text-xs font-medium text-[rgb(var(--color-accent))]">{project.subtitle}</p>
            </div>
            <p className="max-w-lg text-sm leading-7 text-[rgb(var(--color-muted))]">{project.description}</p>
            <div className="mt-auto flex items-center justify-between gap-3 border-t border-[rgb(var(--color-border))] pt-4">
              <span className="text-xs text-[rgb(var(--color-muted))]">Live preview</span>
              <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} live website`} className="inline-flex items-center gap-2 text-xs font-semibold text-[rgb(var(--color-accent))] transition-all hover:gap-3">
                Visit website <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="mb-7 mt-16 flex items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-[rgb(var(--color-accent))]">Earlier work</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight">Other projects</h3>
        </div>
        <span className="hidden text-xs text-[rgb(var(--color-muted))] sm:block">Selected academic and development work</span>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {earlierProjects.map((project, index) => {
          const Icon = project.icon;
          return (
            <article key={project.title} className="project-card flex h-full min-w-0 flex-col rounded-xl border border-[rgb(var(--color-border))] p-5 transition-all hover:border-[rgb(var(--color-accent)/.5)] sm:p-6">
              <div className="mb-5 flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[rgb(var(--color-surface))] text-[rgb(var(--color-accent))]"><Icon size={18} aria-hidden="true" /></span>
                <span className="text-[10px] font-semibold tracking-[.16em] text-[rgb(var(--color-muted))]">{String(index + 5).padStart(2, '0')}</span>
              </div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <h4 className="text-base font-semibold tracking-tight">{project.title}</h4>
                <span className="rounded-full bg-[rgb(var(--color-background))] px-2.5 py-1 text-[10px] text-[rgb(var(--color-muted))]">{project.category}</span>
              </div>
              <p className="mb-5 flex-1 text-xs leading-6 text-[rgb(var(--color-muted))]">{project.description}</p>
              <div className="mb-5 flex flex-wrap gap-1.5">
                {project.tech.map((tech) => <span key={tech} className="rounded-md border border-[rgb(var(--color-border))] px-2 py-1 text-[10px] text-[rgb(var(--color-muted))]">{tech}</span>)}
              </div>
              <a href={githubProfile} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-between border-t border-[rgb(var(--color-border))] pt-4 text-xs font-medium text-[rgb(var(--color-muted))] transition-colors hover:text-[rgb(var(--color-accent))]">
                Project overview <span className="inline-flex items-center gap-1">GitHub <ArrowUpRight size={13} aria-hidden="true" /></span>
              </a>
            </article>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[rgb(var(--color-surface))] p-5 sm:flex-row sm:items-center sm:p-7">
        <div>
          <h3 className="text-base font-semibold">Explore more of my work</h3>
          <p className="mt-1 text-sm text-[rgb(var(--color-muted))]">Visit my GitHub profile to explore repositories and development projects.</p>
        </div>
        <a href={githubProfile} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[rgb(var(--color-text))] px-5 py-3 text-xs font-semibold text-[rgb(var(--color-background))] transition-opacity hover:opacity-80">
          <Code2 size={15} aria-hidden="true" /> View GitHub <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
);

export default Projects;
