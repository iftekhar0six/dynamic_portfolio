import React from 'react';
import { Code2, Globe2, Layers3, Sparkles } from 'lucide-react';

const skills = [
  'JavaScript',
  'Node.js',
  'React.js',
  'Prisma ORM',
  'MongoDB',
  'PostgreSQL',
  'Google Firebase',
  'Git & GitHub',
  'REST API',
  'Swagger UI',
  'Postman',
  'API Integration',
  'OAuth & JWT',
];

const languages = ['English', 'Hindi', 'Gujarati'];

const About: React.FC = () => (
  <section id="about" className="section-block border-y border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))]">
    <div className="section-container">
      <div className="section-heading">
        <p className="eyebrow">01 / Profile</p>
        <h2 className="section-title">About <span className="text-[rgb(var(--color-accent))]">me</span></h2>
        <p className="section-copy">A little about my background, the technologies I work with, and how I approach building software.</p>
      </div>

      <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
        <div>
          <div className="mb-7 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgb(var(--color-accent)/.09)] text-[rgb(var(--color-accent))]"><Code2 size={19} aria-hidden="true" /></span>
            <h3 className="text-lg font-semibold tracking-tight">Building useful digital experiences</h3>
          </div>
          <div className="space-y-5 text-sm leading-7 text-[rgb(var(--color-muted))] sm:text-[15px] sm:leading-8">
            <p>
              Versatile Web Developer with hands-on experience in <strong className="font-semibold text-[rgb(var(--color-text))]">Node.js</strong>, <strong className="font-semibold text-[rgb(var(--color-text))]">React</strong>, and modern databases such as <strong className="font-semibold text-[rgb(var(--color-text))]">PostgreSQL, Firebase, and MongoDB</strong>. Skilled in developing scalable, API-driven applications while ensuring code reliability using tools such as Express Validator, Postman, and Swagger UI.
            </p>
            <p>
              I've worked with both <strong className="font-semibold text-[rgb(var(--color-text))]">monolithic and microservices architectures</strong>, building end-to-end systems at Aiptek, StepX Technologies, and Crest Infotech. My contributions have included optimizing APIs for scalability, designing efficient database schemas, and developing full-stack interfaces that improve business efficiency.
            </p>
            <p>
              I'm passionate about clean code, performance optimization, and continuous learning. My goal is to contribute to innovative projects that encourage collaboration and forward-thinking software solutions.
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            <div className="border-l-2 border-[rgb(var(--color-accent))] pl-4">
              <div className="flex items-center gap-2 text-sm font-semibold"><Layers3 size={16} className="text-[rgb(var(--color-accent))]" aria-hidden="true" />Scalable architecture</div>
              <p className="mt-2 text-xs leading-6 text-[rgb(var(--color-muted))]">Maintainable systems and reliable APIs.</p>
            </div>
            <div className="border-l-2 border-[rgb(var(--color-accent))] pl-4">
              <div className="flex items-center gap-2 text-sm font-semibold"><Sparkles size={16} className="text-[rgb(var(--color-accent))]" aria-hidden="true" />Continuous improvement</div>
              <p className="mt-2 text-xs leading-6 text-[rgb(var(--color-muted))]">Better performance and cleaner code.</p>
            </div>
          </div>
        </div>

        <aside className="space-y-8">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[rgb(var(--color-accent)/.09)] text-[rgb(var(--color-accent))]"><Code2 size={17} aria-hidden="true" /></span>
              <div>
                <h3 className="text-base font-semibold">Technical skills</h3>
                <p className="mt-0.5 text-xs text-[rgb(var(--color-muted))]">Technologies and tools I work with</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => <span key={skill} className="skill-chip rounded-full border border-[rgb(var(--color-border))] px-3 py-2 text-xs font-medium text-[rgb(var(--color-muted))]">{skill}</span>)}
            </div>
          </div>

          <div className="border-t border-[rgb(var(--color-border))] pt-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[rgb(var(--color-accent)/.09)] text-[rgb(var(--color-accent))]"><Globe2 size={17} aria-hidden="true" /></span>
              <div>
                <h3 className="text-base font-semibold">Languages</h3>
                <p className="mt-0.5 text-xs text-[rgb(var(--color-muted))]">Languages I speak</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {languages.map((language) => <span key={language} className="rounded-full bg-[rgb(var(--color-accent)/.08)] px-4 py-2 text-xs font-medium text-[rgb(var(--color-accent))]">{language}</span>)}
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
);

export default About;
