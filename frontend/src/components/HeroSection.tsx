import { type Section } from '../App';

interface HeroSectionProps {
  onNavigate: (section: Section) => void;
}

const ctaButtons: { label: string; section: Section; primary: boolean }[] = [
  { label: '📄 View My CV', section: 'cv', primary: true },
  { label: '💼 Experience', section: 'experience', primary: false },
  { label: '🎯 Hobbies', section: 'hobbies', primary: false },
  { label: '✉️ Contact Me', section: 'contact', primary: true },
  { label: '🌐 Socials', section: 'socials', primary: false },
];

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section className="hero-section">
      <div
        className="hero-bg-image"
        style={{ backgroundImage: 'url(/assets/generated/hero-bg.dim_1920x1080.png)' }}
        aria-hidden="true"
      />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-content">
        <div className="hero-avatar-wrapper">
          <img
            src="/assets/generated/avatar-placeholder.dim_400x400.png"
            alt="Profile"
            className="hero-avatar"
          />
        </div>

        <div className="hero-badge">👋 Welcome to my portfolio</div>

        <h1 className="hero-title">
          Hi, I'm a{' '}
          <span className="gradient-text">Data Analyst</span>
        </h1>

        <p className="hero-subtitle">
          Passionate about ESG analytics, data-driven insights, and continuous learning.
          <br />
          Turning complex data into meaningful stories.
        </p>

        <div className="hero-cta-grid">
          {ctaButtons.map(({ label, section, primary }) => (
            <button
              key={section}
              className={`cta-btn ${primary ? 'cta-btn-primary' : 'cta-btn-secondary'}`}
              onClick={() => onNavigate(section)}
            >
              <span className="btn-shine" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>

        <div className="hero-scroll-hint">
          <span className="scroll-dot" />
          <span className="scroll-dot" />
          <span className="scroll-dot" />
        </div>
      </div>
    </section>
  );
}
