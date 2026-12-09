// Small reusable card drawn with CSS (no images needed)
function CardArt({ suit, color, title }) {
  return (
    <div className="card-art" style={{ '--card-color': color }} role="img" aria-label={`${title} playing card placeholder`}>
      <span className="corner top">{suit}</span>
      <span className="center">{suit}</span>
      <span className="corner bottom">{suit}</span>
    </div>
  )
}

export default CardArt
