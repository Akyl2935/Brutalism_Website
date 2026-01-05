import { Link } from 'react-router'
import { eras } from '../../data/eras'
import './EraPreview.css'

function EraPreview() {
  return (
    <section className="era-section">
      <div className="era-container">
        <div className="era-header">
          <h2 className="era-section-title">EXPLORE THE ERAS_</h2>
          <p className="era-section-subtitle">
            Five distinct periods that shaped hip-hop history
          </p>
        </div>

        <div className="era-grid">
          {eras.map((era, index) => (
            <Link
              key={era.id}
              to={`/timeline/${era.id}`}
              className="era-card"
              style={{ '--era-color': era.color }}
            >
              <div className="era-card-number">0{index + 1}</div>
              <div className="era-card-content">
                <span className="era-card-years">{era.years}</span>
                <h3 className="era-card-title">{era.name}</h3>
                <p className="era-card-description">{era.description}</p>
              </div>
              <div className="era-card-arrow">→</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default EraPreview
