import { useEffect, useState } from 'react'
import type { Project as ApiProject } from '../types'
import { ApiService } from '../services/api'

function useProjects() {
  const [data, setData] = useState<ApiProject[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProjects() {
      const response = await ApiService.get<ApiProject[]>('/projects/')
      if (response.error) {
        setError(response.error.message)
        setData([])
      } else {
        setData(response.data?.results || [])
      }
      setLoading(false)
    }
    fetchProjects()
  }, [])

  return { data, error, loading }
}

export default function Projects() {
  const { data: projects, error, loading } = useProjects()

  return (
    <section className="section">
      <h1 className="title">Projects</h1>
      {loading ? (
        <div className="text-center my-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : error ? (
        <div className="alert alert-danger mt-3">{error}</div>
      ) : projects.length === 0 ? (
        <div className="alert alert-info mt-3">No projects found.</div>
      ) : (
        <div className="projects-grid">
          {projects.map(p => (
            <article key={p.id} className="project-card card-hover">
              <img src={p.image} alt={p.title} />
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="tags">
                {p.tags.map(t => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              <div className="actions">
                <a href={p.demo_url} target="_blank" rel="noreferrer" className="btn">
                  Live Demo
                </a>
                <a
                  href={p.repo_url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-primary"
                >
                  Source
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
