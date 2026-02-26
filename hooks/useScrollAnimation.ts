import { useRef, useEffect, useState } from "react"

interface ScrollAnimationOptions {
  threshold?: number | number[]
  rootMargin?: string
  triggerOnce?: boolean
  delay?: number
  duration?: number
  variant?: 
    | "reveal"
    | "fadeIn"
    | "slideIn"
    | "scaleReveal"
    | "walkIn"
    | "flow"
    | "emerge"
}

export function useScrollAnimation(options: ScrollAnimationOptions = {}) {
  const {
    threshold = 0.15,
    rootMargin = "-50px",
    triggerOnce = true,
    delay = 0,
    duration = 0.7,
    variant = "reveal",
  } = options

  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    if (!ref.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (triggerOnce) {
            observer.unobserve(entry.target)
          }
        } else if (!triggerOnce) {
          setIsVisible(false)
        }
      },
      {
        threshold: Array.isArray(threshold) ? threshold : [threshold],
        rootMargin,
      }
    )

    observer.observe(ref.current)

    return () => observer.disconnect()
  }, [threshold, rootMargin, triggerOnce])

  // Smooth scroll progress tracking
  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return

      const rect = ref.current.getBoundingClientRect()
      const elementTop = rect.top
      const elementHeight = rect.height
      const windowHeight = window.innerHeight

      const progress = Math.max(
        0,
        Math.min(1, (windowHeight - elementTop) / (elementHeight + windowHeight))
      )

      setScrollProgress(progress)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const animationClass = `story-${variant}`

  const style = {
    "--animation-delay": `${delay}ms`,
    "--animation-duration": `${duration}s`,
    "--scroll-progress": scrollProgress,
  } as React.CSSProperties

  return { ref, isVisible, animationClass, style, scrollProgress }
}

export function useParallax(speed: number = 0.3) {
  const ref = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return

      const scrollY = window.scrollY
      const elementTop = ref.current.offsetTop
      const elementHeight = ref.current.offsetHeight
      const windowHeight = window.innerHeight

      const elementCenter = elementTop + elementHeight / 2
      const windowCenter = scrollY + windowHeight / 2
      const distance = elementCenter - windowCenter

      // Smooth, subtle parallax movement for storytelling
      setOffset(distance * speed * 0.5)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [speed])

  const style = {
    transform: `translateY(${offset}px)`,
  } as React.CSSProperties

  return { ref, offset, style }
}

export function useScrollCounter(end: number, duration: number = 2000) {
  const ref = useRef<HTMLDivElement>(null)
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (!ref.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.5 }
    )

    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    let start = 0
    const increment = end / (duration / 16)

    const interval = setInterval(() => {
      start += increment

      if (start >= end) {
        setCount(end)
        clearInterval(interval)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)

    return () => clearInterval(interval)
  }, [isVisible, end, duration])

  return { ref, count }
}