import { useEffect, useRef } from 'react'
import { gsap } from '../../utils/gsapConfig'
import './Discography.css'

function Discography({ artist }) {
  const discRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.disco-item', {
        scrollTrigger: {
          trigger: discRef.current,
          start: 'top 80%',
        },
        y: 30,
        opacity: 0,
        duration: 0.4,
        stagger: 0.1,
        ease: 'power2.out'
      })
    }, discRef)

    return () => ctx.revert()
  }, [])

  if (!artist.discography || artist.discography.length === 0) {
    return null
  }

  return (
    <section className="discography" ref={discRef}>
      <div className="disco-container">
        <h2 className="disco-title">DISCOGRAPHY_</h2>

        <div className="disco-grid">
          {artist.discography.map((album, index) => (
            <div key={index} className="disco-item">
              <div className="disco-item-year">{album.year}</div>
              <div className="disco-item-content">
                <h3 className="disco-item-title">{album.title}</h3>
                <span className="disco-item-type">{album.type}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Discography
