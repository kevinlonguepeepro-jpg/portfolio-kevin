import aboutData from '../data/about.json'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function About() {
  const ref = useScrollReveal()

  return (
    <section className="about section" id="about" ref={ref}>
      <div className="container">
        <div className="section__head">
          <h2 className="section__title">À propos</h2>
          <p className="section__label">01 / Design, photo &amp; communication</p>
        </div>

        <div className="about__grid">
          {aboutData.photo && (
            <div className="about__card">
              <img src={aboutData.photo} alt="Kevin Longuepée" className="about__photo" />
              <dl className="about__id">
                <dt>Nom</dt><dd>K. Longuepée</dd>
                <dt>Diplôme</dt><dd>BUT MMI</dd>
                <dt>Base</dt><dd>Lens / Béthune</dd>
              </dl>
            </div>
          )}

          <div className="about__text">
            {aboutData.bio.map((paragraph, i) => (
              <p key={i} className="about__paragraph">{paragraph}</p>
            ))}
            <div className="about__stats">
              {aboutData.stats.map((stat, i) => (
                <div key={i} className="about__stat">
                  <span className="about__stat-value">{stat.value}</span>
                  <span className="about__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
