import { useState } from 'react'

export default function ContactForm() {
  const [values, setValues] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})

  function onChange(e) {
    const { name, value } = e.target
    setValues(v => ({ ...v, [name]: value }))
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }))
  }

  function validate() {
    const er = {}
    if (!values.name.trim()) er.name = 'Please enter your name.'
    if (!values.email.trim()) er.email = 'Please enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) er.email = 'Please enter a valid email address.'
    if (!values.message.trim()) er.message = 'Please enter a message.'
    return er
  }

  function onSubmit(e) {
    e.preventDefault()
    const er = validate()
    setErrors(er)
    if (Object.keys(er).length) return
    const subject = values.subject.trim() || 'Website enquiry'
    const body = [
      'Name: ' + values.name.trim(),
      'Email: ' + values.email.trim(),
      'Phone: ' + (values.phone.trim() || 'Not provided'),
      '',
      'Message:',
      values.message.trim()
    ].join('\n')
    const mailto = 'mailto:info@e2ecybersolutions.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
    window.location.href = mailto
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="contact-form-grid">
        <div className="form-field">
          <label className="form-label" htmlFor="name">Name <span className="text-orange">*</span></label>
          <input className={errors.name ? 'form-input has-error' : 'form-input'} id="name" name="name" type="text" autoComplete="name" value={values.name} onChange={onChange} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} />
          {errors.name && <p className="form-error" id="name-error" role="alert">{errors.name}</p>}
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="email">Email <span className="text-orange">*</span></label>
          <input className={errors.email ? 'form-input has-error' : 'form-input'} id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={onChange} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} />
          {errors.email && <p className="form-error" id="email-error" role="alert">{errors.email}</p>}
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="phone">Phone <span className="form-optional">(optional)</span></label>
          <input className="form-input" id="phone" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={onChange} />
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="subject">Subject <span className="form-optional">(optional)</span></label>
          <input className="form-input" id="subject" name="subject" type="text" value={values.subject} onChange={onChange} />
        </div>
        <div className="form-field form-field-full">
          <label className="form-label" htmlFor="message">How can we help? <span className="text-orange">*</span></label>
          <textarea className={errors.message ? 'form-input form-textarea has-error' : 'form-input form-textarea'} id="message" name="message" rows="6" value={values.message} onChange={onChange} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined}></textarea>
          {errors.message && <p className="form-error" id="message-error" role="alert">{errors.message}</p>}
        </div>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          Send message
          <svg className="btn-arrow" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
            <path d="M1 7H13M8 2L13 7L8 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <p className="form-note">This will open your email app to send your message to <a href="mailto:info@e2ecybersolutions.com">info@e2ecybersolutions.com</a>.</p>
      </div>
    </form>
  )
}
