import { useState } from 'react'

// names shown in the Collection dropdown (single page, so they all scroll to the categories section)
const collection = [
  'Premium Playing Cards',
  'Promotional Playing Cards',
  'Advertisement Playing Cards',
  'Card Games',
  'Corporate Playing Cards',
  'Customised Playing Cards',
  'Branded Playing Cards',
  'Poker Cards',
  'Educational Cards',
  'Flash Cards',
]

function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#home" title="Back to Top" className="logo" onClick={close}>
          <img src="/images/a-india-print-house-logo.avif" alt="A India Print House logo" className="logo-img" />
          <span className="logo-text">
            <span className="logo-main">A India</span>
            <span className="logo-sub">Print House</span>
          </span>
        </a>

        <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
          <a href="#home" onClick={close}>Home</a>

          {/* dropdown: shown on hover/focus on desktop, always listed on mobile */}
          <div className="dropdown">
            <a href="#categories" onClick={close}>
              Collection<span className="caret">▾</span>
            </a>
            <div className="dropdown-menu">
              {collection.map((name) => (
                <a key={name} href="#categories" onClick={close}>{name}</a>
              ))}
            </div>
          </div>

          <a href="#about" onClick={close}>About Us</a>
          <a href="#work" onClick={close}>Our Work</a>
          <a href="#enquiry" onClick={close}>Contact Us</a>
        </nav>

        <a href="#enquiry" className="btn btn-primary header-btn">Bespoke Order</a>

        <button
          className="menu-btn"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>
    </header>
  )
}

export default Header
