import { FaGithub, FaLinkedin, FaTwitter, FaHeart, FaArrowUp } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { personalInfo, socialLinks, navLinks } from '../data/portfolioData';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <span className="logo-bracket">&lt;</span>
              FS
              <span className="logo-bracket">/&gt;</span>
            </a>
            <p className="footer-tagline">
              Modern web teknolojileri ile etkileyici uygulamalar geliştiriyorum.
            </p>
          </div>

          <div className="footer-links">
            <h4>Hızlı Linkler</h4>
            <ul>
              {navLinks.slice(0, 4).map((link) => (
                <li key={link.name}>
                  <a href={link.href}>{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-contact">
            <h4>İletişim</h4>
            <p>{personalInfo.email}</p>
            <p>{personalInfo.location}</p>
          </div>

          <div className="footer-social">
            <h4>Sosyal Medya</h4>
            <div className="social-icons">
              <a href={socialLinks.github} target="_blank" rel="noopener noreferrer">
                <FaGithub />
              </a>
              <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                <FaLinkedin />
              </a>
              <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer">
                <FaTwitter />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {personalInfo.name}. Tüm hakları saklıdır.
          </p>
          <p className="made-with">
            Made with <FaHeart className="heart-icon" /> using React
          </p>
        </div>
      </div>

      <motion.button
        className="scroll-top-btn"
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Scroll to top"
      >
        <FaArrowUp />
      </motion.button>
    </footer>
  );
};

export default Footer;
