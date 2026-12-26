export default function Brand({ footer = false }) {
  return (
    <a className={`brand ${footer ? 'brand-footer' : ''}`} href="../index.html" aria-label="Observatory home">
      <span className="brand-symbol" aria-hidden="true">
        <svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="17"/><ellipse cx="24" cy="24" rx="21" ry="9" transform="rotate(-28 24 24)"/><circle cx="24" cy="24" r="4"/><path d="M24 1v8M24 39v8M1 24h8M39 24h8"/></svg>
      </span>
      <span className="brand-stack"><span className="brand-word">OBSERVATORY<span>.</span></span><span className="brand-caption">NATIONAL OBSERVATORY &amp; PLANETARIUM OF KOSOVO</span></span>
    </a>
  )
}
