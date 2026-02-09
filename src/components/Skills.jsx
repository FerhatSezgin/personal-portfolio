import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaCode, FaServer, FaTools, FaGraduationCap, FaUsers, FaLightbulb } from 'react-icons/fa';
import { skills } from '../data/portfolioData';
import './Skills.css';

const categories = [
  { id: 'frontend', label: 'Frontend', Icon: FaCode },
  { id: 'backend', label: 'Backend', Icon: FaServer },
  { id: 'tools', label: 'Araçlar', Icon: FaTools },
];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('frontend');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="skills section">
      <div className="container" ref={ref}>
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2>Yeteneklerim</h2>
          <p>Kullandığım teknolojiler ve araçlar</p>
        </motion.div>

        <motion.div
          className="skills-tabs"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map((category) => (
            <button
              key={category.id}
              className={`tab-btn ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              <category.Icon className="tab-icon" />
              {category.label}
            </button>
          ))}
        </motion.div>

        <motion.div
          className="skills-grid"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {skills[activeCategory].map((skill, index) => (
            <motion.div
              key={skill.name}
              className="skill-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <span className="skill-name">{skill.name}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="skills-extra"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="extra-card">
            <div className="extra-icon"><FaGraduationCap /></div>
            <h4>Sürekli Öğrenme</h4>
            <p>Yeni teknolojileri öğrenmeye ve kendimi geliştirmeye devam ediyorum</p>
          </div>
          <div className="extra-card">
            <div className="extra-icon"><FaUsers /></div>
            <h4>Takım Çalışması</h4>
            <p>Agile metodolojiler ile ekip içi iş birliği deneyimim var</p>
          </div>
          <div className="extra-card">
            <div className="extra-icon"><FaLightbulb /></div>
            <h4>Problem Çözme</h4>
            <p>Karmaşık problemlere yaratıcı çözümler üretmeyi seviyorum</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
