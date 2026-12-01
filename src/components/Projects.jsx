import { useState } from 'react'
import projectsData from '../data/projects.json'
import { useScrollReveal } from '../hooks/useScrollReveal'
import ProjectModal from './ProjectModal'

// Rythme de la grille : une grande carte, deux petites, deux larges, puis petites
const sizes = ['big', '', '', 'wide', 'wide', '', '', '']

export default function Projects() {
  const ref = useScrollReveal()
  const [selected, setSelected] = useState(null)

  return (
    <section className="projects section section--dark" id="projects" ref={ref}>
      <div className="container">
        <div className="section__head">
          <h2 className="section__title">Projets</h2>
          <p className="section__label">03 / {projectsData.subtitle}</p>
        </div>

        <div className="projects__grid">
          {projectsData.items.map((project, i) => {
            const hasContent = project.images?.length > 0 || project.videos?.length > 0
            return (
              <article
                key={project.id}
                className={`projects__card ${sizes[i] ? `projects__card--${sizes[i]}` : ''} ${project.cover ? '' : 'projects__card--text'}`}
                onClick={() => hasContent && setSelected(project)}
                style={{ cursor: hasContent ? 'pointer' : 'default' }}
              >
                {project.cover ? (
                  <img src={project.cover} alt={project.title} loading="lazy" className="projects__img" />
                ) : (
                  <span className="projects__big">{project.title.split(' ')[0]}</span>
                )}
                <div className="projects__top">
                  <span className="projects__pill">{project.category}</span>
                  <span className="projects__num">P/{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="projects__info">
                  <h3 className="projects__title">{project.title}</h3>
                  <p className="projects__description">{project.description}</p>
                  <div className="projects__tags">
                    {project.tags.map((tag, j) => (
                      <span key={j} className="projects__tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            )
          })}
          <a href="#contact" className="projects__card projects__card--text projects__card--cta">
            <span className="projects__big">+</span>
            <div className="projects__top">
              <span className="projects__pill">Contact</span>
            </div>
            <div className="projects__info">
              <h3 className="projects__title">Ton projet ?</h3>
              <p className="projects__description">Parlons-en, je réponds vite.</p>
            </div>
          </a>
        </div>
      </div>

      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  )
}
