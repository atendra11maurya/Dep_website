import { useState } from 'react'

const teamMembers = [
  {
    id: 1,
    name: 'Krishna Katyal',
    role: 'President',
    category: 'council',
    initials: 'KK',
    colorGradient: 'linear-gradient(135deg, #0284c7, #00b4d8)',
    bio: 'Leading vision, department initiatives, and campus tech ecosystem growth.',
    linkedin: 'https://www.linkedin.com/company/113744151/',
    instagram: 'https://www.instagram.com/algoverse_mlnc/',
  },
  {
    id: 2,
    name: 'Atendra Maurya',
    role: 'Vice President',
    category: 'council',
    initials: 'AM',
    colorGradient: 'linear-gradient(135deg, #00b4d8, #10b981)',
    bio: 'Overseeing operations, student engagement, and technical project mentorship.',
    linkedin: 'https://www.linkedin.com/company/113744151/',
    instagram: 'https://www.instagram.com/algoverse_mlnc/',
  },
  {
    id: 3,
    name: 'Nitin Chauhan',
    role: 'Secretary',
    category: 'council',
    initials: 'NC',
    colorGradient: 'linear-gradient(135deg, #10b981, #059669)',
    bio: 'Managing society communications, administration, and inter-college relations.',
    linkedin: 'https://www.linkedin.com/company/113744151/',
    instagram: 'https://www.instagram.com/algoverse_mlnc/',
  },
  {
    id: 4,
    name: 'Neha Singhal',
    role: 'Treasurer',
    category: 'council',
    initials: 'NS',
    colorGradient: 'linear-gradient(135deg, #059669, #0284c7)',
    bio: 'Directing financial planning, event budgeting, and sponsorship management.',
    linkedin: 'https://www.linkedin.com/company/113744151/',
    instagram: 'https://www.instagram.com/algoverse_mlnc/',
  },
  {
    id: 5,
    name: 'Vinay Yadav',
    role: 'PR Head',
    category: 'heads',
    initials: 'VY',
    colorGradient: 'linear-gradient(135deg, #0284c7, #0096c7)',
    bio: 'Directing public relations, external outreach, and media presence.',
    linkedin: 'https://www.linkedin.com/company/113744151/',
    instagram: 'https://www.instagram.com/algoverse_mlnc/',
  },
  {
    id: 6,
    name: 'Ankit Gautam',
    role: 'RnC Head',
    category: 'heads',
    initials: 'AG',
    colorGradient: 'linear-gradient(135deg, #0096c7, #10b981)',
    bio: 'Leading research, resource curation, and technical coordination.',
    linkedin: 'https://www.linkedin.com/company/113744151/',
    instagram: 'https://www.instagram.com/algoverse_mlnc/',
  },
  {
    id: 7,
    name: 'Yuvraj Athwal',
    role: 'Social Media Head',
    category: 'heads',
    initials: 'YA',
    colorGradient: 'linear-gradient(135deg, #10b981, #00b4d8)',
    bio: 'Managing digital channels, social media strategies, and online branding.',
    linkedin: 'https://www.linkedin.com/company/113744151/',
    instagram: 'https://www.instagram.com/algoverse_mlnc/',
  },
  {
    id: 8,
    name: 'Rishabh Sahu',
    role: 'Event Head',
    category: 'heads',
    initials: 'RS',
    colorGradient: 'linear-gradient(135deg, #00b4d8, #0284c7)',
    bio: 'Spearheading event planning, workshop logistics, and execution.',
    linkedin: 'https://www.linkedin.com/company/113744151/',
    instagram: 'https://www.instagram.com/algoverse_mlnc/',
  },
  {
    id: 9,
    name: 'Sahil Prajapati',
    role: 'Executive',
    category: 'executives',
    initials: 'SP',
    colorGradient: 'linear-gradient(135deg, #0369a1, #0d9488)',
    bio: 'Core executive member driving society operations and project execution.',
    linkedin: 'https://www.linkedin.com/company/113744151/',
    instagram: 'https://www.instagram.com/algoverse_mlnc/',
  },
  {
    id: 10,
    name: 'Soumya Jaiswal',
    role: 'Executive',
    category: 'executives',
    initials: 'SJ',
    colorGradient: 'linear-gradient(135deg, #059669, #10b981)',
    bio: 'Core executive member handling student outreach and event coordination.',
    linkedin: 'https://www.linkedin.com/company/113744151/',
    instagram: 'https://www.instagram.com/algoverse_mlnc/',
  },
  {
    id: 11,
    name: 'Shailesh Tiwari',
    role: 'Executive',
    category: 'executives',
    initials: 'ST',
    colorGradient: 'linear-gradient(135deg, #06b6d4, #0284c7)',
    bio: 'Core executive member contributing to logistics and technical initiatives.',
    linkedin: 'https://www.linkedin.com/company/113744151/',
    instagram: 'https://www.instagram.com/algoverse_mlnc/',
  },
  {
    id: 12,
    name: 'Kanishka',
    role: 'Executive',
    category: 'executives',
    initials: 'K',
    colorGradient: 'linear-gradient(135deg, #2563eb, #0d9488)',
    bio: 'Core executive member supporting design, media, and event management.',
    linkedin: 'https://www.linkedin.com/company/113744151/',
    instagram: 'https://www.instagram.com/algoverse_mlnc/',
  },
  {
    id: 13,
    name: 'Sonam Bhardwaj',
    role: 'Executive',
    category: 'executives',
    initials: 'SB',
    colorGradient: 'linear-gradient(135deg, #0d9488, #00b4d8)',
    bio: 'Core executive member assisting in departmental activities and administration.',
    linkedin: 'https://www.linkedin.com/company/113744151/',
    instagram: 'https://www.instagram.com/algoverse_mlnc/',
  },
]

