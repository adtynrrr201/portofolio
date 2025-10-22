import { Link } from 'react-router-dom'
import profile from '../data/profile'
import skills from '../data/skills'

export default function Home() {
  return (
    <section className="section">
      <div className="container hero-section">
        <div className="hero-content">
          <p className="chip">Open to work</p>
          <h1 className="title hero-title">Hi, I’m {profile.name}</h1>
          <p className="subtitle mt-2">
            {profile.title} · {profile.location}
          </p>
          <p className="prose mt-3">{profile.bio}</p>
          <div className="actions mt-4">
            <Link to="/projects" className="btn">
              View Projects
            </Link>
            <Link to="/contact" className="btn btn-outline-primary">
              Contact Me
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://picsum.photos/seed/profile/600/600"
            alt="Profile"
            style={{ width: '100%', borderRadius: '50%', border: '5px solid var(--card)', boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}
          />
        </div>
      </div>

      <div className="stats-section">
        <div className="stat-item card-hover">
          <strong>{profile.stats.yearsExperience}+</strong>
          <span>Years</span>
        </div>
        <div className="stat-item card-hover">
          <strong>{profile.stats.projects}+</strong>
          <span>Projects</span>
        </div>
        <div className="stat-item card-hover">
          <strong>{profile.stats.clients}+</strong>
          <span>Clients</span>
        </div>
      </div>

      <div className="tags-section">
        {skills.map(s => (
          <span key={s.name} className="tag">
            {s.name}
          </span>
        ))}
      </div>
    </section>
  )
}
