import heroData from '../data/hero.json'
import projectsData from '../data/projects.json'
import { useEffect, useRef } from 'react'

export default function Hero() {
  const ref = useRef(null)
  const titleRef = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (el) setTimeout(() => el.classList.add('hero--visible'), 100)

    // Le contour du titre glisse légèrement au scroll
    const onScroll = () => {
      const t = titleRef.current
      if (!t) return
      const off = Math.max(-30, Math.min(30, window.scrollY * 0.08))
      t.style.setProperty('--off', off.toFixed(1))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const cards = projectsData.items.filter((p) => p.cover).slice(0, 6)
  const mid = (cards.length - 1) / 2
  const lines = heroData.title || ['Créateur', 'de visuels']

  const renderLines = () =>
    lines.map((line, i) => (
      <span key={i} className={`hero__line hero__line--${i + 1}`}>
        <span>{line}</span>
      </span>
    ))

  return (
    <section className="hero" id="hero" ref={ref}>
      <span className="hero__plus" style={{ left: 'calc(100% / 6)', top: 140 }}>+</span>
      <span className="hero__plus" style={{ left: '50%', top: 140 }}>+</span>
      <span className="hero__plus" style={{ left: 'calc(500% / 6)', top: 140 }}>+</span>
      <span className="hero__plus" style={{ left: 'calc(100% / 3)', top: 280 }}>+</span>
      <span className="hero__plus" style={{ left: 'calc(200% / 3)', top: 280 }}>+</span>

      <div className="hero__corners">
        <span>{heroData.name}</span>
        <span>Chargé de communication</span>
        <span>{heroData.location || 'Hauts-de-France, FR'}</span>
        <span className="hero__dispo">● Dispo freelance</span>
      </div>

      <h1 className="hero__title" ref={titleRef} aria-label={lines.join(' ')}>
        <span className="hero__band" aria-hidden="true" />
        <span className="hero__ink" aria-hidden="true">{renderLines()}</span>
        <span className="hero__knock" aria-hidden="true">{renderLines()}</span>
        <span className="hero__outline" aria-hidden="true">{renderLines()}</span>
      </h1>

      <div className="hero__bottom">
        <p className="hero__subtitle">{heroData.subtitle}</p>
        <div className="hero__ctas">
          <a href="#projects" className="btn btn--primary">{heroData.cta}</a>
          <a href="#contact" className="btn btn--ghost">{heroData.ctaSecondary}</a>
        </div>
      </div>

      <div className="hero__fan">
        {cards.map((p, i) => (
          <a
            key={p.id}
            href="#projects"
            className="hero__card"
            style={{ '--r': `${((i - mid) * 13).toFixed(1)}deg` }}
          >
            <img src={p.cover} alt={p.title} loading="lazy" />
            <span className="hero__card-cap">{p.category}</span>
          </a>
        ))}
      </div>
    </section>
  )
}
