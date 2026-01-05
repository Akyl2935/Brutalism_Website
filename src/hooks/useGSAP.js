import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../utils/gsapConfig'

export function useGSAP(animationCallback, dependencies = []) {
  const elementRef = useRef(null)

  useEffect(() => {
    if (!elementRef.current) return

    const ctx = gsap.context(() => {
      animationCallback(elementRef.current, gsap, ScrollTrigger)
    }, elementRef)

    return () => ctx.revert()
  }, dependencies)

  return elementRef
}

export default useGSAP
