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

    // La bande orange suit la souris (avec un léger amorti)
    const BAND = 15 // largeur de la bande en % du titre
    const START = 44
    let current = START
    let target = START
    let raf = 0
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches

    const tick = (time) => {
      const t = titleRef.current
      if (!t) return
      if (!finePointer) {
        // Mobile / tactile : balayage lent et automatique
        target = START + Math.sin(time / 1600) * 30
      }
      current += (target - current) * 0.12
      t.style.setProperty('--bx', current.toFixed(2))
      raf = requestAnimationFrame(tick)
    }

    const onMove = (e) => {
      const t = titleRef.current
      if (!t) return
      const rect = t.getBoundingClientRect()
      const pct = ((e.clientX - rect.left) / rect.width) * 100 - BAND / 2
      target = Math.max(0, Math.min(100 - BAND, pct))
    }

    // Le suivi de la souris est piloté par l'utilisateur : on le garde même si
    // Windows a désactivé les « effets d'animation » (prefers-reduced-motion).
    // Seul le balayage automatique sur tactile est coupé dans ce cas.
    if (finePointer) {
      window.addEventListener('mousemove', onMove, { passive: true })
      raf = requestAnimationFrame(tick)
    } else if (!reduce) {
      raf = requestAnimationFrame(tick)
    }

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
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
        <span className="hero__dispo">● Disponible</span>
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
