import { FaPhone, FaWhatsapp } from 'react-icons/fa';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import Blog from './components/Blog';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { personalInfo } from './data/portfolioData';
import './index.css';
import './App.css';

function App() {
  const whatsappHref = personalInfo.whatsappNumber
    ? `https://wa.me/${personalInfo.whatsappNumber}`
    : '#contact';

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Blog />
        <About />
        <Contact />
      </main>
      <Footer />

      <div className="floating-actions" aria-label="Hızlı iletişim">
        <a
          href={personalInfo.phoneHref || `mailto:${personalInfo.email}`}
          className="floating-btn floating-btn-dark"
          aria-label="Telefon ile ara"
          title={personalInfo.phone || 'İletişime geç'}
        >
          <FaPhone />
        </a>
        <a
          href={whatsappHref}
          target={personalInfo.whatsappNumber ? '_blank' : undefined}
          rel={personalInfo.whatsappNumber ? 'noopener noreferrer' : undefined}
          className="floating-btn floating-btn-whatsapp"
          aria-label="Hızlı iletişim"
          title={personalInfo.whatsappNumber ? 'WhatsApp ile yaz' : 'İletişim formuna git'}
        >
          <FaWhatsapp />
        </a>
      </div>
    </div>
  );
}

export default App;
