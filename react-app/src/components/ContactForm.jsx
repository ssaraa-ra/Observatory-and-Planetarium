import { useState } from 'react'
import { Alert, Button, Col, Form, Row, Spinner } from 'react-bootstrap'
import { readData, saveData } from '../data/observatory'

const initial = { name: '', email: '', subject: '', message: '' }
function FieldIcon({ children, top = false }) { return <span className={`field-icon ${top ? 'field-icon-top' : ''}`} aria-hidden="true">{children}</span> }

export default function ContactForm() {
  const [form, setForm] = useState(initial)
  const [feedback, setFeedback] = useState(null)
  const [sending, setSending] = useState(false)
  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }))

  function submit(event) {
    event.preventDefault()
    const name = form.name.trim()
    const email = form.email.trim().toLowerCase()
    const subject = form.subject.trim()
    const message = form.message.trim()
    if (name.length < 2 || name.length > 80) return setFeedback({ type: 'danger', text: 'Your name must contain between 2 and 80 characters.' })
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setFeedback({ type: 'danger', text: 'Please enter a valid email address.' })
    if (subject.length < 3 || subject.length > 120) return setFeedback({ type: 'danger', text: 'Please choose a subject.' })
    if (message.length < 20 || message.length > 2000) return setFeedback({ type: 'danger', text: 'Your message must contain between 20 and 2,000 characters.' })

    setSending(true)
    window.setTimeout(() => {
      try {
        const data = readData()
        if (!Array.isArray(data.messages)) data.messages = []
        data.messages.push({ id: `MSG-${Date.now().toString(36).toUpperCase()}`, name, email, subject, message, created: new Date().toISOString(), status: 'New', updatedAt: null })
        saveData(data)
        setFeedback({ type: 'success', text: 'Your message has been saved successfully. Thank you for reaching out.' })
        setForm(initial)
      } catch {
        setFeedback({ type: 'danger', text: 'We could not save your message. Please try again.' })
      } finally { setSending(false) }
    }, 450)
  }

  return (
    <section className="contact-card" id="contact-form" aria-labelledby="contact-form-title">
      <div className="card-heading"><span className="eyebrow-small">SEND A MESSAGE</span><h2 id="contact-form-title">Contact us<span>.</span></h2><p>Tell us what brings you here. We’ll make sure your message finds the right person.</p></div>
      {feedback && <Alert variant={feedback.type} dismissible onClose={() => setFeedback(null)} role="status">{feedback.text}</Alert>}
      <Form onSubmit={submit} noValidate>
        <Row className="g-3 mb-3">
          <Col md={6}><Form.Group><Form.Label htmlFor="contact-name">Your name</Form.Label><div className="input-shell"><FieldIcon><svg viewBox="0 0 24 24"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="7" r="4"/></svg></FieldIcon><Form.Control id="contact-name" name="name" autoComplete="name" placeholder="e.g. Alex Morgan" maxLength={80} value={form.name} onChange={update} required /></div></Form.Group></Col>
          <Col md={6}><Form.Group><Form.Label htmlFor="contact-email">Email address</Form.Label><div className="input-shell"><FieldIcon><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></FieldIcon><Form.Control id="contact-email" type="email" name="email" autoComplete="email" placeholder="you@example.com" maxLength={120} value={form.email} onChange={update} required /></div></Form.Group></Col>
        </Row>
        <Form.Group className="mb-3"><Form.Label htmlFor="contact-subject">What can we help with?</Form.Label><Form.Select id="contact-subject" name="subject" value={form.subject} onChange={update} required><option value="">Choose a topic</option><option>General inquiry</option><option>Group visit</option><option>Collaboration</option><option>Education &amp; workshops</option><option>Other</option></Form.Select></Form.Group>
        <Form.Group className="mb-4"><div className="label-row"><Form.Label htmlFor="contact-message">Your message</Form.Label><span>{form.message.length}/2000</span></div><div className="input-shell textarea-shell"><FieldIcon top><svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></FieldIcon><Form.Control as="textarea" id="contact-message" name="message" rows={5} maxLength={2000} placeholder="Tell us a little about what you have in mind…" value={form.message} onChange={update} required /></div><Form.Text>At least 20 characters. Please don’t include sensitive personal information.</Form.Text></Form.Group>
        <Button type="submit" className="submit-button w-100" disabled={sending}>{sending ? <><Spinner size="sm" className="me-2"/>Saving message…</> : <>Send message <span>↗</span></>}</Button>
        <p className="form-footnote"><span className="status-dot"/> Your message is saved in this browser.</p>
      </Form>
    </section>
  )
}
