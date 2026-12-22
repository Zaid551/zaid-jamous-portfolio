import { useLayoutEffect } from "react"

// Elements with .animate-fade-in that start below the fold wait (paused, invisible)
// until the visitor scrolls to them, so the animation is actually seen.
// Elements already on screen, or above it (e.g. after jumping to a section), play/show normally.
export const useReveal = () => {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const pending = new Set()
    document.querySelectorAll(".animate-fade-in").forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.setAttribute("data-reveal", "pending")
        pending.add(el)
      }
    })
    if (pending.size === 0) return

    let frame = 0
    const check = () => {
      frame = 0
      pending.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
          el.removeAttribute("data-reveal")
          pending.delete(el)
        }
      })
      if (pending.size === 0) stop()
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    const stop = () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      stop()
      cancelAnimationFrame(frame)
      pending.forEach((el) => el.removeAttribute("data-reveal"))
    }
  }, [])
}
