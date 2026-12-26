import { useState } from 'react'
import { Button, Offcanvas } from 'react-bootstrap'
import Brand from './Brand'

const links = [
  ['Home', '../index.html'], ['Events', '../pages/events.html'], ['Discover', '../pages/discover.html'],
  ['About AOK', '../pages/about.html#our-purpose'], ['Contact', '#top'],
]

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header" id="top">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, href]) => <a key={label} className={label === 'Contact' ? 'active' : ''} href={href}>{label}</a>)}
        </nav>
        <div className="header-actions"><a className="login-link" href="../pages/login.html">Log in</a><a className="header-cta" href="../pages/events.html">Book a visit <span>↗</span></a></div>
        <Button className="mobile-menu-button" aria-label="Open navigation" onClick={() => setOpen(true)}><span/><span/></Button>
      </header>
      <Offcanvas show={open} onHide={() => setOpen(false)} placement="end" className="mobile-drawer">
        <Offcanvas.Header closeButton><Brand /></Offcanvas.Header>
        <Offcanvas.Body>{links.map(([label, href]) => <a key={label} className={label === 'Contact' ? 'active' : ''} href={href} onClick={() => setOpen(false)}>{label}<span>↗</span></a>)}<a href="../pages/login.html">Log in</a><a className="drawer-cta" href="../pages/events.html">Book a visit ↗</a></Offcanvas.Body>
      </Offcanvas>
    </>
  )
}
