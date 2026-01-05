import BrutalButton from '../common/BrutalButton'
import heroBg from '../../assets/images/hero-bg.jpg'
import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-background">
        <img src={heroBg} alt="" className="hero-bg-image" />
        <div className="hero-bg-overlay"></div>
      </div>
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="hero-title-line">THE HISTORY</span>
            <span className="hero-title-line">OF HIP-HOP_</span>
          </h1>
          <p className="hero-subtitle">
            From the streets of the Bronx to global domination. Explore five decades of
            revolutionary music, culture, and the artists who shaped a generation.
          </p>
          <div className="hero-cta">
            <BrutalButton to="/timeline" size="large">
              Explore Timeline
            </BrutalButton>
            <BrutalButton to="/artist/tupac-shakur" variant="secondary" size="large">
              Meet The Legends
            </BrutalButton>
          </div>
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <span className="hero-stat-number">50+</span>
            <span className="hero-stat-label">YEARS OF HISTORY</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-number">5</span>
            <span className="hero-stat-label">DISTINCT ERAS</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-number">15+</span>
            <span className="hero-stat-label">LEGENDARY ARTISTS</span>
          </div>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <span>SCROLL</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  )
}

export default Hero
