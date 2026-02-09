import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaCode, FaRocket, FaUsers, FaStar, FaMapMarkerAlt, FaEnvelope, FaBriefcase, FaReact, FaNodeJs } from 'react-icons/fa';
import { personalInfo, stats } from '../data/portfolioData';
import './About.css';

const iconMap = {
  0: FaCode,
  1: FaRocket,
  2: FaUsers,
  3: FaStar,
};

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="about section">
      <div className="container" ref={ref}>
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2>Hakkımda</h2>
          <p>Kim olduğumu ve neler yaptığımı öğrenin</p>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-image-container"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="about-image">
              {personalInfo.avatar ? (
                <img src={personalInfo.avatar} alt={personalInfo.name} className="profile-photo" />
              ) : (
                <div className="image-placeholder">
                  <FaCode className="placeholder-icon" />
                </div>
              )}
              <div className="image-border"></div>
              <div className="floating-badge badge-1">
                <FaReact className="badge-icon" /> React
              </div>
              <div className="floating-badge badge-2">
                <FaNodeJs className="badge-icon" /> Node.js
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3>
              Yazılım tutkunu bir <span className="gradient-text">geliştirici</span>
            </h3>
            <p>{personalInfo.bio}</p>
            <p>
              Modern web teknolojilerini kullanarak etkileyici ve kullanıcı dostu 
              uygulamalar geliştiriyorum. Her projede en iyi uygulamaları takip 
              ederek temiz ve sürdürülebilir kod yazmaya özen gösteriyorum.
            </p>

            <div className="about-highlights">
              <div className="highlight-item">
                <FaMapMarkerAlt className="highlight-icon" />
                <span>{personalInfo.location}</span>
              </div>
              <div className="highlight-item">
                <FaEnvelope className="highlight-icon" />
                <span>{personalInfo.email}</span>
              </div>
              <div className="highlight-item">
                <FaBriefcase className="highlight-icon" />
                <span>Freelance için uygun</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="stats-grid"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {stats.map((stat, index) => {
            const Icon = iconMap[index] || FaStar;
            return (
              <motion.div
                key={stat.label}
                className="stat-card"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="stat-icon">
                  <Icon />
                </div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
