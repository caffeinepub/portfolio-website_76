import { SiLinkedin, SiGithub, SiX, SiInstagram, SiYoutube } from 'react-icons/si';
import { Mail } from 'lucide-react';

interface SocialLink {
  name: string;
  icon: React.ReactNode;
  url: string;
  color: string;
  label: string;
}

const socials: SocialLink[] = [
  {
    name: 'LinkedIn',
    icon: <SiLinkedin size={32} />,
    url: 'https://linkedin.com',
    color: '#0077b5',
    label: 'Connect on LinkedIn',
  },
  {
    name: 'GitHub',
    icon: <SiGithub size={32} />,
    url: 'https://github.com',
    color: '#6e40c9',
    label: 'View my code',
  },
  {
    name: 'X / Twitter',
    icon: <SiX size={32} />,
    url: 'https://x.com',
    color: '#1da1f2',
    label: 'Follow on X',
  },
  {
    name: 'Instagram',
    icon: <SiInstagram size={32} />,
    url: 'https://instagram.com',
    color: '#e1306c',
    label: 'See my photos',
  },
  {
    name: 'YouTube',
    icon: <SiYoutube size={32} />,
    url: 'https://youtube.com',
    color: '#ff0000',
    label: 'Watch my content',
  },
  {
    name: 'Email',
    icon: <Mail size={32} />,
    url: 'mailto:hello@myportfolio.com',
    color: '#00f5ff',
    label: 'Send me an email',
  },
];

export default function SocialsSection() {
  return (
    <section className="page-section">
      <h2 className="section-title gradient-text">Find Me Online</h2>
      <p className="section-subtitle">
        Let's connect — I'm always open to new conversations and collaborations
      </p>

      <div className="socials-grid">
        {socials.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="social-card"
            aria-label={social.label}
            style={{ '--social-color': social.color } as React.CSSProperties}
          >
            <div className="social-icon-wrapper">
              {social.icon}
            </div>
            <span className="social-name">{social.name}</span>
            <span className="social-label">{social.label}</span>
          </a>
        ))}
      </div>

      <div className="socials-cta">
        <p className="socials-cta-text">
          Prefer a direct conversation?
        </p>
        <a
          href="mailto:hello@myportfolio.com"
          className="cta-btn cta-btn-primary"
        >
          <span className="btn-shine" aria-hidden="true" />
          📧 Email Me Directly
        </a>
      </div>
    </section>
  );
}
