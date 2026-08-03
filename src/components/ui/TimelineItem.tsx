"use client"

import { motion } from "framer-motion"
import { ReactNode, useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface TimelineItemProps {
  role: string
  company: string
  location: string
  period: string
  domains: readonly {
    title: string
    bullets: readonly string[]
  }[]
  index: number
}

export function TimelineItem({
  role,
  company,
  location,
  period,
  domains,
  index,
}: TimelineItemProps) {
  const [expanded, setExpanded] = useState(index === 0)

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="relative pl-8 pb-12 last:pb-0"
    >
      {/* Timeline line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500 via-purple-500 to-transparent" />
      {/* Timeline dot */}
      <div className="absolute left-0 top-1 w-2 h-2 -translate-x-[3px] rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]" />

      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left group"
        aria-expanded={expanded}
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 mb-2">
          <div>
            <h3 className="text-lg font-semibold text-[var(--foreground)] group-hover:text-indigo-400 transition-colors">
              {role}
            </h3>
            <p className="text-sm text-[var(--muted)]">
              {company} · {location}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-md">
              {period}
            </span>
            <ChevronDown
              size={16}
              className={cn(
                "text-[var(--muted)] transition-transform",
                expanded && "rotate-180"
              )}
            />
          </div>
        </div>
      </button>

      <motion.div
        initial={false}
        animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <div className="space-y-4 pt-3">
          {domains.map((domain, i) => (
            <div key={i} className="glass-card p-4 rounded-xl">
              <h4 className="text-sm font-semibold text-indigo-300 mb-2">
                {domain.title}
              </h4>
              <ul className="space-y-1.5">
                {domain.bullets.map((bullet, j) => (
                  <li
                    key={j}
                    className="flex items-start gap-2 text-sm text-[var(--muted)]"
                  >
                    <span className="text-indigo-400 mt-0.5 shrink-0">▹</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
