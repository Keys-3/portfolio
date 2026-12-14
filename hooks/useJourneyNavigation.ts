import { useEffect } from "react"
import { gsap } from "gsap"

// Animate only intentional section jumps. Native scrolling remains in control
// for wheel gestures, touch, keyboard navigation and browser history.
export function useJourneyNavigation() {
  useEffect(() => {
    let tween: gsap.core.Tween | undefined
    const cancel = () => { tween?.kill() }
    function navigate(event: MouseEvent) {
      if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey ||
          event.shiftKey || event.altKey || !(event.target instanceof Element) ||
          matchMedia("(prefers-reduced-motion: reduce)").matches) return
      const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"]')
      const section = anchor && document.getElementById(anchor.hash.slice(1))
      if (!anchor || !section?.matches("main > section")) return
      event.preventDefault()
      cancel()
      const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
      const end = Math.max(0,section.getBoundingClientRect().top + scrollY - offset)
      const position = { y: scrollY }
      if (location.hash !== anchor.hash) history.pushState(null,"",anchor.hash)
      tween = gsap.to(position, {
        y: end,
        duration: Math.min(2.3,.55+.42*Math.sqrt(Math.abs(end-scrollY)/innerHeight)),
        ease: "sine.inOut",
        onUpdate: () => window.scrollTo({top:position.y,behavior:"instant"}),
        onComplete: () => {
          section.tabIndex=-1
          section.focus({preventScroll:true})
        }
      })
    }
    document.addEventListener("click",navigate)
    const interrupts = ["wheel","touchstart","pointerdown","keydown","popstate"]
    interrupts.forEach(name=>window.addEventListener(name,cancel,{passive:true}))
    return () => {
      cancel()
      document.removeEventListener("click",navigate)
      interrupts.forEach(name=>window.removeEventListener(name,cancel))
    }
  },[])
}
