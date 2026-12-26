import { Col, Container, Row } from 'react-bootstrap'
import SiteHeader from './components/SiteHeader'
import ContactForm from './components/ContactForm'
import Reviews from './components/Reviews'
import SiteFooter from './components/SiteFooter'
import './App.css'

function FeatureIcon({ type }) {
  const paths = {
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></>,
    message: <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z"/>,
    people: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></>,
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[type]}</svg>
}

function ContactIntro() {
  const features = [
    ['calendar', 'Plan a visit', 'Group and individual experiences'],
    ['message', 'Talk to our team', 'Questions, ideas and enquiries'],
    ['people', 'Work together', 'Education, research and outreach'],
  ]

  return (
    <section className="contact-intro" aria-labelledby="contact-title">
      <div className="intro-copy">
        <span className="intro-kicker"><i /> AOK / GET IN TOUCH</span>
        <h1 id="contact-title">Let’s start<br /><em>a conversation.</em></h1>
        <p>Whether you’re planning a visit, curious about the universe or looking to collaborate, we’d love to hear from you.</p>
        <div className="intro-actions">
          <a className="primary-link" href="#contact-form">Send us a message <span>↗</span></a>
          <a className="text-link" href="#contact-map">Find the observatory <span>↗</span></a>
        </div>
        <div className="intro-note"><span className="intro-note-line" /> A little closer to the cosmos starts with a hello.</div>
      </div>
      <div className="intro-visual" aria-label="A person looking up at the Milky Way beneath a star-filled night sky">
        <img src="/media/nightsky.jpg" alt="The Milky Way stretching across a clear night sky" />
        <div className="visual-vignette" />
        <div className="visual-coordinate"><span>42° 26′ 56.1″ N</span><span>21° 04′ 53.0″ E</span></div>
        <div className="visual-caption"><span className="visual-caption-mark">✳</span><span><strong>UNDER ONE SKY</strong><small>Curiosity brings us together.</small></span></div>
        <span className="visual-index">01 <i /> 03</span>
      </div>
      <div className="feature-strip">
        {features.map(([icon, title, description], index) => (
          <div className="feature-item" key={title}>
            <span className="feature-number">0{index + 1}</span>
            <span className="feature-icon"><FeatureIcon type={icon} /></span>
            <span><strong>{title}</strong><small>{description}</small></span>
          </div>
        ))}
      </div>
    </section>
  )
}

function ContactDetails() {
  return <div className="contact-right-stack"><div className="map-heading"><div><span className="eyebrow-small">COME FIND US</span><h3>Somewhere under<br/>the same sky.</h3></div><a href="https://www.google.com/maps?q=42.44892,21.08139" target="_blank" rel="noreferrer">Open directions ↗</a></div><div className="contact-map" id="contact-map"><iframe src="https://www.google.com/maps?q=42.44892,21.08139&z=15&output=embed" title="Observatory location in Rashincë, Shtime" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/><div className="map-label"><span className="map-pin">✳</span><span><strong>National Observatory</strong><small>Rashincë, Shtime · Kosovo</small></span></div></div><div className="contact-info-grid"><a className="info-card" href="https://www.google.com/maps?q=42.44892,21.08139" target="_blank" rel="noreferrer"><span className="info-icon"><svg viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg></span><span><strong>Location</strong><small>Rashincë, Shtime · Kosovo</small></span><b>↗</b></a><a className="info-card" href="tel:+38338200100"><span className="info-icon"><svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.1 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg></span><span><strong>Phone</strong><small>+383 38 200 100</small></span><b>↗</b></a><a className="info-card" href="#contact-form"><span className="info-icon"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></span><span><strong>Email</strong><small>Send an enquiry through our contact form</small></span><b>↗</b></a><div className="info-card"><span className="info-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg></span><span><strong>Opening hours</strong><small>Tue – Sun: 10:00 – 18:00 · Mon: Closed</small></span></div></div></div>
}

export default function App() {
  return <><SiteHeader/><main id="main-content"><Container className="page-shell"><ContactIntro/><section className="contact-layout" aria-label="Contact information"><div className="form-column"><ContactForm/></div><div className="details-column"><ContactDetails/></div></section><Reviews/></Container></main><SiteFooter/></>
}
