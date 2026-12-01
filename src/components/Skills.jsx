import skillsData from '../data/skills.json'
import { useScrollReveal } from '../hooks/useScrollReveal'

const marqueeWords = ['Photoshop', 'Illustrator', 'InDesign', 'Figma', 'Lightroom', 'Premiere Pro', 'After Effects', 'WordPress']

export default function Skills() {
  const ref = useScrollReveal()
  const words = [...marqueeWords, ...marqueeWords]

  return (
    <section className="skills section" id="skills" ref={ref}>
      <div className="container">
        <div className="section__head">
          <h2 className="section__title">Compétences</h2>
          <p className="section__label">02 / {skillsData.subtitle}</p>
        </div>
      </div>

      <div className="skills__marquee" aria-hidden="true">
        <div className="skills__track">
          {words.map((w, i) => (
            <span key={i} className={i % 3 === 1 ? 'is-accent' : ''}>{w}</span>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="skills__grid">
          {skillsData.categories.map((cat, i) => (
            <div key={i} className="skills__col">
              <span className="skills__num">0{i + 1}</span>
              <h3 className="skills__category">{cat.name}</h3>
              <ul className="skills__list">
                {cat.skills.map((skill, j) => (
                  <li key={j}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
