import { useEffect, useRef } from 'react'
import { gsap, killAllScrollTriggers, refreshScrollTrigger } from '../utils/gsapConfig'

export function usePageTransition() {
  const pageRef = useRef(null)

  useEffect(() => {
    if (!pageRef.current) return

    // Kill previous ScrollTriggers
    killAllScrollTriggers()

    // Page enter animation
    const ctx = gsap.context(() => {
      gsap.fromTo(
        pageRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
      )
    }, pageRef)

    // Refresh ScrollTrigger after animation
    setTimeout(() => {
      refreshScrollTrigger()
    }, 100)

    return () => ctx.revert()
  }, [])

  return pageRef
}

export default usePageTransition
