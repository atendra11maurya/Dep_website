import { useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import TeamPage from './TeamPage'
import EventsPage from './EventsPage'
import SpeakerPage from './SpeakerPage'

const modalContent = {
  join: {
    eyebrow: 'You’re invited',
    title: 'Join Algoverse.',
    text: 'Drop your society registration link, form, or contact here. The button is ready to connect to it.',
  },
  event: {
    eyebrow: 'Events',
    title: 'Dates, incoming.',
    text: 'Add your next workshop, hackathon, speaker session or competition here. The layout is designed to make one featured event feel important.',
  },
  projects: {
    eyebrow: 'Build',
    title: 'Make things that matter.',
    text: 'This can become a projects gallery, GitHub showcase, or an idea submission page.',
  },
  community: {
    eyebrow: 'Connect',
    title: 'Find your loop.',
    text: 'Use this space for Discord, WhatsApp, mentorship, or member stories.',
  },
  team: {
    eyebrow: 'Executive team · 2025–26',
    title: 'Built by students.',
    text: 'President Krishna Katyal · Vice President Atendra Maurya · Secretary Nitin Chauhan · Treasurer Neha Singhal, with a brilliant executive team.',
  },
  instagram: {
    eyebrow: 'Instagram',
    title: '@algoverse_mlnc',
    text: 'Follow us on Instagram to stay updated with our latest events, announcements, and departmental activities.',
    url: 'https://www.instagram.com/algoverse_mlnc/',
    buttonText: 'Visit Instagram ↗',
  },
  linkedin: {
    eyebrow: 'LinkedIn',
    title: 'Algoverse MLNC',
    text: 'Connect with us on LinkedIn for professional networking, official announcements, career opportunities, and updates.',
    url: 'https://www.linkedin.com/company/113744151/',
    buttonText: 'Visit LinkedIn ↗',
  },
}

function Dialog({ name, customData, onClose }) {
  const content = customData || modalContent[name]
  if (!content) return null

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="modal glass"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <p className="eyebrow">{content.eyebrow}</p>
        <h2 id="dialog-title">{content.title}</h2>
        <p>{content.text}</p>
        <div className="modal-row">
          {content.url && (
            <a
              className={`pill ${name === 'linkedin' ? 'linkedin' : name === 'instagram' ? 'instagram' : 'primary'}`}
              href={content.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {content.buttonText || 'Open ↗'}
            </a>
          )}
          <button className={content.url ? "pill glass" : "pill primary"} onClick={onClose}>Close</button>
        </div>
      </section>
    </div>
  )
}

function App() {
  const [activeDialog, setActiveDialog] = useState(null)
  const [customDialogData, setCustomDialogData] = useState(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const getInitialView = () => {
    if (window.location.hash === '#team') return 'team'
    if (window.location.hash === '#events') return 'events'
    if (window.location.hash === '#speaker') return 'speaker'
    return 'home'
  }

  const [view, setView] = useState(getInitialView)

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#team') {
        setView('team')
      } else if (window.location.hash === '#events') {
        setView('events')
      } else if (window.location.hash === '#speaker') {
        setView('speaker')
      } else {
        setView('home')
      }
      setIsMenuOpen(false)
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const navigateTo = (newView, hash = '') => {
    setView(newView)
    window.location.hash = hash
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setIsMenuOpen(false)
  }

  const openDialog = (name, customData = null) => {
    setCustomDialogData(customData)
    setActiveDialog(name)
    setIsMenuOpen(false)
  }

  return (
    <div className="shell min-h-screen">
      <nav className="glass navbar">
        <a className="brand" href="#top" onClick={(e) => { e.preventDefault(); navigateTo('home', ''); }}>
          <img src="/logo.png" alt="Algoverse Logo" className="brand-logo" />
          <span className="brand-text">alg<span className="brand-accent">o</span>verse</span>
        </a>
        <div className="nav-links">
          <button className={`pill ${view === 'home' ? 'primary' : 'glass'}`} onClick={() => navigateTo('home', '')}>Home</button>
          <button className={`pill ${view === 'events' || view === 'speaker' ? 'primary' : 'glass'}`} onClick={() => navigateTo('events', 'events')}>Events</button>
          <button className={`pill ${view === 'team' ? 'primary' : 'glass'}`} onClick={() => navigateTo('team', 'team')}>Team</button>
          <button className="pill primary cta focus:outline-none focus:ring-2 focus:ring-emerald-500" onClick={() => openDialog('join')}>Join the loop ↗</button>
        </div>
        <button
          className="hamburger-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation menu"
        >
          <span className={`hamburger-bar ${isMenuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-bar ${isMenuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-bar ${isMenuOpen ? 'open' : ''}`}></span>
        </button>
        <div className={`nav-menu-drawer glass ${isMenuOpen ? 'open' : ''}`}>
          <button className={`pill ${view === 'home' ? 'primary' : 'glass'}`} onClick={() => navigateTo('home', '')}>Home</button>
          <button className={`pill ${view === 'events' || view === 'speaker' ? 'primary' : 'glass'}`} onClick={() => navigateTo('events', 'events')}>Events</button>
          <button className={`pill ${view === 'team' ? 'primary' : 'glass'}`} onClick={() => navigateTo('team', 'team')}>Team</button>
          <button className="pill primary cta focus:outline-none focus:ring-2 focus:ring-emerald-500" onClick={() => openDialog('join')}>Join the loop ↗</button>
        </div>
      </nav>

      {view === 'team' ? (
        <TeamPage
          onBack={() => navigateTo('home', '')}
          onOpenJoin={() => openDialog('join')}
        />
      ) : view === 'events' ? (
        <EventsPage
          onBack={() => navigateTo('home', '')}
          onOpenSpeaker={() => navigateTo('speaker', 'speaker')}
          onOpenRegister={(eventTitle) => openDialog('custom', {
            eyebrow: 'Event Registration',
            title: eventTitle || 'Register for Event',
            text: `Fill out your student details to register for ${eventTitle || 'this event'}. Connect your registration form or link here.`,
          })}
        />
      ) : view === 'speaker' ? (
        <SpeakerPage
          onBack={() => navigateTo('events', 'events')}
          onOpenRegister={(eventTitle) => openDialog('custom', {
            eyebrow: 'Speaker Session Details',
            title: eventTitle || 'Dr. Ranjana J Keynote',
            text: 'Connect your society form or contact for event registration and keynote resources.',
          })}
        />
      ) : (
        <main id="top">
          <section className="hero glass">
            <p className="eyebrow">Computer Science Departmental Society · MLNC</p>
            <h1>Code the <em>next</em> universe.</h1>
            <p className="intro">Algoverse is a student community for people who build, experiment, compete and connect. One department. Infinite possibilities.</p>
            <div className="hero-actions">
              <button className="pill primary focus:outline-none focus:ring-2 focus:ring-emerald-500" onClick={() => openDialog('join')}>Become a member ↗</button>
              <button className="pill glass" onClick={() => navigateTo('events', 'events')}>Explore events ↓</button>
            </div>
          </section>

          <section className="content-grid" id="events">
            <button className="tile events glass focus:outline-none focus:ring-2 focus:ring-emerald-500" onClick={() => navigateTo('events', 'events')}>
              <div><span className="icon">✦</span><h2>What’s next</h2><p>Small rooms. Big ideas. Keep an eye on the signal.</p></div>
              <div className="event-card"><span className="event-date">PAST HIGHLIGHT · 2025–26</span><b>Fest 2025–26</b><p>Annual departmental tech fest, guest keynotes, competitions and community sessions — designed by students, for students.</p></div>
            </button>
            <button className="tile glass focus:outline-none focus:ring-2 focus:ring-emerald-500" onClick={() => openDialog('projects')}><span className="icon">⌘</span><div><h2>Build</h2><p>Projects that leave the classroom.</p></div></button>
            <button className="tile glass focus:outline-none focus:ring-2 focus:ring-emerald-500" onClick={() => openDialog('community')}><span className="icon">◌</span><div><h2>Connect</h2><p>Find your people in tech.</p></div></button>
            <button className="tile team glass focus:outline-none focus:ring-2 focus:ring-emerald-500" id="team" onClick={() => navigateTo('team', 'team')}>
              <div><p className="eyebrow">The 2025–26 team</p><h2>Meet the humans behind the code.</h2></div>
              <div className="avatars"><span>AK</span><span>AM</span><span>NC</span><span>NS</span><span>+9</span></div>
            </button>
          </section>

          <section className="wide glass">
            <div><p className="eyebrow">One campus, many rabbit holes</p><h2>From first hello to first shipped project.</h2></div>
            <div className="wide-actions">
              <button className="pill instagram" onClick={() => openDialog('instagram')}>Follow on Instagram ↗</button>
              <button className="pill linkedin" onClick={() => openDialog('linkedin')}>Connect on LinkedIn ↗</button>
            </div>
          </section>
        </main>
      )}

      <footer><span>© 2026 ALGOVERSE · MLNC</span><span>CODE · BUILD · CONNECT</span></footer>
      {activeDialog && <Dialog name={activeDialog} customData={customDialogData} onClose={() => setActiveDialog(null)} />}
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
