import React from 'react';
import { Badge } from '@fluentui/react-components';
import {
  Braces,
  Database,
  Globe2,
  Layers3,
  ShieldCheck,
  Terminal,
  Workflow,
} from 'lucide-react';

const skillGroups = [
  {
    title: 'Backend & APIs',
    note: 'The logic behind the product',
    icon: Braces,
    number: '01',
    colour: 'lime',
    items: ['JavaScript', 'Node.js', 'Express.js', 'REST APIs', 'JWT / OAuth', 'Microservices'],
  },
  {
    title: 'Frontend',
    note: 'Interfaces with a purpose',
    icon: Globe2,
    number: '02',
    colour: 'coral',
    items: ['React.js', 'EJS', 'HTML', 'CSS', 'Responsive UI'],
  },
  {
    title: 'Data & architecture',
    note: 'Structured to scale',
    icon: Database,
    number: '03',
    colour: 'violet',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase', 'Prisma ORM'],
  },
  {
    title: 'Quality & delivery',
    note: 'From first commit to release',
    icon: Workflow,
    number: '04',
    colour: 'blue',
    items: ['Jest', 'Swagger UI', 'Postman', 'Git & GitHub', 'GitLab', 'Bitbucket', 'Trello'],
  },
];

const principles = [
  { icon: Layers3, title: 'Think in systems', text: 'Understand the workflow before shaping the solution.' },
  { icon: ShieldCheck, title: 'Build with care', text: 'Make reliability, clarity and maintainability part of the work.' },
  { icon: Terminal, title: 'Keep learning', text: 'Stay curious, experiment and improve with every iteration.' },
];

const languages = ['English', 'Hindi', 'Gujarati'];

const About: React.FC = () => (
  <section id="about" className="section section-about">
    <div className="page-container">
      <div className="section-index-row"><span>01 / A LITTLE ABOUT ME</span><span>THE PERSON / THE PROCESS</span></div>
      <div className="about-story">
        <div className="about-story-title" data-reveal="left">
          <p className="eyebrow"><span>✳</span> More than just making it run</p>
          <h2>I LIKE THE<br />MESSY <em>MIDDLE.</em></h2>
          <div className="about-doodle" aria-hidden="true">↘</div>
        </div>
        <div className="about-story-copy" data-reveal="right">
          <p className="about-dropcap">The interesting part of software is often hidden beneath the surface — the data model, the API contract, the small decisions that make a complicated workflow feel simple.</p>
          <p>I’m a full-stack web developer who enjoys solving those problems. I work across backend services, database design and React interfaces, turning requirements into applications that are practical to use and straightforward to maintain.</p>
          <p>Across <strong>AIPTEK</strong>, <strong>StepX Technologies</strong> and <strong>Crest Infotech</strong>, I’ve contributed to e-commerce workflows, internal business systems, REST APIs and admin experiences. I’ve worked with both monolithic and microservices architectures, moving between backend services and frontend work as projects needed.</p>
          <div className="about-personal-row"><span>OUTSIDE THE STACK, I SPEAK</span>{languages.map((language) => <b key={language}>{language}</b>)}</div>
        </div>
      </div>

      <div className="ability-heading" data-reveal>
        <div><p className="eyebrow"><span>02 / THE TOOLKIT</span></p><h3>WHAT I BRING<br />TO THE <em>TABLE.</em></h3></div>
        <p className="ability-intro">A practical toolkit for building and shipping full-stack applications. The right tool depends on the problem — not the trend.</p>
        <span className="ability-scribble" aria-hidden="true">✳</span>
      </div>

      <div className="ability-grid">
        {skillGroups.map((group) => {
          const Icon = group.icon;
          return (
            <article key={group.number} className={`ability-card ability-${group.colour}`} data-reveal="up">
              <div className="ability-card-top"><span>{group.number} / CAPABILITY</span><Icon size={22} strokeWidth={1.7} aria-hidden="true" /></div>
              <h4>{group.title}</h4>
              <p>{group.note}</p>
              <div className="ability-chip-list">{group.items.map((item) => <Badge key={item} appearance="outline" color="subtle" size="small" className="fluent-skill-badge">{item}</Badge>)}</div>
              <span className="ability-card-mark" aria-hidden="true">{group.number}</span>
            </article>
          );
        })}
      </div>

      <div className="principles-strip">
        <div className="principles-title" data-reveal="left"><span>THE WAY I WORK</span><h3>Good work is<br /><em>thoughtful work.</em></h3></div>
        <div className="principles-list">
          {principles.map((principle, index) => {
            const Icon = principle.icon;
            return <article key={principle.title} data-reveal="up" data-reveal-delay={String(index + 1)}><span className="principle-number">0{index + 1}</span><Icon size={20} aria-hidden="true" /><div><h4>{principle.title}</h4><p>{principle.text}</p></div></article>;
          })}
        </div>
      </div>
    </div>
  </section>
);

export default About;
