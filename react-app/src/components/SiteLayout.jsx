import { useEffect, useRef, useState } from 'react'
import { page, home } from './siteLinks'

const links = [
  ['Home', home],
  ['Events', page('events.html')],
  ['Discover', page('discover.html')],
  ['About AOK', page('about.html#our-purpose')],
  ['Contact', '#top'],
]

function Brand() {
  return (
    <a
      className="brand"
      href={home}
      aria-label="National Observatory and Planetarium of Kosovo home"
    >
      <span className="brand-symbol" aria-hidden="true">
        <svg viewBox="0 0 48 48" role="img">
          <circle className="brand-orbit" cx="24" cy="24" r="17" />
          <ellipse
            className="brand-orbit brand-orbit-tilt"
            cx="24"
            cy="24"
            rx="21"
            ry="9"
          />
          <circle className="brand-core" cx="24" cy="24" r="4" />
          <path className="brand-ray" d="M24 1v8M24 39v8M1 24h8M39 24h8" />
        </svg>
      </span>
      <span className="brand-stack">
        <span className="brand-word">
          OBSERVATORY<span className="brand-period">.</span>
        </span>
        <span className="brand-caption">
          NATIONAL OBSERVATORY &amp; PLANETARIUM OF KOSOVO
        </span>
      </span>
    </a>
  )
}

function accountLink() {
  try {
    const session = JSON.parse(sessionStorage.getItem('observatoryDemoSession'))
    if (session?.role === 'admin') return ['Admin Panel', page('admin.html')]
    if (session?.role === 'member') {
      const data = JSON.parse(localStorage.getItem('observatoryDemoData'))
      if (
        data?.users?.some(
          (user) => user.id === session.userId && user.active !== false,
        )
      )
        return ['My Profile', page('my-profile.html')]
    }
  } catch {
    // A browser can disable storage.
  }
  return ['Log in', page('login.html')]
}

function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [account, setAccount] = useState(accountLink)
  const toggle = useRef(null)
  const header = useRef(null)
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 801px)')
    const close = () => setOpen(false)
    const refresh = () => setAccount(accountLink())
    function outside(event) {
      if (!header.current?.contains(event.target)) close()
    }
    desktop.addEventListener('change', close)
    window.addEventListener('pageshow', refresh)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      desktop.removeEventListener('change', close)
      window.removeEventListener('pageshow', refresh)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [])
  function escape(event) {
    if (open && event.key === 'Escape') {
      setOpen(false)
      toggle.current.focus()
    }
  }
  return (
    <header className="site-header" ref={header} onKeyDown={escape}>
      <Brand />
      <button
        className="menu-toggle"
        type="button"
        ref={toggle}
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-expanded={open}
        aria-controls="primary-navigation"
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
      </button>
      <nav
        className={open ? 'main-nav is-open' : 'main-nav'}
        id="primary-navigation"
        aria-label="Main navigation"
      >
        {links.map(([label, href]) => (
          <a
            key={label}
            href={href}
            className={href === '#top' ? 'nav-link is-active' : 'nav-link'}
            aria-current={href === '#top' ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
        <a className="nav-link mobile-account-link" href={account[1]}>
          {account[0]}
        </a>
      </nav>
      <div className="header-actions">
        <a className="login-link" href={account[1]}>
          {account[0]}
        </a>
        <a className="button button-header" href={page('events.html')}>
          <span>Book a visit</span>
          <span className="button-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      </div>
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-container footer-main">
        <div className="footer-brand-block">
          <Brand />
          <p>
            Astronomy education, public outreach and opportunities to explore
            the night sky.
          </p>
          <p className="footer-institution">
            National Observatory &amp; Planetarium of Kosovo · Developed with
            Astronomy Outreach of Kosovo (AOK).
          </p>
        </div>
        <div className="footer-column">
          <p className="footer-title">EXPLORE</p>
          <a href={page('events.html')}>Events</a>
          <a href={page('discover.html')}>Discover</a>
          <a href={page('about.html#our-purpose')}>About AOK</a>
        </div>
        <div className="footer-column">
          <p className="footer-title">CONNECT</p>
          <a href={page('#top')}>Contact</a>
          <a href={page('login.html')}>Your account</a>
          <a href={page('events.html')}>Explore events</a>
        </div>
        <div className="footer-signoff">
          <span>LOOK UP.</span>
          <span>THINK BIGGER.</span>
        </div>
      </div>
      <div className="page-container footer-bottom">
        <small>
          © 2026 National Observatory &amp; Planetarium of Kosovo · University
          project demonstration.
        </small>
        <small>
          MADE FOR THE CURIOUS <span aria-hidden="true">✳</span>
        </small>
      </div>
    </footer>
  )
}

export default function SiteLayout({ children }) {
  return (
    <div id="top" className="aok-layout">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main className="auth-main contact-page" id="main-content" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  )
}

function BackToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const update = () =>
      setVisible(window.scrollY >= Math.min(600, window.innerHeight * 0.68))
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  function goUp() {
    document
      .querySelector('.site-header .brand')
      ?.focus({ preventScroll: true })
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    })
  }
  return (
    <button
      type="button"
      id="aok-top"
      title="Back to top"
      aria-label="Back to top"
      hidden={!visible}
      onClick={goUp}
    >
      <svg
        viewBox="0 0 32 32"
        width="24"
        height="24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M11 22C9 13 12 6 16 3C20 6 23 13 21 22ZM10 15L6 20V25L11 22M22 15L26 20V25L21 22M14 25L16 30L18 25" />
        <circle cx="16" cy="13" r="2.4" />
      </svg>
    </button>
  )
}