export default function TeamPage({ onBack, onOpenJoin }) {
  const [filter, setFilter] = useState('all')

  const filteredMembers = filter === 'all'
    ? teamMembers
    : teamMembers.filter(m => m.category === filter)

  return (
    <div className="team-page">
      <header className="team-hero glass">
        <button className="pill glass back-btn" onClick={onBack}>
          ← Back to Home
        </button>
        <div className="team-hero-content">
          <p className="eyebrow">Executive Team · 2025–26</p>
          <h1>Meet the humans <em>behind</em> the code.</h1>
          <p className="intro">
            A passionate group of student developers, designers, organizers, and leaders shaping the Computer Science Society at MLNC.
          </p>
        </div>

        <div className="team-filter-bar">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Members ({teamMembers.length})
          </button>
          <button
            className={`filter-btn ${filter === 'council' ? 'active' : ''}`}
            onClick={() => setFilter('council')}
          >
            Core Members (4)
          </button>
          <button
            className={`filter-btn ${filter === 'heads' ? 'active' : ''}`}
            onClick={() => setFilter('heads')}
          >
            Department Heads (4)
          </button>
          <button
            className={`filter-btn ${filter === 'executives' ? 'active' : ''}`}
            onClick={() => setFilter('executives')}
          >
            Executives (5)
          </button>
        </div>
      </header>

      <section className="team-grid">
        {filteredMembers.map((member) => (
          <div key={member.id} className="team-card glass">
            <div className="team-card-top">
              <div
                className="member-avatar"
                style={{ background: member.colorGradient }}
              >
                {member.initials}
              </div>
              <span className="member-role-badge">{member.role}</span>
            </div>

            <div className="team-card-body">
              <h3>{member.name}</h3>
              <p>{member.bio}</p>
            </div>

            <div className="team-card-footer">
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn linkedin-btn"
                title="LinkedIn Profile"
              >
                LinkedIn ↗
              </a>
              <a
                href={member.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn instagram-card-btn"
                title="Instagram Profile"
              >
                Instagram ↗
              </a>
            </div>
          </div>
        ))}
      </section>

      <section className="team-cta-banner glass">
        <div>
          <p className="eyebrow">Want to join us?</p>
          <h2>Build the next generation of Algoverse.</h2>
          <p className="intro" style={{ marginTop: '8px' }}>
            Registrations for executive team positions and core sub-committees open every academic term.
          </p>
        </div>
        <button className="pill primary" onClick={onOpenJoin}>
          Join the Team ↗
        </button>
      </section>
    </div>
  )
}
