import { Link } from 'react-router'
import './IconicMoments.css'

const moments = [
  {
    year: '1973',
    title: 'The Birth',
    description: 'DJ Kool Herc throws a back-to-school party at 1520 Sedgwick Avenue in the Bronx, inventing the breakbeat and launching hip-hop culture.',
    era: 'old-school',
    eraLabel: 'Old School Era'
  },
  {
    year: '1988',
    title: 'Straight Outta Compton',
    description: 'N.W.A releases their groundbreaking album, bringing West Coast gangsta rap to the mainstream and forever changing hip-hop.',
    era: 'golden-age',
    eraLabel: 'Golden Age'
  },
  {
    year: '1994',
    title: 'Ready to Die',
    description: 'The Notorious B.I.G. drops his debut album, solidifying East Coast dominance and establishing himself as one of the greatest MCs ever.',
    era: 'golden-age',
    eraLabel: 'Golden Age'
  },
  {
    year: '1996',
    title: 'All Eyez on Me',
    description: 'Tupac releases his magnum opus, a double album showcasing his range from party anthems to deep social commentary.',
    era: 'golden-age',
    eraLabel: 'Golden Age'
  },
  {
    year: '2001',
    title: 'The Blueprint',
    description: 'Jay-Z redefines hip-hop production with soul samples and establishes himself as the culture\'s biggest mogul.',
    era: 'bling-era',
    eraLabel: 'Bling Era'
  },
  {
    year: '2010',
    title: 'My Beautiful Dark Twisted Fantasy',
    description: 'Kanye West releases what many consider the greatest hip-hop album of the 2010s, pushing artistic boundaries.',
    era: 'blog-era',
    eraLabel: 'Blog Era'
  },
  {
    year: '2015',
    title: 'To Pimp a Butterfly',
    description: 'Kendrick Lamar creates a politically charged masterpiece that becomes the soundtrack of the Black Lives Matter movement.',
    era: 'streaming-era',
    eraLabel: 'Streaming Era'
  },
  {
    year: '2023',
    title: '50 Years of Hip-Hop',
    description: 'The culture celebrates half a century of innovation, with hip-hop now the most consumed genre globally.',
    era: 'streaming-era',
    eraLabel: 'Streaming Era'
  }
]

function IconicMoments() {
  return (
    <section className="iconic-moments">
      <div className="moments-container">
        <div className="moments-header">
          <h2 className="moments-title">ICONIC MOMENTS_</h2>
          <p className="moments-subtitle">
            The releases and events that defined hip-hop history
          </p>
        </div>

        <div className="moments-grid">
          {moments.map((moment, index) => (
            <Link
              key={index}
              to={`/timeline/${moment.era}`}
              className="moment-card"
            >
              <div className="moment-year">{moment.year}</div>
              <div className="moment-content">
                <span className="moment-era">{moment.eraLabel}</span>
                <h3 className="moment-title">{moment.title}</h3>
                <p className="moment-description">{moment.description}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="moments-cta">
          <Link to="/timeline" className="moments-link">
            Explore Full Timeline →
          </Link>
        </div>
      </div>
    </section>
  )
}

export default IconicMoments
