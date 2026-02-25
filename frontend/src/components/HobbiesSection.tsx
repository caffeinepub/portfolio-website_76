interface Hobby {
  icon: string;
  name: string;
  description: string;
}

const hobbies: Hobby[] = [
  {
    icon: '🏃',
    name: 'Trail Running',
    description:
      'Exploring mountain trails and pushing personal limits. Completed 3 half-marathons and training for my first full marathon.',
  },
  {
    icon: '📸',
    name: 'Photography',
    description:
      'Capturing landscapes and urban geometry. Passionate about long-exposure night photography and astrophotography.',
  },
  {
    icon: '♟️',
    name: 'Chess',
    description:
      'Competitive online player with an Elo rating of 1800+. Love the strategic depth and parallels with data problem-solving.',
  },
  {
    icon: '🎸',
    name: 'Guitar',
    description:
      'Self-taught guitarist for 8 years. Enjoy fingerpicking acoustic pieces and composing original ambient music.',
  },
  {
    icon: '🌍',
    name: 'Sustainable Travel',
    description:
      'Exploring cultures while minimising environmental impact. Visited 24 countries using low-carbon transport methods.',
  },
  {
    icon: '📚',
    name: 'Reading',
    description:
      'Avid reader of non-fiction, data science literature, and climate science. Currently reading "The Ministry for the Future".',
  },
  {
    icon: '🧘',
    name: 'Meditation',
    description:
      'Daily mindfulness practice for mental clarity and focus. Completed a 10-day Vipassana silent retreat in 2023.',
  },
  {
    icon: '🍳',
    name: 'Cooking',
    description:
      'Experimenting with plant-based cuisine and fermentation. Hosting monthly dinner parties for friends and colleagues.',
  },
];

export default function HobbiesSection() {
  return (
    <section className="page-section">
      <h2 className="section-title gradient-text">Hobbies & Activities</h2>
      <p className="section-subtitle">
        Life beyond the data — passions that fuel creativity and balance
      </p>
      <div className="cards-grid">
        {hobbies.map((hobby) => (
          <div key={hobby.name} className="interactive-card hobby-card">
            <div className="card-top-bar" aria-hidden="true" />
            <div className="hobby-icon">{hobby.icon}</div>
            <h3 className="card-title">{hobby.name}</h3>
            <p className="card-desc">{hobby.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
