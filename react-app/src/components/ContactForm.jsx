import { useState } from 'react'
import { Row, Col, Form, Button, Alert } from 'react-bootstrap'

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
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <div className="contact-card">
      <p className="auth-index">SEND A MESSAGE</p>
      <h2>Contact us</h2>
      <p className="muted-text">Fill in the form below and we'll be in touch soon.</p>

      {submitted && (
        <Alert variant="success" className="mt-3">
          Faleminderit! Mesazhi juaj osht dergu me sukses.
        </Alert>
      )}

      <Form onSubmit={handleSubmit} className="mt-3">
        <Row className="mb-3">
          <Col md={6} className="mb-3 mb-md-0">
            <div className="field-icon-wrap">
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
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          </Col>

          <Col md={6}>
            <div className="field-icon-wrap">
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
                placeholder="Your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </Col>
        </Row>

        <div className="field-icon-wrap mb-3">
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
            value={formData.subject}
            onChange={handleChange}
            required
          >
            <option value="" disabled>Subject</option>
            <option value="General inquiry">General inquiry</option>
            <option value="Group visit">Group visit</option>
            <option value="Collaboration">Collaboration</option>
            <option value="Other">Other</option>
          </Form.Select>
        </div>

        <div className="field-icon-wrap field-icon-top mb-4">
          <Icon
            path={<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />}
          />
          <Form.Control
            as="textarea"
            rows={5}
            name="message"
            placeholder="Your message"
            value={formData.message}
            onChange={handleChange}
            required
          />
        </div>

        <Button type="submit" className="submit-btn w-100">
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ marginRight: 8 }}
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