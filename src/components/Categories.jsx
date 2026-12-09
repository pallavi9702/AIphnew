import { useState } from 'react'
import { categories } from '../data'
import CardArt from './CardArt'

function Categories() {
  // clicking a card selects it and highlights it (optional category interaction)
  const [selected, setSelected] = useState(null)

  return (
    <section id="categories" className="section section-alt">
      <div className="container">
        <p className="eyebrow">What we make</p>
        <h2>Product categories</h2>

        <div className="grid">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={selected === cat.id ? 'tile selected' : 'tile'}
              onClick={() => setSelected(selected === cat.id ? null : cat.id)}
              aria-pressed={selected === cat.id}
            >
              <CardArt suit={cat.suit} color={cat.color} title={cat.name} />
              <h3>{cat.name}</h3>
              <p>{cat.text}</p>
            </button>
          ))}
        </div>

        <p className="note">Card images are placeholders drawn with CSS.</p>
      </div>
    </section>
  )
}

export default Categories
