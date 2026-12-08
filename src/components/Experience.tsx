import React from 'react';
import {
  ArrowUpRight,
  Briefcase,
  CalendarDays,
  GraduationCap,
  MapPin,
} from 'lucide-react';

interface Contribution {
  name: string;
  description: string;
  type: string;
}

interface ExperienceItem {
  company: string;
  position: string;
  period: string;
  location: string;
  projects: Contribution[];
}

const experiences: ExperienceItem[] = [
  {
    company: 'AIPTEK',
    position: 'Jr. Software Developer',
    period: 'Jun 2025 - Sep 2025',
    location: 'Hyderabad',
    projects: [
      {
        name: 'Farmkart',
        description:
          'Developed a monolithic backend, e-commerce website, and admin panel using Node.js and React. Implemented Excel-based inventory import/export to improve admin efficiency and reduce manual errors.',
        type: 'Monolithic',
      },
      {
        name: 'Admin & Product Management',
        description:
          'Built product, order, and inventory management features with Prisma ORM and PostgreSQL, enhancing system scalability and performance.',
        type: 'Fullstack',
      },
    ],
  },
  {
    company: 'StepX Technologies',
    position: 'Jr. Software Developer',
    period: 'Jan 2025 - Jun 2025',
    location: 'Hyderabad',
    projects: [
      {
        name: 'Triumph Management System',
        description:
          'Developed and maintained microservices modules for finance, expenses, vendors, sales, audit, and collections using Node.js, Prisma ORM, PostgreSQL, and React.',
        type: 'Microservices',
      },
      {
        name: 'System Health & Monitoring',
        description:
          'Created APIs and utilities for monitoring service uptime, performance, and logs to ensure system reliability and maintainability.',
        type: 'Fullstack',
      },
    ],
  },
  {
    company: 'Crest Infotech',
    position: 'Node.js Trainee',
    period: 'May 2024 - Dec 2024',
    location: 'Ahmedabad',
    projects: [
      {
        name: 'Backend API Development',
        description:
          'Built RESTful APIs with JWT authentication, OTP verification, and email notifications using Node.js, Express, and MongoDB. Integrated validation and documentation through Postman and Swagger UI.',
        type: 'Backend',
      },
      {
        name: 'Admin Panel (EJS)',
        description:
          'Developed an EJS-based admin panel for data management, collaborating via Git and GitHub for version control and workflow optimization.',
        type: 'Frontend',
      },
    ],
  },
];

const education = [
  {
    degree: 'Bachelor of Engineering',
    field: 'Information Technology',
    institution: 'Shantilal Shah Engineering College (GTU)',
    location: 'Bhavnagar, Gujarat',
    period: '2020 – 2024',
    href: 'https://ssgec.ac.in/',
  },
  {
    degree: 'Higher Secondary School Certificate',
    field: 'Group A (Maths)',
    institution: 'Dr. Nakadar Institute of Knowledge',
    location: 'Mehsana, Gujarat',
    period: '2019 – 2020',
    href: 'https://drnik.net/',
  },
];

const Experience: React.FC = () => (
  <>
    <section id="experience" className="section-block scroll-mt-24">
      <div className="section-container">
        <div className="section-heading">
          <p className="eyebrow">02 / Career</p>
          <h2 className="section-title">Professional <span className="text-[rgb(var(--color-accent))]">experience</span></h2>
          <p className="section-copy">My career journey, the systems I've helped build, and the engineering experience I've gained along the way.</p>
        </div>

        <div className="space-y-5">
          {experiences.map((item, index) => (
            <article key={item.company} className="experience-panel border-t border-[rgb(var(--color-border))] pt-6 first:border-t-0 first:pt-0">
              <div className="grid gap-5 lg:grid-cols-[.72fr_1.28fr] lg:gap-12">
                <div>
                  <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.2em] text-[rgb(var(--color-accent))]">Experience / {String(index + 1).padStart(2, '0')}</p>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[rgb(var(--color-surface))] text-[rgb(var(--color-accent))]"><Briefcase size={17} aria-hidden="true" /></span>
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight">{item.position}</h3>
                      <p className="mt-1 text-sm font-medium text-[rgb(var(--color-accent))]">{item.company}</p>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[rgb(var(--color-muted))]">
                    <span className="inline-flex items-center gap-1.5"><CalendarDays size={13} aria-hidden="true" />{item.period}</span>
                    <span className="inline-flex items-center gap-1.5"><MapPin size={13} aria-hidden="true" />{item.location}</span>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {item.projects.map((project) => (
                    <div key={project.name} className="rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface)/.55)] p-4 sm:p-5">
                      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                        <h4 className="text-sm font-semibold leading-6">{project.name}</h4>
                        <span className="rounded-full bg-[rgb(var(--color-accent)/.08)] px-2.5 py-1 text-[10px] font-medium text-[rgb(var(--color-accent))]">{project.type}</span>
                      </div>
                      <p className="text-xs leading-6 text-[rgb(var(--color-muted))] sm:text-[13px]">{project.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section id="education" className="section-block scroll-mt-24 border-y border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))]">
      <div className="section-container">
        <div className="section-heading">
          <p className="eyebrow">03 / Education</p>
          <h2 className="section-title">Academic <span className="text-[rgb(var(--color-accent))]">background</span></h2>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {education.map((item) => (
            <a key={item.degree} href={item.href} target="_blank" rel="noopener noreferrer" className="education-card group flex h-full flex-col rounded-2xl border border-[rgb(var(--color-border))] p-5 transition-all hover:-translate-y-1 hover:border-[rgb(var(--color-accent)/.55)] sm:p-7">
              <div className="mb-5 flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgb(var(--color-accent)/.08)] text-[rgb(var(--color-accent))]"><GraduationCap size={20} aria-hidden="true" /></span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[rgb(var(--color-background))] px-3 py-1.5 text-xs text-[rgb(var(--color-muted))]"><CalendarDays size={13} aria-hidden="true" />{item.period}</span>
              </div>
              <h3 className="text-lg font-semibold tracking-tight">{item.degree}</h3>
              <p className="mt-2 text-sm font-medium text-[rgb(var(--color-accent))]">{item.field}</p>
              <p className="mt-3 text-sm text-[rgb(var(--color-muted))]">{item.institution}</p>
              <div className="mt-5 flex items-center justify-between border-t border-[rgb(var(--color-border))] pt-4 text-xs text-[rgb(var(--color-muted))]">
                <span className="inline-flex items-center gap-1.5"><MapPin size={13} aria-hidden="true" />{item.location}</span>
                <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Experience;
