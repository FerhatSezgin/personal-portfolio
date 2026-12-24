import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import { personalInfo, featuredProjects } from '../data/portfolioData';
import ScaledIframe from './ScaledIframe';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-grid">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="hero-eyebrow">{personalInfo.eyebrow}</span>

            <h1 className="hero-headline">
              <span className="hero-headline-dark">{personalInfo.headlineMain}</span>{' '}
              <span className="hero-headline-muted">{personalInfo.headlineMuted}</span>
            </h1>

            <div className="hero-actions">
              <a href="#contact" className="btn-pill btn-pill-dark">
                <span>İletişime Geç</span>
                <FaArrowRight className="btn-arrow" />
              </a>
              <a href="#projects" className="btn-underline">
                Projeleri Gör
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Back Browser Window (Rıdvan Halı Live Preview) */}
            <a
              href="https://ferhatsezgin.github.io/ridvanhali-web-sitesi/"
              target="_blank"
              rel="noopener noreferrer"
              className="browser-window browser-window-back"
              aria-label="Rıdvan Halı Web Sitesi projesini aç"
            >
              <div className="browser-bar">
                <div className="browser-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="browser-url">ridvanhali-web-sitesi</div>
              </div>
              <div className="browser-screenshot-wrap">
                <ScaledIframe
                  src="https://ferhatsezgin.github.io/ridvanhali-web-sitesi/"
                  title="Rıdvan Halı Web Sitesi"
                />
              </div>
            </a>

            {/* Front Browser Window (SuratPaket Real Screenshot) */}
            <a
              href="https://suratpaket.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="browser-window browser-window-front"
              aria-label="SuratPaket projesini aç"
            >
              <div className="browser-bar">
                <div className="browser-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="browser-url">suratpaket.com</div>
              </div>
              <div className="browser-screenshot-wrap">
                <img
                  src="/projects/suratpaket.jpg"
                  alt="SuratPaket - Yeni Nesil Akıllı Kurye Operasyon Sistemi"
                  className="browser-screenshot"
                />
              </div>
            </a>
          </motion.div>
        </div>

        {/* Bottom Project Strip */}
        <motion.div
          className="hero-strip"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.28 }}
        >
          <span className="hero-strip-label">PROJELER</span>
          <div className="hero-strip-chips">
            {featuredProjects.map((project) => (
              <a
                key={project.id}
                href="#projects"
                className="project-chip"
              >
                {project.title}
              </a>
            ))}
            <a href="#projects" className="project-chip project-chip-muted">
              GitHub Repoları →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
