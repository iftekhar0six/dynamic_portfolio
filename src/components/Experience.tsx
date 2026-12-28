import React from 'react';
import { ArrowUpRight, CalendarDays, GraduationCap, MapPin } from 'lucide-react';

interface Contribution { name: string; description: string; type: string; }
interface ExperienceItem { company: string; position: string; period: string; location: string; projects: Contribution[]; }

const experiences: ExperienceItem[] = [
  {
    company: 'AIPTEK', position: 'Jr. Software Developer', period: 'Jun 2025 — Sep 2025', location: 'Hyderabad',
    projects: [
      { name: 'Farmkart', description: 'Developed a monolithic backend, e-commerce website and admin panel using Node.js and React. Implemented Excel-based inventory import/export to improve admin efficiency and reduce manual errors.', type: 'Monolithic' },
      { name: 'Admin & product management', description: 'Built product, order and inventory management features with Prisma ORM and PostgreSQL, with attention to system scalability and data integrity.', type: 'Full stack' },
    ],
  },
  {
    company: 'StepX Technologies', position: 'Jr. Software Developer', period: 'Jan 2025 — Jun 2025', location: 'Hyderabad',
    projects: [
      { name: 'Triumph management system', description: 'Developed and maintained microservices modules for finance, expenses, vendors, sales, audit and collections using Node.js, Prisma ORM, PostgreSQL and React.', type: 'Microservices' },
      { name: 'System health & monitoring', description: 'Created APIs and utilities for monitoring service uptime, performance and logs to support system reliability and maintainability.', type: 'Full stack' },
    ],
  },
  {
    company: 'Crest Infotech', position: 'Node.js Trainee', period: 'May 2024 — Dec 2024', location: 'Ahmedabad',
    projects: [
      { name: 'Backend API development', description: 'Built RESTful APIs with JWT authentication, OTP verification and email notifications using Node.js, Express and MongoDB. Added validation and API documentation with Postman and Swagger UI.', type: 'Backend' },
      { name: 'Admin panel (EJS)', description: 'Developed an EJS-based admin panel for data management and collaborated through Git and GitHub version control workflows.', type: 'Frontend' },
    ],
  },
];

const education = [
  { degree: 'Bachelor of Engineering', field: 'Information Technology', institution: 'Shantilal Shah Engineering College (GTU)', location: 'Bhavnagar, Gujarat', period: '2020 — 2024', href: 'https://ssgec.ac.in/' },
  { degree: 'Higher Secondary Certificate', field: 'Group A · Mathematics', institution: 'Dr. Nakadar Institute of Knowledge', location: 'Mehsana, Gujarat', period: '2019 — 2020', href: 'https://drnik.net/' },
];

const Experience: React.FC = () => (
  <>
    <section id="experience" className="section section-experience">
      <div className="page-container">
        <div className="section-index-row"><span>04 / THE JOURNEY</span><span>PEOPLE / PLACES / PROBLEMS</span></div>
        <div className="journey-heading" data-reveal>
          <div><p className="eyebrow"><span>MY HISTORY SO FAR</span></p><h2>BUILT BY<br /><em>DOING.</em></h2></div>
          <p className="journey-intro">Every role has added another layer — from learning the fundamentals of backend development to contributing across full-stack business applications.</p>
          <span className="journey-asterisk" aria-hidden="true">✳</span>
        </div>
        <div className="experience-list">
          {experiences.map((item, index) => (
            <article className="experience-entry" key={item.company} data-reveal="up" data-reveal-delay={String(index + 1)}>
              <div className="experience-marker"><span>0{index + 1}</span><i /></div>
              <div className="experience-main">
                <div className="experience-company-row">
                  <div><p className="experience-role">{item.position}</p><h3>{item.company}<span>.</span></h3></div>
                  <div className="experience-meta"><span><CalendarDays size={14} aria-hidden="true" />{item.period}</span><span><MapPin size={14} aria-hidden="true" />{item.location}</span></div>
                </div>
                <div className="contribution-grid">
                  {item.projects.map((project) => (
                    <div className="contribution-card" key={project.name}>
                      <div><h4>{project.name}</h4><span>{project.type}</span></div>
                      <p>{project.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section id="education" className="section section-education">
      <div className="page-container">
        <div className="section-index-row"><span>05 / THE FOUNDATIONS</span><span>FORMAL LEARNING</span></div>
        <div className="education-heading" data-reveal><div><p className="eyebrow"><span>WHERE IT STARTED</span></p><h2>LEARNED TO<br /><em>LEARN.</em></h2></div><GraduationCap size={43} strokeWidth={1.3} aria-hidden="true" /></div>
        <div className="education-grid">
          {education.map((item, index) => (
            <a key={item.degree} href={item.href} target="_blank" rel="noopener noreferrer" className="education-card" data-reveal="up" data-reveal-delay={String(index + 1)}>
              <div className="education-card-top"><span>0{index + 1} / EDUCATION</span><ArrowUpRight size={18} aria-hidden="true" /></div>
              <p className="education-period">{item.period}</p>
              <h3>{item.degree}</h3>
              <p className="education-field">{item.field}</p>
              <div className="education-school">{item.institution}<span>{item.location}</span></div>
            </a>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Experience;
