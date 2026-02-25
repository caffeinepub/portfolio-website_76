interface ExperienceItem {
  title: string;
  org: string;
  dates: string;
  description: string;
  tags: string[];
  icon: string;
}

const experiences: ExperienceItem[] = [
  {
    title: 'ESG Dashboard Platform',
    org: 'EcoMetrics Ltd.',
    dates: '2024 – Present',
    description:
      'Architected and deployed a real-time ESG analytics platform integrating 12 data sources. Enabled automated CSRD-compliant reporting for Fortune 500 clients, reducing manual effort by 60%.',
    tags: ['Power BI', 'Python', 'Azure', 'ESG'],
    icon: '🌱',
  },
  {
    title: 'Carbon Footprint Predictor',
    org: 'MSc Research Project',
    dates: '2023 – 2024',
    description:
      'Developed a machine learning model using satellite imagery and IoT sensor data to predict corporate carbon emissions with 87% accuracy. Published findings in a peer-reviewed journal.',
    tags: ['Python', 'ML', 'Satellite Data', 'Research'],
    icon: '🛰️',
  },
  {
    title: 'Risk Analytics Engine',
    org: 'DataVision Consulting',
    dates: '2023 – 2024',
    description:
      'Built a predictive risk scoring engine for financial clients using ensemble ML models. Improved risk detection accuracy by 35% compared to legacy rule-based systems.',
    tags: ['Scikit-learn', 'SQL', 'Tableau', 'Finance'],
    icon: '📊',
  },
  {
    title: 'Supply Chain Optimisation',
    org: 'DataVision Consulting',
    dates: '2023',
    description:
      'Analysed supply chain data for a retail client to identify bottlenecks and inefficiencies. Delivered insights that reduced logistics costs by 22% over 6 months.',
    tags: ['SQL', 'Python', 'Excel', 'Logistics'],
    icon: '🔗',
  },
  {
    title: 'Student Data Society',
    org: 'University of Technology',
    dates: '2021 – 2023',
    description:
      'Co-founded and led a 120-member data science society. Organised workshops, hackathons, and industry speaker events. Mentored 30+ junior students in data skills.',
    tags: ['Leadership', 'Community', 'Mentoring'],
    icon: '🎓',
  },
  {
    title: 'Open Source Contributions',
    org: 'GitHub Community',
    dates: '2022 – Present',
    description:
      'Active contributor to open-source data tools. Contributed to pandas documentation, built a popular ESG data scraper library with 500+ GitHub stars.',
    tags: ['Open Source', 'Python', 'GitHub'],
    icon: '💻',
  },
];

export default function ExperienceSection() {
  return (
    <section className="page-section">
      <h2 className="section-title gradient-text">Experience</h2>
      <p className="section-subtitle">
        Projects, roles, and contributions that define my journey
      </p>
      <div className="cards-grid">
        {experiences.map((exp) => (
          <div key={exp.title} className="interactive-card">
            <div className="card-top-bar" aria-hidden="true" />
            <div className="card-icon">{exp.icon}</div>
            <h3 className="card-title">{exp.title}</h3>
            <div className="card-meta">
              <span className="card-org">{exp.org}</span>
              <span className="card-date">{exp.dates}</span>
            </div>
            <p className="card-desc">{exp.description}</p>
            <div className="card-tags">
              {exp.tags.map((tag) => (
                <span key={tag} className="card-tag">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
