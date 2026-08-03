"use client"

import { useEffect, useRef } from "react"

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) return

    const el = glowRef.current
    if (!el) return

    let visible = false

    const handleMove = (e: MouseEvent) => {
      if (!visible) {
        el.style.opacity = "1"
        visible = true
      }
      el.style.transform = `translate(${e.clientX - 160}px, ${e.clientY - 160}px)`
    }

    const handleLeave = () => {
      el.style.opacity = "0"
      visible = false
    }

    window.addEventListener("mousemove", handleMove, { passive: true })
    document.addEventListener("mouseleave", handleLeave)

    return () => {
      window.removeEventListener("mousemove", handleMove)
      document.removeEventListener("mouseleave", handleLeave)
    }
  }, [])

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 hidden md:block"
      aria-hidden="true"
    >
      <div
        ref={glowRef}
        className="w-80 h-80 rounded-full bg-emerald-500/[0.04] blur-[80px] opacity-0 will-change-transform"
      />
    </div>
  )
}
