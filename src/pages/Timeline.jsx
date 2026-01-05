import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router'
import { gsap, ScrollTrigger } from '../utils/gsapConfig'
import { usePageTransition } from '../hooks/usePageTransition'
import TimelineEra from '../components/timeline/TimelineEra'
import TimelineNav from '../components/timeline/TimelineNav'
import { eras } from '../data/eras'
import timelineHeroBg from '../assets/images/timeline-hero-bg.jpg'
import './Timeline.css'

function Timeline() {
  const pageRef = usePageTransition()
  const { era: eraParam } = useParams()
  const [activeEra, setActiveEra] = useState(eras[0].id)
  const headerRef = useRef(null)

  // Scroll to specific era if URL param provided
  useEffect(() => {
    if (eraParam) {
      setTimeout(() => {
        const element = document.getElementById(eraParam)
        if (element) {
          const headerOffset = 100
          const elementPosition = element.getBoundingClientRect().top
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
        }
      }, 500)
    }
  }, [eraParam])

  // Track active era on scroll
  useEffect(() => {
    const ctx = gsap.context(() => {
      eras.forEach((era) => {
        ScrollTrigger.create({
          trigger: `#${era.id}`,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActiveEra(era.id),
          onEnterBack: () => setActiveEra(era.id),
        })
      })
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <div className="timeline-page" ref={pageRef}>
      <header className="timeline-header" ref={headerRef}>
        <div className="timeline-header-background">
          <img src={timelineHeroBg} alt="" className="timeline-header-bg-image" />
          <div className="timeline-header-bg-overlay"></div>
        </div>
        <div className="timeline-header-container">
          <h1 className="timeline-header-title">
            THE HISTORY OF<br />HIP-HOP_
          </h1>
          <p className="timeline-header-intro">
            From a block party in the Bronx to the most dominant genre on the planet.
            Explore five decades of revolutionary music, cultural movements, and the
            artists who changed the world.
          </p>
          <div className="timeline-header-stats">
            <div className="header-stat">
              <span className="header-stat-value">1973</span>
              <span className="header-stat-label">BIRTH YEAR</span>
            </div>
            <div className="header-stat">
              <span className="header-stat-value">5</span>
              <span className="header-stat-label">ERAS</span>
            </div>
            <div className="header-stat">
              <span className="header-stat-value">50+</span>
              <span className="header-stat-label">YEARS</span>
            </div>
          </div>
        </div>
      </header>

      <TimelineNav activeEra={activeEra} />

      <div className="timeline-eras">
        {eras.map((era, index) => (
          <TimelineEra key={era.id} era={era} index={index} />
        ))}
      </div>
    </div>
  )
}

export default Timeline
