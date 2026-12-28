import React from 'react';
import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => (
  <footer id="contact" className="site-footer">
    <div className="page-container">
      <div className="footer-overline"><span>HAVE A GOOD PROBLEM?</span><span>LET’S SEE WHAT WE CAN BUILD ↘</span></div>
      <div className="footer-main" data-reveal="up">
        <div className="footer-headline"><p className="eyebrow"><span>THE NEXT BUILD COULD BE OURS</span></p><h2>LET’S MAKE<br /><em>IT <span>MATTER.</span></em></h2><span className="footer-big-star" aria-hidden="true">✳</span></div>
        <div className="footer-contact">
          <span className="footer-contact-label">START A CONVERSATION</span>
          <a className="footer-email" href="mailto:iftekhar0six@gmail.com">iftekhar0six@gmail.com <ArrowUpRight size={21} aria-hidden="true" /></a>
          <a href="tel:+919408896800"><Phone size={15} aria-hidden="true" /> +91 94088 96800</a>
          <span className="footer-location">Ahmedabad, Gujarat, India</span>
          <div className="footer-socials">
            <a href="https://github.com/iftekhar0six" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} aria-hidden="true" /></a>
            <a href="https://www.linkedin.com/in/iftekharansari" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} aria-hidden="true" /></a>
            <a href="mailto:iftekhar0six@gmail.com" aria-label="Email"><Mail size={18} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <a href="#home" className="footer-signature">IA<span>✳</span></a>
        <p>© {new Date().getFullYear()} Md. Iftekharali J. Ansari</p>
        <a href="#home" className="back-top">BACK TO TOP <ArrowUp size={14} aria-hidden="true" /></a>
      </div>
    </div>
  </footer>
);

export default Footer;
