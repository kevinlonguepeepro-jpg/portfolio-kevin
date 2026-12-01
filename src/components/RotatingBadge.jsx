export default function RotatingBadge() {
  return (
    <a href="#contact" className="badge" aria-label="Me contacter">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
        </defs>
        <circle cx="60" cy="60" r="59" className="badge__bg" />
        <text className="badge__text">
          <textPath href="#badge-circle">ME CONTACTER • PARLONS-EN • CONTACT •</textPath>
        </text>
      </svg>
      <span className="badge__core">↗</span>
    </a>
  )
}
