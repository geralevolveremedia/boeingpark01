import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import KeyBenefits from './components/KeyBenefits';
import HowItWorks from './components/HowItWorks';
import ServicesComparison from './components/ServicesComparison';
import BookingSystem from './components/BookingSystem';
import Gallery from './components/Gallery';
import About from './components/About';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [currentSection, setCurrentSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        'home',
        'benefits',
        'how-it-works',
        'services',
        'booking',
        'gallery',
        'about',
        'faq',
        'contact',
      ];

      const scrollPosition = window.scrollY + 100;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setCurrentSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 64;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleBookNow = () => {
    handleNavigate('booking');
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation onNavigate={handleNavigate} currentSection={currentSection} />

      <main>
        <section id="home">
          <Hero onBookNow={handleBookNow} />
        </section>

        <section id="benefits">
          <KeyBenefits />
        </section>

        <section id="how-it-works">
          <HowItWorks />
        </section>

        <section id="services">
          <ServicesComparison />
        </section>

        <section id="booking">
          <BookingSystem />
        </section>

        <section id="gallery">
          <Gallery />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="faq">
          <FAQ />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
