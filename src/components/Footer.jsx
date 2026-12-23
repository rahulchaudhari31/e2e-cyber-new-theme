import { Link } from 'react-router-dom'
import { nav } from '../data/site.js'

const BrandMark = () => (
  <svg className="brand-mark" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <path d="M10 14C10 10.6863 12.6863 8 16 8H34" stroke="#F3F8F6" strokeWidth="2.4" strokeLinecap="round"/>
    <path d="M10 24H30" stroke="#F47A35" strokeWidth="2.4" strokeLinecap="round"/>
    <path d="M10 34C10 37.3137 12.6863 40 16 40H34" stroke="#7DD4A8" strokeWidth="2.4" strokeLinecap="round"/>
    <path d="M10 14V34" stroke="#F3F8F6" strokeWidth="2.4" strokeLinecap="round"/>
  </svg>
)

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col footer-col-brand">
            <Link className="footer-brand" to="/" aria-label="e2e Cyber Solutions home">
              <BrandMark />
              <span className="footer-brand-name">e2e <span>Cyber</span> Solutions</span>
            </Link>
            <p className="footer-about">A digital-first web development, marketing and creative agency based in Birmingham. We build digital experiences that connect, convert and grow.</p>
            <div className="footer-socials" aria-label="Social media">
              <a className="social-link" href="https://www.facebook.com/" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.92 3.78-3.92 1.1 0 2.24.2 2.24.2v2.47H15.2c-1.24 0-1.63.78-1.63 1.58v1.88h2.78l-.44 2.91h-2.34V20A10 10 0 0 0 22 12.06Z"/></svg>
              </a>
              <a className="social-link" href="https://www.instagram.com/" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm11.5 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/></svg>
              </a>
              <a className="social-link" href="https://www.linkedin.com/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><path d="M6.5 8.5a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM5 10h3v9H5v-9Zm5 0h2.88v1.23h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.6 2 3.6 4.6V19h-3v-4.14c0-.99-.02-2.26-1.38-2.26-1.38 0-1.6 1.08-1.6 2.2V19h-3v-9Z"/></svg>
              </a>
              <a className="social-link" href="https://x.com/" aria-label="X" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h3 className="footer-col-title">Company</h3>
            <ul className="footer-links">
              <li><Link className="footer-link" to="/">Home</Link></li>
              <li><Link className="footer-link" to="/about">About</Link></li>
              <li><Link className="footer-link" to="/services">Services</Link></li>
              <li><Link className="footer-link" to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-col-title">Services</h3>
            <ul className="footer-links">
              <li><Link className="footer-link" to="/web-development">Web Development</Link></li>
              <li><Link className="footer-link" to="/web-design">Web Design</Link></li>
              <li><Link className="footer-link" to="/digital-strategy">Digital Strategy</Link></li>
              <li><Link className="footer-link" to="/seo">SEO</Link></li>
              <li><Link className="footer-link" to="/branding">Branding</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-col-title">Get in touch</h3>
            <ul className="footer-contact-list">
              <li className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12.81 19.79 19.79 0 0 1 1.08 4.14 2 2 0 0 1 3.06 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L7.09 10a16 16 0 0 0 6.91 6.91l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 17.92Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
                <div>
                  <span className="footer-contact-label">Phone</span>
                  <a href="tel:01212710369">0121 271 0369</a>
                </div>
              </li>
              <li className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 4H20V20H4V4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="M22 6L12 13L2 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
                <div>
                  <span className="footer-contact-label">Email</span>
                  <a href="mailto:info@e2ecybersolutions.com">info@e2ecybersolutions.com</a>
                </div>
              </li>
              <li className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 0 1 18 0Z" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="1.8"/></svg>
                </span>
                <div>
                  <span className="footer-contact-label">Office</span>
                  <address style={{fontStyle:'normal'}}>1204b Stratford Road,<br />Birmingham, B28 8HN</address>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">&copy; 2026 e2e Cyber Solutions. All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link to="/contact">Contact us</Link>
            <Link to="/services">Our services</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
