// each card in the fan only differs by image and rotation angle
const fanCards = [
  { title: 'Jack Daniel\'s', src: '/images/jack-daniels-cards-colour.avif', angle: -28 },
  { title: 'Adobe', src: '/images/adobe-cards-colour.avif', angle: -14 },
  { title: 'YouTube', src: '/images/youtube-cards-colour.avif', angle: 0 },
  { title: 'Beardo', src: '/images/beardo-cards-colour.avif', angle: 14 },
  { title: 'Royal Enfield', src: '/images/royal-enfield-cards-colour.avif', angle: 28 },
]

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="eyebrow">Customized playing cards</p>
          <h1>Playing cards made your way</h1>
          <p className="lead">
            A India Print House makes customized playing cards and specialty card decks
            for brands, events, schools and card lovers.
          </p>
          <div className="btn-row">
            <a href="#enquiry" className="btn btn-primary">Send an Enquiry</a>
            <a href="#work" className="btn btn-outline">View Our Work</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-fan">
            {fanCards.map((c) => (
              <div key={c.title} className="fan-card" style={{ '--angle': `${c.angle}deg` }}>
                <img src={c.src} alt={`${c.title} playing cards by A India Print House`} />
              </div>
            ))}
          </div>
          <div className="fan-label">
            <span className="fan-suit">♠</span>
            <p>Personalized · Luxury · Bespoke</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
