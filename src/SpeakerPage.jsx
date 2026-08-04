import { useState } from 'react'

export default function SpeakerPage({ onBack, onOpenRegister }) {
  const linkedinUrl = 'https://www.linkedin.com/in/ranjana-j-b384a1a8/'

  return (
    <div className="speaker-page">
      <header className="speaker-hero glass">
        <button className="pill glass back-btn" onClick={onBack}>
          ← Back to Events
        </button>

        <div className="speaker-profile-header">
          <div className="speaker-avatar-large">
            <span>RJ</span>
          </div>

          <div className="speaker-title-info">
            <span className="speaker-badge">KEYNOTE SPEAKER · FEST 2025–26</span>
            <h1>Dr. Ranjana J</h1>
            <p className="speaker-role">
              Associate Professor · Department of Computer Science, Sri Venkateswara College, University of Delhi
            </p>
            <div className="speaker-actions">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill linkedin"
              >
                Connect on LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Key Stats Bar */}
      <section className="speaker-stats-grid">
        <div className="stat-card glass">
          <span className="stat-num">10+</span>
          <span className="stat-label">Years of Academic Excellence</span>
        </div>
        <div className="stat-card glass">
          <span className="stat-num">AI</span>
          <span className="stat-label">Core Research Focus</span>
        </div>
        <div className="stat-card glass">
          <span className="stat-num">Sri Venkateswara College</span>
          <span className="stat-label">University of Delhi</span>
        </div>
      </section>

      {/* About & Biography */}
      <section className="speaker-about-card glass">
        <span className="fest-eyebrow-badge">BIOGRAPHY & PROFILE</span>
        <h2>About Dr. Ranjana J</h2>
        <p className="speaker-bio-text">
          Dr. Ranjana J is a distinguished educator, researcher, and Associate Professor in the Department of Computer Science at Sri Venkateswara College, University of Delhi. With over 10 years of dedicated academic mentorship, she has led foundational courses in Artificial Intelligence, Machine Learning, Data Structures, and Software Engineering.
        </p>
        <p className="speaker-bio-text">
          Beyond classroom instruction, Dr. Ranjana J actively guides student technological projects, research initiatives, and departmental events, empowering young computer scientists to bridge academic theory with real-world innovation.
        </p>
      </section>

      {/* Specializations / Areas of Expertise */}
      <section className="speaker-details-single">
        <div className="speaker-detail-box glass">
          <div className="box-header">
            <span className="box-icon">💡</span>
            <h3>Areas of Expertise</h3>
          </div>
          <ul className="expertise-list">
            <li>Artificial Intelligence & Machine Learning</li>
            <li>Data Structures & Algorithmic Complexities</li>
            <li>Database Management & Information Systems</li>
            <li>Academic Research & Project Supervision</li>
            <li>Curriculum Development & Mentorship</li>
          </ul>
        </div>
      </section>

      {/* LinkedIn Profile CTA Banner */}
      <section className="speaker-cta-banner glass">
        <div>
          <p className="eyebrow">LinkedIn Profile</p>
          <h2>Connect with Dr. Ranjana J on LinkedIn.</h2>
          <p className="intro" style={{ marginTop: '8px' }}>
            Follow her professional network, academic publications, and university updates directly on LinkedIn.
          </p>
        </div>
        <a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pill linkedin"
          style={{ padding: '14px 22px', fontSize: '14px' }}
        >
          View LinkedIn Profile ↗
        </a>
      </section>
    </div>
  )
}
