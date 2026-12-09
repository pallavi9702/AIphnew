const year = new Date().getFullYear()

// 32 suit symbols for the scrolling strip (red ones get the "red" class)
const suits = Array.from({ length: 32 }, (_, i) => ['♠', '♥', '♣', '♦'][i % 4])

const productLinks = ['Playing Cards', 'Promotional Cards', 'Corporate Playing Cards', 'Educational & Flash Cards']

const companyLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Our Work', href: '#work' },
  { label: 'Contact Us', href: '#enquiry' },
]

function Footer() {
  return (
    <footer className="footer">
      {/* strip 1: suits scrolling sideways */}
      <div className="suits-strip" aria-hidden="true">
        <div className="strip-track">
          {suits.map((s, i) => (
            <span key={i} className={i % 2 === 1 ? 'red' : ''}>{s}</span>
          ))}
        </div>
      </div>

      {/* strip 2: big brand name scrolling sideways */}
      <div className="big-name" aria-hidden="true">
        <div className="strip-track">
          <span>A India Print House &nbsp;·&nbsp; A India Print House &nbsp;·&nbsp; A India Print House &nbsp;·&nbsp;</span>
          <span>A India Print House &nbsp;·&nbsp; A India Print House &nbsp;·&nbsp; A India Print House &nbsp;·&nbsp;</span>
        </div>
      </div>

      <div className="container footer-body">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <span className="logo-mark">A</span>AIPH
            </a>
            <p>Customized playing cards and specialty card decks, made your way.</p>
          </div>

          <div className="footer-cols">
            <div>
              <h3>Products</h3>
              <ul>
                {productLinks.map((name) => (
                  <li key={name}><a href="#categories">{name}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h3>Company</h3>
              <ul>
                {companyLinks.map((l) => (
                  <li key={l.label}><a href={l.href}>{l.label}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h3>Reach Us</h3>
              <ul>
                <li>hello@example.com</li>
                <li>+91 00000 00000</li>
                <li>Address: placeholder</li>
              </ul>
              <p className="placeholder-note">Placeholder details for this demo.</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} A India Print House. Demo page built for an assessment.</p>
          <div className="footer-suits" aria-hidden="true">♠ <span className="red">♥ ♦</span> ♣</div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
