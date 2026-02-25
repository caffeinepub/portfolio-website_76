import { useState } from 'react';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactSection() {
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate async submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 1200);
  };

  return (
    <section className="page-section">
      <h2 className="section-title gradient-text">Contact Me</h2>
      <p className="section-subtitle">
        Have a project in mind or just want to say hello? I'd love to hear from you.
      </p>

      <div className="contact-wrapper">
        <div className="contact-info">
          <div className="contact-info-item">
            <span className="contact-info-icon">📍</span>
            <div>
              <span className="contact-info-label">Location</span>
              <span className="contact-info-value">London, United Kingdom</span>
            </div>
          </div>
          <div className="contact-info-item">
            <span className="contact-info-icon">📧</span>
            <div>
              <span className="contact-info-label">Email</span>
              <span className="contact-info-value">hello@myportfolio.com</span>
            </div>
          </div>
          <div className="contact-info-item">
            <span className="contact-info-icon">💼</span>
            <div>
              <span className="contact-info-label">Availability</span>
              <span className="contact-info-value">Open to opportunities</span>
            </div>
          </div>
          <div className="contact-info-item">
            <span className="contact-info-icon">⏱️</span>
            <div>
              <span className="contact-info-label">Response Time</span>
              <span className="contact-info-value">Within 24 hours</span>
            </div>
          </div>
        </div>

        <div className="glass-card contact-form-card">
          {submitted ? (
            <div className="contact-success">
              <div className="success-icon">✅</div>
              <h3 className="success-title">Message Sent!</h3>
              <p className="success-desc">
                Thank you for reaching out. I'll get back to you within 24 hours.
              </p>
              <button
                className="cta-btn cta-btn-primary"
                onClick={() => setSubmitted(false)}
              >
                <span className="btn-shine" aria-hidden="true" />
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="form-input"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="form-input"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className="form-input"
                  placeholder="What's this about?"
                  value={form.subject}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-input form-textarea"
                  placeholder="Tell me about your project or just say hi..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                />
              </div>
              <button
                type="submit"
                className="cta-btn cta-btn-primary form-submit-btn"
                disabled={loading}
              >
                <span className="btn-shine" aria-hidden="true" />
                {loading ? (
                  <span className="btn-loading">
                    <span className="loading-dot" />
                    <span className="loading-dot" />
                    <span className="loading-dot" />
                    Sending...
                  </span>
                ) : (
                  '🚀 Send Message'
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
