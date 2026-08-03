"use client"

import { useEffect, useRef, useState } from "react"
import { useInView } from "@/hooks/useInView"

interface TextScrambleProps {
  text: string
  className?: string
}

const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*"

export function TextScramble({ text, className }: TextScrambleProps) {
  const [display, setDisplay] = useState(text)
  const { ref, isInView } = useInView(0.5)
  const hasPlayed = useRef(false)
  const frameRef = useRef<number>()

  useEffect(() => {
    if (!isInView || hasPlayed.current) return
    hasPlayed.current = true

    let iteration = 0
    const scramble = () => {
      const result = text
        .split("")
        .map((char, i) => {
          if (char === " ") return " "
          if (i < iteration) return text[i]
          return chars[Math.floor(Math.random() * chars.length)]
        })
        .join("")

      setDisplay(result)

      if (iteration < text.length) {
        iteration += 0.5
        frameRef.current = requestAnimationFrame(scramble)
      }
    }

    frameRef.current = requestAnimationFrame(scramble)
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [isInView, text])

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  )
}
