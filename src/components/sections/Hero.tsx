"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { PERSONAL_INFO, ROLES } from "@/lib/constants"
import { Github, Linkedin, Mail, ExternalLink, ChevronDown } from "lucide-react"
import { Terminal } from "@/components/ui/Terminal"
import { MagneticButton } from "@/components/ui/MagneticButton"
import { TextScramble } from "@/components/ui/TextScramble"

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = ROLES[roleIndex]
    let timeout: NodeJS.Timeout

    if (!isDeleting) {
      if (displayText.length < currentRole.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentRole.slice(0, displayText.length + 1))
        }, 80)
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2000)
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1))
        }, 40)
      } else {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % ROLES.length)
      }
    }

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, roleIndex])

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-16">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-mono text-emerald-400 mb-4 tracking-wide">
            Hi, I&apos;m
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-[var(--foreground)] mb-4"
        >
          <TextScramble text={PERSONAL_INFO.name.split(" ").slice(0, -1).join(" ")} />{" "}
          <span className="text-emerald-400">
            <TextScramble text={PERSONAL_INFO.name.split(" ").slice(-1)[0]} />
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="h-10 flex items-center justify-center mb-6"
        >
          <span className="text-xl md:text-2xl text-[var(--muted)]">
            {displayText}
            <span className="inline-block w-0.5 h-6 bg-emerald-400 ml-0.5 animate-pulse" />
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-base md:text-lg text-[var(--muted)] max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          Building multi-agent AI systems at Deloitte USI.
          <br className="hidden sm:inline" />Shipping my own SaaS products on the side.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <MagneticButton href="#projects" className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-lg bg-emerald-500 text-white hover:bg-emerald-600 transition-colors">
            View My Work
            <ExternalLink size={14} />
          </MagneticButton>
          <MagneticButton href="#contact" className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-lg border border-[var(--border-color)] text-[var(--foreground)] hover:border-emerald-500/50 transition-colors">
            Get in Touch
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex items-center justify-center gap-5"
        >
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
          <a
            href={PERSONAL_INFO.product}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors text-sm font-mono"
          >
            speakcv.live
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={20} className="text-[var(--muted)]" />
        </motion.div>
      </motion.div>

      <Terminal />
    </section>
  )
}
