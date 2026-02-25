import { useState, useEffect } from 'react';
import ParticleBackground from './components/ParticleBackground';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import CVSection from './components/CVSection';
import ExperienceSection from './components/ExperienceSection';
import HobbiesSection from './components/HobbiesSection';
import ContactSection from './components/ContactSection';
import SocialsSection from './components/SocialsSection';

export type Section = 'home' | 'cv' | 'experience' | 'hobbies' | 'contact' | 'socials';

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSection]);

  const navigate = (section: Section) => {
    setActiveSection(section);
  };

  return (
    <div className="app-root">
      <ParticleBackground />
      <Navigation activeSection={activeSection} onNavigate={navigate} />
      <main>
        {activeSection === 'home' && <HeroSection onNavigate={navigate} />}
        {activeSection === 'cv' && <CVSection />}
        {activeSection === 'experience' && <ExperienceSection />}
        {activeSection === 'hobbies' && <HobbiesSection />}
        {activeSection === 'contact' && <ContactSection />}
        {activeSection === 'socials' && <SocialsSection />}
      </main>
      <footer className="portfolio-footer">
        <p>
          &copy; {new Date().getFullYear()} My Portfolio. All rights reserved.
        </p>
        <p className="footer-attribution">
          Built with <span className="footer-heart">♥</span> using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname || 'portfolio-website')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
