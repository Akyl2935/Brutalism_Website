import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../utils/gsapConfig'

export function useScrollTrigger(config = {}) {
  const triggerRef = useRef(null)
  const timelineRef = useRef(null)

  useEffect(() => {
    if (!triggerRef.current) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: config.start || 'top 80%',
          end: config.end || 'bottom 20%',
          toggleActions: config.toggleActions || 'play none none reverse',
          ...config.scrollTrigger
        }
      })

      timelineRef.current = tl

      if (config.animations) {
        config.animations(tl, triggerRef.current)
      }
    }, triggerRef)

    return () => ctx.revert()
  }, [])

  return { triggerRef, timelineRef }
}

export default useScrollTrigger
