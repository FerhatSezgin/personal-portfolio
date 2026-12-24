import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import { personalInfo, socialLinks } from '../data/portfolioData';
import './Contact.css';

// EmailJS Ayarları
const EMAILJS_SERVICE_ID = 'service_xfq7bce';
const EMAILJS_TEMPLATE_ID = 'template_qg9udeu';
const EMAILJS_PUBLIC_KEY = 'RdKYEu7kvH0tafQwq';

const Contact = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(false);

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );

      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      console.error('E-posta gönderme hatası:', err);
      setError(true);
      setTimeout(() => setError(false), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section section-bordered contact-section">
      <div className="container">
        <div className="contact-layout">
          <motion.div
            className="contact-info-col"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
          >
            <span className="section-eyebrow">İLETİŞİM</span>
            <h2 className="section-heading contact-heading">
              Bir projeniz mi var? Konuşalım.
            </h2>
            <p className="contact-intro">
              Web sitesi, özel uygulama veya iş birliği için formu doldurabilir ya da
              doğrudan e-posta gönderebilirsiniz. En kısa sürede dönüş yapıyorum.
            </p>

            <div className="contact-details-list">
              <a href={`mailto:${personalInfo.email}`} className="contact-detail-row">
                <FaEnvelope className="contact-detail-icon" />
                <div>
                  <span className="contact-detail-label">E-posta</span>
                  <strong className="contact-detail-value">{personalInfo.email}</strong>
                </div>
              </a>

              {personalInfo.phone && (
                <a href={personalInfo.phoneHref} className="contact-detail-row">
                  <FaPhone className="contact-detail-icon" />
                  <div>
                    <span className="contact-detail-label">Telefon / WhatsApp</span>
                    <strong className="contact-detail-value">{personalInfo.phone}</strong>
                  </div>
                </a>
              )}

              <div className="contact-detail-row">
                <FaMapMarkerAlt className="contact-detail-icon" />
                <div>
                  <span className="contact-detail-label">Konum</span>
                  <strong className="contact-detail-value">{personalInfo.location}</strong>
                </div>
              </div>
            </div>

            <div className="contact-social-row">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-pill"
              >
                <FaGithub />
                <span>GitHub</span>
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-pill"
              >
                <FaLinkedin />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          <motion.form
            ref={formRef}
            className="contact-form-card"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <div className="form-field">
              <label htmlFor="name">Ad Soyad</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Adınız Soyadınız"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="email">E-posta</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="ornek@email.com"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="message">Proje veya Mesajınız</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Kısaca projenizden veya ihtiyacınızdan bahsedin..."
                rows="5"
                required
              />
            </div>

            <button
              type="submit"
              className={`btn-pill btn-pill-dark contact-submit-btn ${submitted ? 'is-success' : ''} ${error ? 'is-error' : ''}`}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span>Gönderiliyor...</span>
              ) : submitted ? (
                <span>✓ Mesajınız Gönderildi</span>
              ) : error ? (
                <span>✕ Gönderilemedi, tekrar deneyin</span>
              ) : (
                <>
                  <span>Mesaj Gönder</span>
                  <FaArrowRight />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
