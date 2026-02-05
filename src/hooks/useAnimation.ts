import { useEffect, useRef } from 'react'

export function useScrollAnimation(threshold: number = 0.1) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
          }
        })
      },
      { threshold }
    )

    observer.observe(element)

    return () => {
      if (element) {
        observer.unobserve(element)
      }
    }
  }, [threshold])

  return ref
}

export function fadeInUp(duration: number = 0.6) {
  return {
    animation: `fadeInUp ${duration}s ease-out forwards`
  }
}

export function fadeInDown(duration: number = 0.6) {
  return {
    animation: `fadeInDown ${duration}s ease-out forwards`
  }
}

export function fadeInLeft(duration: number = 0.6) {
  return {
    animation: `fadeInLeft ${duration}s ease-out forwards`
  }
}

export function fadeInRight(duration: number = 0.6) {
  return {
    animation: `fadeInRight ${duration}s ease-out forwards`
  }
}

export function scaleIn(duration: number = 0.6) {
  return {
    animation: `scaleIn ${duration}s ease-out forwards`
  }
}
