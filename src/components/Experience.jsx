import experienceData from '../data/experience.json'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Experience() {
  const ref = useScrollReveal()

  return (
    <section className="experience section" id="experience" ref={ref}>
      <div className="container">
        <div className="section__head">
          <h2 className="section__title">Parcours</h2>
          <p className="section__label">04 / {experienceData.subtitle}</p>
        </div>

        <h3 className="experience__group">Expériences</h3>
        <div className="experience__index">
          {experienceData.experiences.map((item, i) => (
            <div key={i} className="experience__row">
              <span className="experience__period">{item.period}</span>
              <div className="experience__main">
                <h4 className="experience__title">
                  {item.title} <span className="experience__type">{item.type}</span>
                </h4>
                <p className="experience__desc">{item.description}</p>
              </div>
              <span className="experience__org">{item.organization}</span>
            </div>
          ))}
        </div>

        <h3 className="experience__group">Formation</h3>
        <div className="experience__index">
          {experienceData.formations.map((item, i) => (
            <div key={i} className="experience__row">
              <span className="experience__period">{item.period}</span>
              <div className="experience__main">
                <h4 className="experience__title">{item.title}</h4>
              </div>
              <span className="experience__org">{item.organization}</span>
            </div>
          ))}
        </div>

        <h3 className="experience__group">Certifications</h3>
        <div className="experience__certs">
          {experienceData.certifications.map((cert, i) => (
            <div key={i} className="experience__cert">
              <span className="experience__cert-title">{cert.title}</span>
              <span className="experience__cert-detail">{cert.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
