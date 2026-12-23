import { useEffect, useState } from 'react'
import ContactForm from '../components/ContactForm.jsx'
import '../styles/contact.css'

const meta = {
  title: 'Contact | e2e Cyber Solutions',
  description: 'Get in touch with e2e Cyber Solutions. Tell us about your project and we will get back to you.'
}

export default function Contact() {
  useEffect(() => {
    document.title = meta.title
    const m = document.querySelector('meta[name="description"]')
    if (m) m.setAttribute('content', meta.description)
  }, [])

  return (
    <>
      <section className="page-hero" id="contact-hero">
        <div className="container page-hero-inner">
          <div>
            <p className="section-label">Get in touch</p>
            <h1 className="section-heading">Let's start something <span className="text-orange">together.</span></h1>
            <p className="section-lead">Tell us what you're working on and where you want to go. We're a Birmingham-based team and we'd love to hear from you.</p>
            <div className="hero-actions">
              <a className="btn btn-primary btn-large" href="tel:01212710369">
                0121 271 0369
                <svg className="btn-arrow" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
                  <path d="M1 7H13M8 2L13 7L8 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a className="btn btn-outline btn-large" href="mailto:info@e2ecybersolutions.com">info@e2ecybersolutions.com</a>
            </div>
          </div>
          <div className="hero-visual-line" aria-hidden="true"></div>
        </div>
      </section>

      <section className="content-section" id="send-a-message">
        <div className="container">
          <div className="section-grid">
            <div>
              <p className="section-label">Send us a message</p>
              <h2 className="section-heading">Tell us about <span className="text-green">your project.</span></h2>
              <p className="section-lead">Fill in the form below. We'll open your email app with your message ready to send to info@e2ecybersolutions.com.</p>
            </div>
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

