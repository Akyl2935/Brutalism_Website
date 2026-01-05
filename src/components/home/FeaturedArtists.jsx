import { Link } from 'react-router'
import { artists } from '../../data/artists'
import { getEraById } from '../../data/eras'
import './FeaturedArtists.css'

// Get 10 notable artists across all eras
const notableArtists = [
  'tupac-shakur',
  'notorious-big',
  'jay-z',
  'nas',
  'eminem',
  'kendrick-lamar',
  'kanye-west',
  'drake',
  'j-cole',
  'rakim'
].map(slug => artists.find(a => a.slug === slug)).filter(Boolean)

function FeaturedArtists() {
  return (
    <section className="featured-section">
      <div className="featured-container">
        <div className="featured-header">
          <h2 className="featured-title">LEGENDARY ARTISTS_</h2>
          <p className="featured-subtitle">
            10 artists who shaped hip-hop history
          </p>
        </div>

        <div className="artists-spotlight-grid">
          {notableArtists.map((artist, index) => {
            const era = getEraById(artist.era)
            return (
              <Link
                key={artist.id}
                to={`/artist/${artist.slug}`}
                className="artist-spotlight"
              >
                <div className="spotlight-header">
                  <span className="spotlight-number">#{String(index + 1).padStart(2, '0')}</span>
                  <span className="spotlight-era" style={{ color: era?.color }}>
                    {era?.name || artist.era}
                  </span>
                </div>

                <div className="spotlight-main">
                  <h3 className="spotlight-name">{artist.name}</h3>
                  {artist.aka && artist.aka.length > 0 && (
                    <p className="spotlight-aka">"{artist.aka[0]}"</p>
                  )}
                </div>

                <p className="spotlight-bio">{artist.bio}</p>

                <div className="spotlight-stats">
                  {artist.stats.albumsSold && (
                    <div className="spotlight-stat">
                      <span className="stat-value">{artist.stats.albumsSold}</span>
                      <span className="stat-label">Records Sold</span>
                    </div>
                  )}
                  {artist.stats.grammyWins && (
                    <div className="spotlight-stat">
                      <span className="stat-value">{artist.stats.grammyWins}</span>
                      <span className="stat-label">Grammy Wins</span>
                    </div>
                  )}
                  {artist.stats.studioAlbums && (
                    <div className="spotlight-stat">
                      <span className="stat-value">{artist.stats.studioAlbums}</span>
                      <span className="stat-label">Albums</span>
                    </div>
                  )}
                </div>

                {artist.quote && (
                  <blockquote className="spotlight-quote">
                    "{artist.quote.length > 80 ? artist.quote.substring(0, 80) + '...' : artist.quote}"
                  </blockquote>
                )}

                <div className="spotlight-meta">
                  <span className="meta-birthplace">{artist.birthplace}</span>
                  <span className="meta-arrow">→</span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FeaturedArtists
