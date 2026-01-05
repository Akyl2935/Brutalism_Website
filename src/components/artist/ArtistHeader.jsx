import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { gsap } from '../../utils/gsapConfig'
import { getEraById } from '../../data/eras'
import './ArtistHeader.css'

function ArtistHeader({ artist }) {
  const headerRef = useRef(null)
  const era = getEraById(artist.era)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 })

      tl.from('.artist-header-era', {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out'
      })
      .from('.artist-header-name', {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: 'power4.out'
      }, '-=0.3')
      .from('.artist-header-aka', {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out'
      }, '-=0.4')
      .from('.artist-header-meta span', {
        y: 20,
        opacity: 0,
        duration: 0.4,
        stagger: 0.1,
        ease: 'power2.out'
      }, '-=0.2')
    }, headerRef)

    return () => ctx.revert()
  }, [artist])

  const formatDate = (dateStr) => {
    if (!dateStr) return null
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <header
      className="artist-header"
      ref={headerRef}
      style={{ '--era-color': era?.color || '#000' }}
    >
      <div className="artist-header-container">
        <Link to="/timeline" className="artist-header-back">
          ← BACK TO TIMELINE
        </Link>

        <div className="artist-header-content">
          <Link
            to={`/timeline/${artist.era}`}
            className="artist-header-era"
          >
            {era?.name || artist.era}
          </Link>

          <h1 className="artist-header-name">{artist.name}</h1>

          {artist.aka && artist.aka.length > 0 && (
            <div className="artist-header-aka">
              aka {artist.aka.join(' / ')}
            </div>
          )}

          <div className="artist-header-meta">
            <span className="meta-item">
              <span className="meta-label">BORN</span>
              <span className="meta-value">{formatDate(artist.born)}</span>
            </span>
            {artist.died && (
              <span className="meta-item">
                <span className="meta-label">DIED</span>
                <span className="meta-value">{formatDate(artist.died)}</span>
              </span>
            )}
            <span className="meta-item">
              <span className="meta-label">FROM</span>
              <span className="meta-value">{artist.birthplace}</span>
            </span>
          </div>
        </div>

        <div className="artist-header-placeholder">
          <span className="placeholder-initials">
            {artist.name.split(' ').map(n => n[0]).join('')}
          </span>
        </div>
      </div>
    </header>
  )
}

export default ArtistHeader
