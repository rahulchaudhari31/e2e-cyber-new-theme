import { Link, NavLink } from 'react-router-dom'
import MegaMenu from './MegaMenu.jsx'

const BrandMark = () => (
  <svg className="brand-mark" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <path d="M10 14C10 10.6863 12.6863 8 16 8H34" stroke="#0F3D2E" strokeWidth="2.4" strokeLinecap="round"/>
    <path d="M10 24H30" stroke="#F26B1D" strokeWidth="2.4" strokeLinecap="round"/>
    <path d="M10 34C10 37.3137 12.6863 40 16 40H34" stroke="#2FA36B" strokeWidth="2.4" strokeLinecap="round"/>
    <path d="M10 14V34" stroke="#0F3D2E" strokeWidth="2.4" strokeLinecap="round"/>
  </svg>
)

const Caret = () => (
  <svg className="nav-caret" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const Arrow = () => (
  <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <path d="M1 7H13M8 2L13 7L8 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

export default function Navbar() {
  return (
    <header className="site-header" id="site-header" role="banner">
      <div className="container nav-bar">
        <Link className="brand" to="/" aria-label="e2e Cyber Solutions home">
          <BrandMark />
          <span className="brand-name">e2e <span>Cyber</span> Solutions</span>
        </Link>

        <nav className="nav-desktop" aria-label="Primary navigation">
          <ul className="nav-links">
            <li className="nav-item"><NavLink className={({isActive})=>'nav-link'+(isActive?' active':'')} to="/" data-nav="index.html" end>Home</NavLink></li>
            <li className="nav-item"><NavLink className={({isActive})=>'nav-link'+(isActive?' active':'')} to="/about" data-nav="about.html">About</NavLink></li>
            <li className="nav-item has-mega">
              <a className="nav-link" href="/services" data-nav="services.html" aria-haspopup="true" aria-expanded="false" id="services-desktop-trigger">
                Services
                <Caret />
              </a>
              <MegaMenu />
            </li>
            <li className="nav-item"><NavLink className={({isActive})=>'nav-link'+(isActive?' active':'')} to="/contact" data-nav="contact.html">Contact</NavLink></li>
          </ul>
          <div className="nav-cta">
            <Link className="btn btn-primary" to="/contact">
              Let's talk
              <svg className="btn-arrow" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
                <path d="M1 7H13M8 2L13 7L8 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        </nav>

        <button className="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-nav">
          <span className="menu-toggle-box" aria-hidden="true">
            <span className="menu-toggle-line"></span>
            <span className="menu-toggle-line"></span>
            <span className="menu-toggle-line"></span>
          </span>
        </button>
      </div>

      <div className="mobile-nav" id="mobile-nav" aria-hidden="true">
        <div className="mobile-nav-inner">
          <nav aria-label="Mobile navigation">
            <ul className="mobile-nav-links">
              <li className="mobile-nav-item"><NavLink className="mobile-nav-link" to="/" end>Home</NavLink></li>
              <li className="mobile-nav-item"><NavLink className="mobile-nav-link" to="/about">About</NavLink></li>
              <li className="mobile-nav-item">
                <button className="mobile-accordion-trigger" aria-expanded="false" aria-controls="mobile-services-panel" id="mobile-services-trigger">
                  Services
                  <Caret />
                </button>
                <div className="mobile-accordion-panel" id="mobile-services-panel" role="region" aria-labelledby="mobile-services-trigger">
                  <MegaMenu mobile />
                </div>
              </li>
              <li className="mobile-nav-item"><NavLink className="mobile-nav-link" to="/contact">Contact</NavLink></li>
            </ul>
          </nav>
          <div className="mobile-nav-cta">
            <Link className="btn btn-primary" to="/contact">Let's talk</Link>
          </div>
          <div className="mobile-contact">
            <p className="mobile-contact-label">Get in touch</p>
            <a href="tel:01212710369">0121 271 0369</a>
            <a href="mailto:info@e2ecybersolutions.com">info@e2ecybersolutions.com</a>
          </div>
        </div>
      </div>
    </header>
  )
}
