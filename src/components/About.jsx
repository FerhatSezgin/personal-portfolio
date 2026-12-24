import { motion } from 'framer-motion';
import { FaDownload, FaMapMarkerAlt } from 'react-icons/fa';
import { personalInfo, stats, techStack, experiences, education } from '../data/portfolioData';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section section-bordered about-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">HAKKIMDA</span>
            <h2 className="section-heading">Kısaca Ben</h2>
          </div>
          {personalInfo.resumeUrl && (
            <a
              href={personalInfo.resumeUrl}
              download
              className="section-link"
            >
              <FaDownload />
              <span>CV İndir</span>
            </a>
          )}
        </div>

        <div className="about-layout">
          <motion.div
            className="about-profile-col"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
          >
            <div className="about-avatar-card">
              <img
                src={personalInfo.avatar}
                alt={personalInfo.name}
                className="about-avatar-img"
              />
              <div className="about-avatar-caption">
                <strong>{personalInfo.name}</strong>
                <span>
                  <FaMapMarkerAlt /> {personalInfo.location}
                </span>
              </div>
            </div>

            <div className="about-stats-grid">
              {stats.map((stat) => (
                <div key={stat.label} className="about-stat-item">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="about-details-col"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <p className="about-lead">{personalInfo.bio}</p>

            <div className="about-block">
              <span className="about-sub-label">KULLANDIĞIM TEKNOLOJİLER</span>
              <div className="tech-pill-list">
                {techStack.map((tech) => (
                  <span key={tech} className="tech-pill">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="about-block">
              <span className="about-sub-label">DENEYİM</span>
              <div className="experience-list">
                {experiences.map((exp) => (
                  <div key={exp.id} className="experience-row">
                    <div className="experience-meta">
                      <span className="experience-duration">{exp.duration}</span>
                    </div>
                    <div className="experience-body">
                      <h3 className="experience-role">
                        {exp.position} <span className="experience-company">· {exp.company}</span>
                      </h3>
                      <p className="experience-desc">{exp.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-block">
              <span className="about-sub-label">EĞİTİM</span>
              <div className="experience-list">
                {education.map((edu) => (
                  <div key={edu.id} className="experience-row">
                    <div className="experience-meta">
                      <span className="experience-duration">{edu.duration}</span>
                    </div>
                    <div className="experience-body">
                      <h3 className="experience-role">
                        {edu.degree} <span className="experience-company">· {edu.school}</span>
                      </h3>
                      <p className="experience-desc">{edu.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
