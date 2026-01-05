import { useEffect, useRef } from 'react'
import { gsap } from '../../utils/gsapConfig'
import './ArtistBio.css'

function ArtistBio({ artist }) {
  const bioRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.bio-content', {
        scrollTrigger: {
          trigger: bioRef.current,
          start: 'top 80%',
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out'
      })

      gsap.from('.bio-quote', {
        scrollTrigger: {
          trigger: '.bio-quote',
          start: 'top 85%',
        },
        x: -30,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out'
      })
    }, bioRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="artist-bio" ref={bioRef}>
      <div className="bio-container">
        <h2 className="bio-title">BIOGRAPHY_</h2>

        <div className="bio-content">
          <p className="bio-text">{artist.bio}</p>
        </div>

        {artist.quote && (
          <blockquote className="bio-quote">
            <span className="quote-mark">"</span>
            <p className="quote-text">{artist.quote}</p>
            <cite className="quote-author">— {artist.name}</cite>
          </blockquote>
        )}
      </div>
    </section>
  )
}

export default ArtistBio
