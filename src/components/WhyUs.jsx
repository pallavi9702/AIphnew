import { strengths } from '../data'

function WhyUs() {
  return (
    <section id="why-us" className="section section-dark">
      <div className="container">
        <p className="eyebrow eyebrow-light">Why choose us</p>
        <h2>Our strengths</h2>
        <div className="grid grid-4">
          {strengths.map((s, i) => (
            <div key={s.title} className="strength">
              <span className="num">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyUs
