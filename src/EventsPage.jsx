import { useState } from 'react'

const festSubEvents = [
  {
    id: 'seminar',
    title: 'Guest Seminar',
    badge: 'KEYNOTE & TALK',
    icon: '🎤',
    description: 'Insightful keynote session by Dr. Ranjana J discussing AI trends, software engineering horizons, and career growth.',
    actionText: 'Know about Speaker ↗',
  },
  {
    id: 'quiz',
    title: 'Tech Quiz',
    badge: 'TRIVIA CONTEST',
    icon: '🧠',
    description: 'Battle of brains testing computer science fundamentals, tech history, coding trivia, and rapid-fire logic puzzles.',
    actionText: 'View Highlights ↗',
  },
  {
    id: 'design',
    title: 'Graphic Designing',
    badge: 'CREATIVE CONTEST',
    icon: '🎨',
    description: 'Showcase your visual artistry! Digital posters, logos, and UI concepts created by students during the live fest.',
    actionText: 'View Designs ↗',
  },
  {
    id: 'reel',
    title: 'Reel Making',
    badge: 'MEDIA CONTEST',
    icon: '🎬',
    description: 'Unleashed video editing creativity! Engaging 60-second Instagram reels capturing fest moments and tech culture.',
    actionText: 'Watch Reels ↗',
  },
  {
    id: 'tambola',
    title: 'Tambola Competition',
    badge: 'FUN & REWARDS',
    icon: '🎟️',
    description: 'The classic housey game with a tech twist! Cash rewards, certificates, and exciting gift hampers awarded to winners.',
    actionText: 'View Winners ↗',
  },
]

export default function EventsPage({ onBack, onOpenRegister, onOpenSpeaker }) {
  const [filter, setFilter] = useState('all')

  return (
    <div className="events-page">
      <header className="events-hero glass">
        <button className="pill glass back-btn" onClick={onBack}>
          ← Back to Home
        </button>
        <div className="events-hero-content">
          <p className="eyebrow">Algoverse Events · 2025–26</p>
          <h1>Where code meets <em>community</em>.</h1>
          <p className="intro">
            Explore our lineup of departmental tech festivals, seminars, creative competitions, and hackathons.
          </p>
        </div>

        <div className="events-filter-bar">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Events
          </button>
          <button
            className={`filter-btn ${filter === 'upcoming' ? 'active' : ''}`}
            onClick={() => setFilter('upcoming')}
          >
            Upcoming Events
          </button>
          <button
            className={`filter-btn ${filter === 'past' ? 'active' : ''}`}
            onClick={() => setFilter('past')}
          >
            Past Events
          </button>
        </div>
      </header>

      {/* Upcoming Empty State if Filtered */}
      {filter === 'upcoming' && (
        <section className="events-cta-banner glass" style={{ marginBottom: '24px' }}>
          <div>
            <p className="eyebrow">Stay Tuned</p>
            <h2>No upcoming events right now.</h2>
            <p className="intro" style={{ marginTop: '8px' }}>
              We are planning the next batch of workshops and hackathons. Follow us on Instagram for instant announcements.
            </p>
          </div>
          <button className="pill instagram" onClick={() => onOpenRegister('Instagram Announcement')}>
            Follow Instagram ↗
          </button>
        </section>
      )}

      {/* Big Tile Section: Fest 2025-26 (Past Event) */}
      {(filter === 'all' || filter === 'past') && (
        <section className="fest-container-card glass">
          <div className="fest-header">
            <div className="fest-header-top">
              <span className="fest-eyebrow-badge">ANNUAL TECH FESTIVAL</span>
              <span className="event-status-pill past">PAST HIGHLIGHT · COMPLETED</span>
            </div>
            <h2>Fest 2025–26</h2>
            <p className="fest-subtitle">
              The flagship annual festival of the Computer Science Department, Motilal Nehru College. Here are the 5 core competitions, keynotes, and events hosted during Fest 2025–26.
            </p>
          </div>

          <div className="fest-sub-rows">
            {festSubEvents.map((item) => (
              <div
                key={item.id}
                className="fest-row-card glass"
                style={item.id === 'seminar' ? { cursor: 'pointer' } : undefined}
                onClick={() => {
                  if (item.id === 'seminar' && onOpenSpeaker) {
                    onOpenSpeaker()
                  }
                }}
              >
                <div className="row-card-content">
                  <span className="row-card-icon">{item.icon}</span>
                  <div className="row-card-info">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>

                <div className="row-card-action">
                  <button
                    className={`pill ${item.id === 'seminar' ? 'primary' : 'glass'} row-action-btn`}
                    onClick={(e) => {
                      e.stopPropagation()
                      if (item.id === 'seminar' && onOpenSpeaker) {
                        onOpenSpeaker()
                      } else {
                        onOpenRegister(`Fest 2025-26: ${item.title}`)
                      }
                    }}
                  >
                    {item.actionText}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Proposal / Host CTA */}
      <section className="events-cta-banner glass">
        <div>
          <p className="eyebrow">Have a session idea?</p>
          <h2>Propose a workshop or speaker session.</h2>
          <p className="intro" style={{ marginTop: '8px' }}>
            Whether you want to lead a peer coding lab, invite an industry speaker, or host a gaming contest, Algoverse helps you make it happen.
          </p>
        </div>
        <button className="pill primary" onClick={() => onOpenRegister('Event Proposal')}>
          Propose an Event ↗
        </button>
      </section>
    </div>
  )
}
