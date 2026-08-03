"use client"

import { motion } from "framer-motion"
import { EXPERIENCE } from "@/lib/constants"
import { TimelineItem } from "@/components/ui/TimelineItem"
import { TextScramble } from "@/components/ui/TextScramble"

export function Experience() {
  return (
    <section id="experience" className="relative py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-sm font-mono text-emerald-400 mb-2"><TextScramble text="02. Experience" /></h2>
          <h3 className="text-3xl md:text-4xl font-bold text-[var(--foreground)]">
            Where I&apos;ve worked
          </h3>
        </motion.div>

        <div className="relative">
          {EXPERIENCE.map((exp, i) => (
            <TimelineItem
              key={`${exp.company}-${exp.period}`}
              role={exp.role}
              company={exp.company}
              location={exp.location}
              period={exp.period}
              domains={exp.domains}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
