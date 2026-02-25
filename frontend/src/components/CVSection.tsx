export default function CVSection() {
  const skills = [
    'Python', 'SQL', 'Power BI', 'Tableau', 'Excel', 'R',
    'ESG Analytics', 'Data Visualization', 'Machine Learning',
    'Statistical Analysis', 'ETL Pipelines', 'Pandas',
    'NumPy', 'Scikit-learn', 'Git', 'Azure',
  ];

  return (
    <section className="page-section">
      <h2 className="section-title gradient-text">Curriculum Vitae</h2>

      <div className="glass-card cv-card">
        {/* Education */}
        <div className="cv-block cv-block-1">
          <h3 className="cv-block-title">🎓 Education</h3>
          <div className="cv-entry">
            <div className="cv-entry-header">
              <span className="cv-entry-title">BSc Data Science & Analytics</span>
              <span className="cv-entry-date">2019 – 2023</span>
            </div>
            <span className="cv-entry-org">University of Technology</span>
            <p className="cv-entry-desc">
              Graduated with First Class Honours. Specialised in statistical modelling,
              machine learning, and ESG data frameworks. Dissertation on predictive
              carbon footprint modelling using satellite data.
            </p>
          </div>
          <div className="cv-entry">
            <div className="cv-entry-header">
              <span className="cv-entry-title">MSc Environmental Data Analytics</span>
              <span className="cv-entry-date">2023 – 2024</span>
            </div>
            <span className="cv-entry-org">Green Tech Institute</span>
            <p className="cv-entry-desc">
              Focused on ESG reporting standards, sustainability metrics, and
              advanced data pipeline architecture for environmental datasets.
            </p>
          </div>
        </div>

        <div className="cv-divider" />

        {/* Skills */}
        <div className="cv-block cv-block-2">
          <h3 className="cv-block-title">⚡ Skills</h3>
          <div className="skills-grid">
            {skills.map((skill) => (
              <span key={skill} className="skill-badge">{skill}</span>
            ))}
          </div>
        </div>

        <div className="cv-divider" />

        {/* Work History */}
        <div className="cv-block cv-block-3">
          <h3 className="cv-block-title">💼 Work History</h3>
          <div className="cv-entry">
            <div className="cv-entry-header">
              <span className="cv-entry-title">Senior Data Analyst</span>
              <span className="cv-entry-date">2024 – Present</span>
            </div>
            <span className="cv-entry-org">EcoMetrics Ltd.</span>
            <ul className="cv-bullets">
              <li>Built ESG dashboards serving 200+ stakeholders using Power BI</li>
              <li>Reduced data processing time by 40% through automated ETL pipelines</li>
              <li>Led cross-functional team of 5 analysts on sustainability reporting</li>
            </ul>
          </div>
          <div className="cv-entry">
            <div className="cv-entry-header">
              <span className="cv-entry-title">Data Analyst</span>
              <span className="cv-entry-date">2023 – 2024</span>
            </div>
            <span className="cv-entry-org">DataVision Consulting</span>
            <ul className="cv-bullets">
              <li>Developed predictive models for client risk assessment</li>
              <li>Created automated reporting workflows saving 15 hours/week</li>
              <li>Collaborated with clients to define KPIs and data strategies</li>
            </ul>
          </div>
        </div>

        <div className="cv-divider" />

        {/* Certifications */}
        <div className="cv-block cv-block-4">
          <h3 className="cv-block-title">🏆 Certifications</h3>
          <div className="cert-grid">
            {[
              { name: 'Google Data Analytics', issuer: 'Google', year: '2023' },
              { name: 'Microsoft Azure Data Fundamentals', issuer: 'Microsoft', year: '2023' },
              { name: 'ESG Investing Certificate', issuer: 'CFA Institute', year: '2024' },
              { name: 'Tableau Desktop Specialist', issuer: 'Tableau', year: '2024' },
            ].map((cert) => (
              <div key={cert.name} className="cert-card">
                <span className="cert-name">{cert.name}</span>
                <span className="cert-meta">{cert.issuer} · {cert.year}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
