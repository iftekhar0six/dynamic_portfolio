import React from 'react';
import { Badge, Button } from '@fluentui/react-components';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';

const Hero: React.FC = () => (
  <section id="home" className="hero-section">
    <div className="hero-grain" aria-hidden="true" />
    <div className="page-container hero-container">
      <div className="hero-topline">
        <Badge className="hero-availability-badge" appearance="outline" color="brand" size="small"><i className="availability-dot" /> AVAILABLE FOR MEANINGFUL BUILDS</Badge>
        <span>PORTFOLIO / 2027</span>
      </div>

      <div className="hero-main">
        <div className="hero-copy">
          <p className="hero-intro"><span className="intro-hand">Hello, I’m</span> Md. Iftekharali J. Ansari</p>
          <p className="hero-overline">SOFTWARE ENGINEER · FULL-STACK DEVELOPER</p>
          <h1 className="hero-title">
            <span className="hero-title-line">I BUILD</span>
            <span className="hero-title-line">DIGITAL</span>
            <span className="hero-title-line hero-title-last"><em>THINGS.</em><span className="hero-title-mark" aria-hidden="true">↗</span></span>
          </h1>
          <p className="hero-summary-copy">From backend architecture and APIs to thoughtful interfaces, I turn complex workflows into <strong>useful digital products.</strong></p>
          <div className="hero-location"><MapPin size={14} aria-hidden="true" /> Ahmedabad, Gujarat, India</div>
          <div className="hero-actions">
            <Button as="a" href="#projects" className="fluent-primary-button" appearance="primary" icon={<ArrowDown size={16} aria-hidden="true" />} iconPosition="after">Explore my work</Button>
            <a href="/Iftekhar_Ansari_WebDeveloper_Resume.pdf" download className="button button-quiet"><Download size={15} aria-hidden="true" /> Download résumé</a>
          </div>
          <div className="hero-socials">
            <a href="https://github.com/iftekhar0six" target="_blank" rel="noopener noreferrer"><Github size={14} aria-hidden="true" /> GitHub <ArrowUpRight size={11} aria-hidden="true" /></a>
            <a href="https://www.linkedin.com/in/iftekharansari" target="_blank" rel="noopener noreferrer"><Linkedin size={14} aria-hidden="true" /> LinkedIn <ArrowUpRight size={11} aria-hidden="true" /></a>
            <a href="mailto:iftekhar0six@gmail.com"><Mail size={14} aria-hidden="true" /> Email <ArrowUpRight size={11} aria-hidden="true" /></a>
          </div>
        </div>

        <figure className="hero-art" data-reveal="scale">
          <div className="portrait-frame">
            <img src="/Banner_Model_1.png" alt="Portrait of Iftekhar Ansari" width="1248" height="1248" fetchPriority="high" />
          </div>
          <figcaption className="hero-art-caption"><span>THE PERSON BEHIND THE BUILD</span><span>IA / 001</span></figcaption>
          <span className="portrait-index" aria-hidden="true">01</span>
        </figure>
      </div>

      <div className="hero-bottomline">
        <span>THOUGHTFUL CODE. USEFUL PRODUCTS.</span>
        <a href="#about" aria-label="Scroll to about section"><span className="scroll-wheel" /><ArrowDown size={14} aria-hidden="true" /></a>
        <span>SCROLL TO EXPLORE</span>
      </div>
    </div>
  </section>
);

export default Hero;
