"use client"

import { useEffect, useRef, useState } from "react"
import { useInView } from "@/hooks/useInView"

interface AnimatedCounterProps {
  value: number
  suffix?: string
  label: string
  duration?: number
}

export function AnimatedCounter({ value, suffix = "", label, duration = 2000 }: AnimatedCounterProps) {
  const [count, setCount] = useState(0)
  const { ref, isInView } = useInView(0.3)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (!isInView || hasAnimated.current) return
    hasAnimated.current = true

    const startTime = Date.now()
    const step = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * value))

      if (progress < 1) {
        requestAnimationFrame(step)
      } else {
        setCount(value)
      }
    }
    requestAnimationFrame(step)
  }, [isInView, value, duration])

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl md:text-4xl font-bold text-emerald-400">
        {value < 10 ? (count === 0 && !hasAnimated.current ? "0" : `<${count}`) : count.toLocaleString()}
        {suffix}
      </div>
      <p className="text-sm text-[var(--muted)] mt-1">{label}</p>
    </div>
  )
}
