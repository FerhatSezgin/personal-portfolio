import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import { personalInfo, featuredProjects } from '../data/portfolioData';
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
            aria-hidden="true"
          >
            {/* Back Browser Window (Dark SaaS Preview) */}
            <div className="browser-window browser-window-back">
              <div className="browser-bar">
                <div className="browser-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="browser-url">muhasebe.ferhatsezgin.dev</div>
              </div>
              <div className="browser-body browser-body-dark">
                <div className="mini-nav">
                  <span className="mini-logo">FS Panel</span>
                  <div className="mini-nav-links">
                    <span />
                    <span />
                    <span className="mini-cta-pill" />
                  </div>
                </div>
                <div className="mini-hero-dark">
                  <span className="mini-badge">Finans &amp; Cari Takip</span>
                  <div className="mini-title-dark">İşletmenizin finansı tek ekranda.</div>
                  <div className="mini-stats-row">
                    <div className="mini-stat-box">
                      <span>Gelir</span>
                      <strong>₺148K</strong>
                    </div>
                    <div className="mini-stat-box">
                      <span>Cari</span>
                      <strong>64</strong>
                    </div>
                    <div className="mini-stat-box">
                      <span>Skor</span>
                      <strong>99%</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Front Browser Window (Clean Light Showcase Preview) */}
            <div className="browser-window browser-window-front">
              <div className="browser-bar">
                <div className="browser-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="browser-url">ferhatsezgin.dev</div>
              </div>
              <div className="browser-body browser-body-light">
                <div className="mini-showcase-banner">
                  <span className="mini-showcase-kicker">MODERN WEB &amp; UYGULAMA</span>
                  <div className="mini-showcase-heading">
                    Hızlı, sade ve dönüşüm odaklı arayüzler
                  </div>
                  <div className="mini-showcase-metrics">
                    <div>
                      <strong>10+</strong>
                      <span>Proje</span>
                    </div>
                    <div>
                      <strong>99</strong>
                      <span>Performans</span>
                    </div>
                    <div>
                      <strong>2+ Yıl</strong>
                      <span>Deneyim</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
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
