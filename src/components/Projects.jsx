import { motion } from 'framer-motion';
import { FaArrowRight, FaGithub, FaStar, FaCodeBranch, FaExternalLinkAlt } from 'react-icons/fa';
import { featuredProjects, socialLinks } from '../data/portfolioData';
import useGithubRepos from '../hooks/useGithubRepos';
import ScaledIframe from './ScaledIframe';
import './Projects.css';

const Projects = () => {
  const { repos, loading } = useGithubRepos('FerhatSezgin');

  return (
    <section id="projects" className="section section-bordered projects-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">PORTFOLYO</span>
            <h2 className="section-heading">Projeler</h2>
          </div>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="section-link"
          >
            <span>Tüm projeler</span>
            <FaArrowRight />
          </a>
        </div>

        {/* 2-Column Featured Visual Showcase */}
        <div className="featured-projects-grid">
          {featuredProjects.map((project, index) => {
            const href = project.liveUrl || project.githubUrl;
            return (
              <motion.a
                key={project.id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="project-showcase-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                {project.image ? (
                  <div className="project-preview-frame project-preview-image-frame">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="project-preview-img"
                    />
                  </div>
                ) : project.mobileImages && project.mobileImages.length === 3 ? (
                  <div className="project-preview-frame project-preview-mobile-trio">
                    <div className="mobile-trio-stage">
                      <div className="phone-frame phone-frame-side phone-frame-left">
                        <img src={project.mobileImages[0]} alt={`${project.title} ekran 1`} />
                      </div>
                      <div className="phone-frame phone-frame-center">
                        <img src={project.mobileImages[1]} alt={`${project.title} ana ekran`} />
                      </div>
                      <div className="phone-frame phone-frame-side phone-frame-right">
                        <img src={project.mobileImages[2]} alt={`${project.title} ekran 3`} />
                      </div>
                    </div>
                  </div>
                ) : project.mobileImages && project.mobileImages.length === 1 ? (
                  <div className="project-preview-frame project-preview-mobile-single">
                    <div className="mobile-single-info">
                      <span className="mobile-single-badge">{project.mobileBadge}</span>
                      <div className="mobile-single-title">Kurye Saha Paneli</div>
                      <ul className="mobile-single-list">
                        {project.mobileHighlights?.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="phone-frame phone-frame-single">
                      <img src={project.mobileImages[0]} alt={project.title} />
                    </div>
                  </div>
                ) : project.useLivePreview && project.liveUrl ? (
                  <div className="project-preview-frame project-preview-image-frame">
                    <ScaledIframe src={project.liveUrl} title={project.title} />
                  </div>
                ) : (
                  <div className={`project-preview-frame preview-theme-${project.theme}`}>
                    <div className="preview-topbar">
                      <div className="preview-dots">
                        <span />
                        <span />
                        <span />
                      </div>
                      <span className="preview-domain">{project.domain}</span>
                    </div>

                    <div className="preview-canvas">
                      <span className="preview-kicker">{project.mockupTag}</span>
                      <div className="preview-headline">{project.mockupTitle}</div>
                      <div className="preview-metrics">
                        {project.mockupMetrics.map((metric) => (
                          <div key={metric.label} className="preview-metric-pill">
                            <strong>{metric.value}</strong>
                            <span>{metric.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className="project-card-meta">
                  <span className="project-category">{project.category}</span>
                  <h3 className="project-card-title">
                    <span>{project.title}</span>
                    <FaArrowRight className="project-title-arrow" />
                  </h3>
                  <p className="project-card-desc">{project.description}</p>
                  <div className="project-card-tags">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="project-tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Live GitHub Repositories Strip */}
        {!loading && repos.length > 0 && (
          <div className="github-repos-block">
            <div className="github-repos-header">
              <div>
                <span className="section-eyebrow">AÇIK KAYNAK</span>
                <h3 className="github-repos-title">GitHub Repoları</h3>
              </div>
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="github-profile-link"
              >
                <FaGithub />
                <span>@FerhatSezgin</span>
              </a>
            </div>

            <div className="github-repos-grid">
              {repos.slice(0, 6).map((repo) => (
                <a
                  key={repo.id}
                  href={repo.liveUrl || repo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="github-repo-card"
                >
                  <div className="github-repo-top">
                    <span className="github-repo-name">{repo.title}</span>
                    <FaExternalLinkAlt className="github-repo-ext" />
                  </div>
                  <p className="github-repo-desc">{repo.description}</p>
                  <div className="github-repo-footer">
                    {repo.technologies[0] && (
                      <span className="github-repo-lang">{repo.technologies[0]}</span>
                    )}
                    <div className="github-repo-stats">
                      <span>
                        <FaStar /> {repo.stars}
                      </span>
                      <span>
                        <FaCodeBranch /> {repo.forks}
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
