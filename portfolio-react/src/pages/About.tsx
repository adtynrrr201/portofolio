import profile from '../data/profile'
import skills from '../data/skills'
import experience from '../data/experience'

export default function About() {
  return (
    <section className="section">
      <div className="container" style={{ gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
        <div>
          <h1 className="title">About</h1>
          <p className="prose mt-2">{profile.bio}</p>
          <h2 className="subtitle mt-4">Skills</h2>
          <div className="tags">
            {skills.map(s => (
              <span key={s.name} className="tag" title={s.level}>
                {s.name}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h2 className="subtitle">Experience</h2>
          <div className="timeline">
            {experience.map(item => (
              <div key={item.id} className="timeline-item">
                <div className="dot" />
                <div className="role">
                  {item.role} · {item.company}
                </div>
                <div className="period">{item.period}</div>
                <p className="prose small">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
