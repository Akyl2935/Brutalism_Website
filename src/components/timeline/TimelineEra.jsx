import { Link } from 'react-router'
import { getArtistsByEra } from '../../data/artists'
import './TimelineEra.css'

function TimelineEra({ era, index }) {
  const artists = getArtistsByEra(era.id)

  return (
    <article
      className="timeline-era"
      id={era.id}
      style={{ '--era-color': era.color }}
    >
      <div className="era-container">
        <div className="era-header">
          <div className="era-number">0{index + 1}</div>
          <div className="era-header-content">
            <span className="era-years">{era.years}</span>
            <h2 className="era-title">{era.name}</h2>
            <p className="era-description">{era.description}</p>
          </div>
        </div>

        {/* Long Description */}
        {era.longDescription && (
          <div className="era-long-description">
            {era.longDescription.split('\n\n').map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        )}

        <div className="era-content">
          {/* Key Events with expanded info */}
          <div className="era-events">
            <h3 className="era-section-title">KEY MOMENTS</h3>
            <ul className="era-events-list">
              {era.keyEvents.map((event, i) => (
                <li key={i} className="era-event">
                  {typeof event === 'string' ? (
                    <>
                      <span className="era-event-marker">→</span>
                      <span className="era-event-text">{event}</span>
                    </>
                  ) : (
                    <>
                      <div className="era-event-header">
                        <span className="era-event-year">{event.year}</span>
                        <span className="era-event-title">{event.title}</span>
                      </div>
                      <p className="era-event-description">{event.description}</p>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Artists */}
          <div className="era-artists">
            <h3 className="era-section-title">NOTABLE ARTISTS</h3>
            <div className="era-artists-grid">
              {artists.map((artist) => (
                <Link
                  key={artist.id}
                  to={`/artist/${artist.slug}`}
                  className="era-artist"
                >
                  <span className="era-artist-name">{artist.name}</span>
                  {artist.aka && artist.aka[0] && (
                    <span className="era-artist-aka">{artist.aka[0]}</span>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Characteristics */}
        {era.characteristics && (
          <div className="era-characteristics">
            <h3 className="era-section-title">DEFINING CHARACTERISTICS</h3>
            <ul className="era-characteristics-list">
              {era.characteristics.map((char, i) => (
                <li key={i} className="era-characteristic">
                  <span className="characteristic-marker">■</span>
                  {char}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Defining Albums */}
        {era.definingAlbums && (
          <div className="era-albums">
            <h3 className="era-section-title">DEFINING ALBUMS</h3>
            <ul className="era-albums-list">
              {era.definingAlbums.map((album, i) => (
                <li key={i} className="era-album">
                  {album}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Cultural Impact */}
        {era.culturalImpact && (
          <div className="era-impact">
            <h3 className="era-section-title">CULTURAL IMPACT</h3>
            <p className="era-impact-text">{era.culturalImpact}</p>
          </div>
        )}
      </div>

      <div className="era-divider"></div>
    </article>
  )
}

export default TimelineEra
