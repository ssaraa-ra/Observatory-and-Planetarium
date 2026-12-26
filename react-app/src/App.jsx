import { Container, Row, Col } from 'react-bootstrap'
import ContactForm from './components/ContactForm'
import RatingSection from './components/RatingSection'
import './App.css'

function InfoIcon({ path }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {path}
    </svg>
  )
}

function App() {
  return (
    <div className="contact-page">
      <Container>
        <section className="contact-intro">
          <p className="eyebrow">AOK / GET IN TOUCH</p>
          <h1>
            Say <span className="accent">hello.</span>
          </h1>
          <p className="muted-text intro-text">
            Questions about events, group visits or collaborations? Send us a message and our
            team will get back to you.
          </p>
        </section>

        <Row className="contact-body">
          <Col lg={7} className="mb-4">
            <ContactForm />
          </Col>
          <Col lg={5} className="mb-4">
            <div className="right-stack">
              <div className="contact-map">
                <iframe
                  src="https://www.google.com/maps?q=42.44892,21.08139&z=15&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, display: 'block' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lokacioni n'Rashincë, Shtime"
                ></iframe>
              </div>

              <div className="info-grid">
                <div className="info-card">
                  <span className="info-icon">
                    <InfoIcon
                      path={
                        <>
                          <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
                          <circle cx="12" cy="10" r="2.6" />
                        </>
                      }
                    />
                  </span>
                  <span className="info-text">
                    <strong>Location</strong>
                    <span>Rashincë, Shtime · Kosovo</span>
                  </span>
                </div>

                <div className="info-card">
                  <span className="info-icon">
                    <InfoIcon
                      path={
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.574 2.81.7A2 2 0 0 1 22 16.92Z" />
                      }
                    />
                  </span>
                  <span className="info-text">
                    <strong>Phone</strong>
                    <span>+383 38 200 100</span>
                  </span>
                </div>

                <div className="info-card">
                  <span className="info-icon">
                    <InfoIcon
                      path={
                        <>
                          <rect x="3" y="5" width="18" height="14" rx="2" />
                          <path d="m3 7 9 6 9-6" />
                        </>
                      }
                    />
                  </span>
                  <span className="info-text">
                    <strong>Email</strong>
                    <span>info@observatory.demo</span>
                  </span>
                </div>

                <div className="info-card">
                  <span className="info-icon">
                    <InfoIcon
                      path={
                        <>
                          <circle cx="12" cy="12" r="9" />
                          <path d="M12 7v5l3 3" />
                        </>
                      }
                    />
                  </span>
                  <span className="info-text">
                    <strong>Opening Hours</strong>
                    <span>Tue – Sun: 10:00 – 18:00 · Mon: Closed</span>
                  </span>
                </div>
              </div>
            </div>
          </Col>
               </Row>
        <RatingSection />
      </Container>
    </div>
  )
}

export default App