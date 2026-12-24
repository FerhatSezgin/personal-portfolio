import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowRight, FaTimes, FaCheck } from 'react-icons/fa';
import { services } from '../data/portfolioData';
import './Services.css';

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    if (selectedService) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedService]);

  return (
    <section id="services" className="section section-bordered services-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">HİZMETLER</span>
            <h2 className="section-heading">Neler Yapıyorum</h2>
          </div>
          <a href="#contact" className="section-link">
            <span>Proje konuşalım</span>
            <FaArrowRight />
          </a>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.article
              key={service.id}
              className="service-cell"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <span className="service-number">{service.number}</span>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
              <button
                type="button"
                className="service-more-btn"
                onClick={() => setSelectedService(service)}
              >
                <span>DETAYLI BİLGİ</span>
                <FaArrowRight />
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedService && (
          <motion.div
            className="service-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              className="service-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="service-modal-header">
                <span className="service-number">{selectedService.number}</span>
                <button
                  type="button"
                  className="service-modal-close"
                  onClick={() => setSelectedService(null)}
                  aria-label="Kapat"
                >
                  <FaTimes />
                </button>
              </div>
              <h3 id="service-modal-title" className="service-modal-title">
                {selectedService.title}
              </h3>
              <p className="service-modal-desc">{selectedService.description}</p>
              <ul className="service-modal-list">
                {selectedService.highlights.map((item) => (
                  <li key={item}>
                    <FaCheck className="service-check-icon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="service-modal-footer">
                <a
                  href="#contact"
                  className="btn-pill btn-pill-dark"
                  onClick={() => setSelectedService(null)}
                >
                  <span>Teklif / Bilgi Al</span>
                  <FaArrowRight />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Services;

