import { Link } from 'react-router-dom'
import { nav } from '../data/site.js'

export default function MegaMenu({ mobile = false }) {
  const groups = nav.servicesGroups

  if (mobile) {
    return (
      <>
        {groups.map((g) => (
          <div className="mobile-mega-group" key={g.label}>
            <p className="mobile-mega-heading">{g.label}</p>
            <ul className="mobile-mega-list">
              {g.items.map((it) => (
                <li key={it.to + it.label}><Link className="mobile-mega-link" to={it.to}>{it.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </>
    )
  }

  return (
    <div className="mega-menu" role="menu" aria-labelledby="services-desktop-trigger">
      <div className="mega-grid">
        {groups.map((g) => (
          <div className="mega-col" key={g.label}>
            <p className="mega-heading">{g.label}</p>
            <ul className="mega-list">
              {g.items.map((it) => (
                <li key={it.to + it.label}><Link className="mega-link" to={it.to} role="menuitem">{it.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mega-footer">
        <p className="mega-footer-note"><strong>Not sure what you need?</strong> We'll help you find the right fit.</p>
        <Link className="mega-all-link" to="/services">
          Explore all services
          <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
            <path d="M1 7H13M8 2L13 7L8 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>
      </div>
    </div>
  )
}
