import { useEffect, useRef } from 'react';

interface Particle {
  id: number;
  left: string;
  top: string;
  size: string;
  delay: string;
  duration: string;
  opacity: number;
}

export default function ParticleBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const particles: Particle[] = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: `${Math.random() * 4 + 2}px`,
      delay: `${Math.random() * 6}s`,
      duration: `${Math.random() * 3 + 4}s`,
      opacity: Math.random() * 0.5 + 0.3,
    }));

    particles.forEach((p) => {
      const el = document.createElement('div');
      el.className = 'particle';
      el.style.left = p.left;
      el.style.top = p.top;
      el.style.width = p.size;
      el.style.height = p.size;
      el.style.animationDelay = p.delay;
      el.style.animationDuration = p.duration;
      el.style.opacity = String(p.opacity);
      container.appendChild(el);
    });

    return () => {
      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
    };
  }, []);

  return <div ref={containerRef} className="particles-container" aria-hidden="true" />;
}
