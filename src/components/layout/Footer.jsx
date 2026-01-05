import { Link } from 'react-router'
import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-section">
            <h4 className="footer-title">HIP-HOP LEGENDS_</h4>
            <p className="footer-description">
              Documenting the history and legacy of American hip-hop culture from 1973 to present.
            </p>
          </div>

          <div className="footer-section">
            <h5 className="footer-subtitle">NAVIGATE</h5>
            <nav className="footer-nav">
              <Link to="/">Home</Link>
              <Link to="/timeline">Timeline</Link>
            </nav>
          </div>

          <div className="footer-section">
            <h5 className="footer-subtitle">ERAS</h5>
            <nav className="footer-nav">
              <Link to="/timeline/old-school">Old School (1973-1983)</Link>
              <Link to="/timeline/golden-age">Golden Age (1983-1997)</Link>
              <Link to="/timeline/bling-era">Bling Era (1997-2006)</Link>
              <Link to="/timeline/streaming-era">Streaming Era (2014-Now)</Link>
            </nav>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-divider"></div>
          <div className="footer-copyright">
            <span>&copy; {currentYear} HIP-HOP LEGENDS</span>
            <span className="footer-credit">BUILT WITH RAW ENERGY_</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
