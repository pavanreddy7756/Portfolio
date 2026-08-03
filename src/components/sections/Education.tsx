"use client"

import { motion } from "framer-motion"
import { GraduationCap } from "lucide-react"

export function Education() {
  return (
    <section id="education" className="relative py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-sm font-mono text-indigo-400 mb-2">
            06. Education
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-[var(--foreground)]">
            Academic Background
          </h3>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card gradient-border rounded-2xl p-8"
        >
          <div className="flex items-start gap-4">
            <div className="shrink-0 w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
              <GraduationCap size={24} className="text-indigo-400" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-[var(--foreground)]">
                GITAM University
              </h4>
              <p className="text-sm text-[var(--muted)] mt-1">
                Visakhapatnam, India
              </p>
              <div className="flex flex-wrap gap-3 mt-3">
                <span className="px-3 py-1 text-xs font-medium rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                  B.Tech — Computer Science
                </span>
                <span className="px-3 py-1 text-xs font-medium rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/20">
                  CGPA: 8.04 / 10.0
                </span>
                <span className="px-3 py-1 text-xs font-medium rounded-md bg-[var(--foreground)]/5 text-[var(--muted)] border border-[var(--border-color)]">
                  2020 – 2024
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
