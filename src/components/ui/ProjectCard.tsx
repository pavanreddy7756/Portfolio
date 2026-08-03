"use client"

import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"

interface ProjectCardProps {
  title: string
  tagline: string
  status: string
  url: string
  github: string
  description: string
  features: readonly string[]
  patterns: readonly string[]
  tech: readonly string[]
  index: number
}

export function ProjectCard({
  title,
  tagline,
  status,
  url,
  github,
  description,
  features,
  patterns,
  tech,
  index,
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="glass-card gradient-border rounded-2xl overflow-hidden"
    >
      {/* Header image placeholder */}
      <div className="relative h-48 md:h-56 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 flex items-center justify-center border-b border-[var(--border-color)]">
        <div className="text-center">
          <h3 className="text-2xl font-bold gradient-text">{title}</h3>
          <p className="text-sm text-[var(--muted)] mt-1">{tagline}</p>
        </div>
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 text-xs font-medium rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
            {status}
          </span>
        </div>
      </div>

      <div className="p-6 md:p-8 space-y-6">
        <p className="text-[var(--muted)] leading-relaxed">{description}</p>

        <div>
          <h4 className="text-sm font-semibold text-[var(--foreground)] mb-3">
            Key Features
          </h4>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {features.map((feature, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm text-[var(--muted)]"
              >
                <span className="text-indigo-400 mt-0.5 shrink-0">▹</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-[var(--foreground)] mb-3">
            Architecture Patterns
          </h4>
          <div className="flex flex-wrap gap-2">
            {patterns.map((pattern) => (
              <span
                key={pattern}
                className="px-2.5 py-1 text-xs rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/20"
              >
                {pattern}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-[var(--foreground)] mb-3">
            Tech Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 text-xs rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-indigo-500 text-white hover:bg-indigo-600 transition-colors"
          >
            <ExternalLink size={14} />
            Live Demo
          </a>
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-[var(--border-color)] text-[var(--foreground)] hover:border-indigo-500/50 transition-colors"
          >
            <Github size={14} />
            Source Code
          </a>
        </div>
      </div>
    </motion.div>
  )
}
