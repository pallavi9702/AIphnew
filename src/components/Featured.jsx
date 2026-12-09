import { useState } from 'react'
import { projects } from '../data'
import CardArt from './CardArt'

function Featured() {
  const [filter, setFilter] = useState('All')
  const filters = ['All', ...new Set(projects.map((p) => p.category))]
  const shown = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="work" className="section">
      <div className="container">
        <p className="eyebrow">Featured work</p>
        <h2>Sample decks and projects</h2>

        <div className="filters">
          {filters.map((f) => (
            <button
              key={f}
              className={filter === f ? 'chip active' : 'chip'}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid">
          {shown.map((p) => (
            <article key={p.id} className="work-card" tabIndex="0">
              <CardArt suit={p.suit} color={p.color} title={p.title} />
              <div className="work-info">
                <h3>{p.title}</h3>
                <p className="work-label">{p.label}</p>
                <span className="badge">{p.category}</span>
              </div>
            </article>
          ))}
        </div>

        <p className="note">
          These are placeholder concepts, not real client work. Brand names are
          examples only.
        </p>
      </div>
    </section>
  )
}

export default Featured
