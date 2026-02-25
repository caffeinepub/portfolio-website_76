import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { type Section } from '../App';

interface NavigationProps {
  activeSection: Section;
  onNavigate: (section: Section) => void;
}

const navLinks: { label: string; section: Section }[] = [
  { label: 'Home', section: 'home' },
  { label: 'CV', section: 'cv' },
  { label: 'Experience', section: 'experience' },
  { label: 'Hobbies', section: 'hobbies' },
  { label: 'Contact', section: 'contact' },
  { label: 'Socials', section: 'socials' },
];

export default function Navigation({ activeSection, onNavigate }: NavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (section: Section) => {
    onNavigate(section);
    setMobileOpen(false);
  };

  return (
    <header className="nav-header">
      <nav className="nav-inner">
        <button
          className="nav-logo"
          onClick={() => handleNav('home')}
          aria-label="Go to home"
        >
          &lt;Portfolio /&gt;
        </button>

        {/* Desktop nav */}
        <ul className="nav-links-list">
          {navLinks.map(({ label, section }) => (
            <li key={section}>
              <button
                className={`nav-link ${activeSection === section ? 'nav-link-active' : ''}`}
                onClick={() => handleNav(section)}
              >
                {label}
                <span className="nav-underline" />
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="nav-hamburger"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="nav-mobile-menu">
          {navLinks.map(({ label, section }) => (
            <button
              key={section}
              className={`nav-mobile-link ${activeSection === section ? 'nav-link-active' : ''}`}
              onClick={() => handleNav(section)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
