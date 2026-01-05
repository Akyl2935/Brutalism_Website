import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

// Default configuration
gsap.defaults({
  ease: 'power2.out',
  duration: 0.8
})

// ScrollTrigger defaults
ScrollTrigger.defaults({
  toggleActions: 'play none none reverse'
})

// Refresh ScrollTrigger on route change
export const refreshScrollTrigger = () => {
  ScrollTrigger.refresh()
}

// Kill all ScrollTriggers
export const killAllScrollTriggers = () => {
  ScrollTrigger.getAll().forEach(st => st.kill())
}

export { gsap, ScrollTrigger }
