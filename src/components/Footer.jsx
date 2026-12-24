import { personalInfo, navLinks, socialLinks } from '../data/portfolioData';
import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="brand-monogram brand-monogram-sm" aria-hidden="true">
            {personalInfo.initials}
          </span>
          <div>
            <strong className="footer-name">{personalInfo.name}</strong>
            <span className="footer-copy">© {year} · Tüm hakları saklıdır.</span>
          </div>
        </div>

        <nav className="footer-nav" aria-label="Alt menü">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.name}
            </a>
          ))}
        </nav>

        <div className="footer-socials">
          <a href={socialLinks.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${personalInfo.email}`}>E-posta</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
