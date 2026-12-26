import { useState, useRef } from 'react'
import { Form, Button } from 'react-bootstrap'

function Icon({ path }) {
  return (
    <svg
      className="field-icon-svg"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {path}
    </svg>
  )
}

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const lastSubmit = useRef(0)

  function handleChange(e) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()

    const form = e.currentTarget
    if (Date.now() - lastSubmit.current < 1200) return
    const { name, email, subject, message } = formData
    const notify = (text, success = false) =>
      window.Observatory.showMessage(form, text, success)
    if (!name.trim() || !email.trim() || !subject || !message.trim())
      return notify('Please complete every field.')
    if (name.trim().length < 2)
      return notify('Your name must contain between 2 and 80 characters.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      return notify('Please enter a valid email address.')
    if (message.trim().length < 20)
      return notify(
        'Your message must contain between 20 and 2,000 characters.',
      )
    try {
      window.Observatory.addMessage({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        subject,
        message: message.trim(),
      })
      lastSubmit.current = Date.now()
      notify(
        'Your message has been saved. The Observatory team can review it in the admin inbox.',
        true,
      )
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch {
      notify("We couldn't save your message. Please try again.")
    }
  }
  return (
    <div className="contact-card">
      <div className="auth-card-heading">
        <span className="auth-index">SEND A MESSAGE</span>
        <h2>Contact us</h2>
        <p>Fill in the form below and we'll be in touch soon.</p>
      </div>
      <Form
        id="contact-form"
        className="demo-form"
        noValidate
        onSubmit={handleSubmit}
      >
        <div className="form-two">
          <label className="field-icon">
            <Icon
              path={
                <>
                  <path d="M20 21a8 8 0 0 0-16 0" />
                  <circle cx="12" cy="7" r="4" />
                </>
              }
            />
            <Form.Control
              type="text"
              name="name"
              autoComplete="name"
              maxLength={80}
              aria-label="Full name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>

          <label className="field-icon">
            <Icon
              path={
                <>
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </>
              }
            />
            <Form.Control
              type="email"
              name="email"
              autoComplete="email"
              maxLength={120}
              aria-label="Email address"
              placeholder="Your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>
        </div>

        <label className="field-icon">
          <Icon
            path={
              <>
                <path d="M8 6h13M8 12h13M8 18h13" />
                <path d="M3 6h.01M3 12h.01M3 18h.01" />
              </>
            }
          />
          <Form.Select
            name="subject"
            aria-label="Subject"
            value={formData.subject}
            onChange={handleChange}
            required
          >
            <option value="" disabled>
              Subject
            </option>
            <option value="General inquiry">General inquiry</option>
            <option value="Group visit">Group visit</option>
            <option value="Collaboration">Collaboration</option>
            <option value="Other">Other</option>
          </Form.Select>
        </label>

        <label className="field-icon field-icon-top">
          <Icon
            path={
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            }
          />
          <Form.Control
            as="textarea"
            rows={5}
            name="message"
            maxLength={2000}
            aria-label="Message"
            placeholder="Your message"
            value={formData.message}
            onChange={handleChange}
            required
          />
        </label>

        <p className="form-message" aria-live="polite" />
        <Button type="submit" className="contact-submit">
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m22 2-7 20-4-9-9-4Z" />
            <path d="M22 2 11 13" />
          </svg>
          Send Message
        </Button>
      </Form>
    </div>
  )
}

export default ContactForm
