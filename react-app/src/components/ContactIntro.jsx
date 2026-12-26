export default function ContactIntro() {
  return (
    <section className="contact-intro page-container">
      <div className="contact-kicker">
        <svg className="spark" aria-hidden="true" viewBox="0 0 24 24">
          <path
            d="M12 0Q13 11 24 12Q13 13 12 24Q11 13 0 12Q11 11 12 0"
            fill="currentColor"
          />
        </svg>
        AOK / Get in touch
      </div>
      <h1 className="contact-intro-title">
        Say <em>hello.</em>
      </h1>
      <p className="contact-intro-text">
        Questions about events, group visits or collaborations? Send us a
        message and our team will get back to you.
      </p>

      <div className="contact-intro-actions">
        <a className="contact-cta" href="#contact-form">
          <span>Send a message</span>
          <span aria-hidden="true">↗</span>
        </a>
        <a className="contact-intro-link" href="#contact-map">
          <span>Find us</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="contact-features">
        <div className="contact-feature">
          <span className="contact-feature-icon">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
          </span>
          <div className="contact-feature-text">
            <strong>Plan a Visit</strong>
            <span>Book group or individual visits</span>
          </div>
        </div>

        <div className="contact-feature">
          <span className="contact-feature-icon">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
          </span>
          <div className="contact-feature-text">
            <strong>Ask a Question</strong>
            <span>Get information from our team</span>
          </div>
        </div>

        <div className="contact-feature">
          <span className="contact-feature-icon">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </span>
          <div className="contact-feature-text">
            <strong>Collaborate</strong>
            <span>Education, research &amp; events</span>
          </div>
        </div>
      </div>
    </section>
  )
}
