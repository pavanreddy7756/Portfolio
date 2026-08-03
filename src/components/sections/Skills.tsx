"use client"

import { motion } from "framer-motion"
import { SKILLS } from "@/lib/constants"
import { BentoGrid, BentoCard } from "@/components/ui/BentoGrid"
import { TextScramble } from "@/components/ui/TextScramble"

const gridSpans: Record<string, string> = {
  "AI & LLMs": "md:col-span-2",
  Languages: "md:col-span-1",
  Backend: "md:col-span-1",
  Frontend: "md:col-span-1",
  Databases: "md:col-span-1",
  "Infrastructure & Tools": "md:col-span-1",
  "Core Engineering": "md:col-span-2",
}

export function Skills() {
  const categories = Object.entries(SKILLS) as [string, readonly string[]][]

  return (
    <section id="skills" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-sm font-mono text-emerald-400 mb-2"><TextScramble text="04. Skills" /></h2>
          <h3 className="text-3xl md:text-4xl font-bold text-[var(--foreground)]">
            Tech I work with
          </h3>
        </motion.div>

        <BentoGrid>
          {categories.map(([category, skills], i) => (
            <BentoCard
              key={category}
              title={category}
              className={gridSpans[category] || ""}
              index={i}
            >
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.1, rotate: Math.random() > 0.5 ? 2 : -2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className="px-2.5 py-1.5 text-xs rounded-md bg-[var(--foreground)]/5 text-[var(--muted)] border border-[var(--border-color)] hover:border-emerald-500/30 hover:text-emerald-300 transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </BentoCard>
          ))}
        </BentoGrid>
      </div>
    </section>
  )
}
