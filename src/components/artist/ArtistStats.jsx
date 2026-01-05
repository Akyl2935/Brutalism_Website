import { useEffect, useRef } from 'react'
import { gsap } from '../../utils/gsapConfig'
import './ArtistStats.css'

function ArtistStats({ artist }) {
  const statsRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.stat-item', {
        scrollTrigger: {
          trigger: statsRef.current,
          start: 'top 80%',
        },
        y: 40,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power2.out'
      })
    }, statsRef)

    return () => ctx.revert()
  }, [])

  if (!artist.stats) return null

  const statsEntries = Object.entries(artist.stats)

  const formatStatLabel = (key) => {
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .toUpperCase()
  }

  return (
    <section className="artist-stats" ref={statsRef}>
      <div className="stats-container">
        <h2 className="stats-title">BY THE NUMBERS_</h2>

        <div className="stats-grid">
          {statsEntries.map(([key, value]) => (
            <div key={key} className="stat-item">
              <span className="stat-value">{value}</span>
              <span className="stat-label">{formatStatLabel(key)}</span>
            </div>
          ))}
        </div>

        {artist.tags && artist.tags.length > 0 && (
          <div className="artist-tags">
            <h3 className="tags-title">TAGS</h3>
            <div className="tags-list">
              {artist.tags.map((tag) => (
                <span key={tag} className="tag-item">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default ArtistStats
