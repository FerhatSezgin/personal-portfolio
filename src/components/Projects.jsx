import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaFolder, FaStar, FaCodeBranch } from 'react-icons/fa';
import { socialLinks } from '../data/portfolioData';
import useGithubRepos from '../hooks/useGithubRepos';
import './Projects.css';

// GitHub username'i socialLinks'ten çıkar
const getGithubUsername = () => {
  try {
    const url = new URL(socialLinks.github);
    return url.pathname.split('/').filter(Boolean)[0];
  } catch {
    return 'FerhatSezgin'; // fallback
  }
};

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const username = getGithubUsername();
  const { repos, loading, error } = useGithubRepos(username);

  return (
    <section id="projects" className="projects section">
      <div className="container" ref={ref}>
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2>Projelerim</h2>
          <p>GitHub'daki açık kaynak projelerim</p>
        </motion.div>

        {loading && (
          <div className="projects-loading">
            <div className="loading-spinner"></div>
            <p>Projeler yükleniyor...</p>
          </div>
        )}

        {error && (
          <div className="projects-error">
            <p>⚠️ Projeler yüklenirken hata oluştu</p>
            <span>{error}</span>
          </div>
        )}

        {!loading && !error && repos.length === 0 && (
          <div className="projects-empty">
            <p>Henüz proje bulunamadı</p>
          </div>
        )}

        <div className="projects-grid">
          {repos.map((project, index) => (
            <motion.div
              key={project.id}
              className={`project-card ${project.featured ? 'featured' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="project-image">
                <div className="image-placeholder">
                  <FaFolder className="placeholder-icon" />
                </div>
                <div className="project-overlay">
                  <div className="overlay-links">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="overlay-link"
                        aria-label="GitHub"
                      >
                        <FaGithub />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="overlay-link"
                        aria-label="Live Demo"
                      >
                        <FaExternalLinkAlt />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="project-content">
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  <div className="project-stats">
                    {project.stars > 0 && (
                      <span className="stat">
                        <FaStar /> {project.stars}
                      </span>
                    )}
                    {project.forks > 0 && (
                      <span className="stat">
                        <FaCodeBranch /> {project.forks}
                      </span>
                    )}
                  </div>
                </div>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="projects-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <FaGithub /> Tüm Projeleri Gör
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
