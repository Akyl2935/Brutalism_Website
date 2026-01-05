import { eras } from '../../data/eras'
import './TimelineNav.css'

function TimelineNav({ activeEra }) {
  const scrollToEra = (eraId) => {
    const element = document.getElementById(eraId)
    if (element) {
      const headerOffset = 100
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <nav className="timeline-nav">
      <div className="timeline-nav-container">
        <span className="timeline-nav-label">JUMP TO ERA</span>
        <div className="timeline-nav-items">
          {eras.map((era) => (
            <button
              key={era.id}
              className={`timeline-nav-item ${activeEra === era.id ? 'active' : ''}`}
              onClick={() => scrollToEra(era.id)}
              style={{ '--era-color': era.color }}
            >
              <span className="nav-item-indicator"></span>
              <span className="nav-item-years">{era.years.split('-')[0]}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default TimelineNav
