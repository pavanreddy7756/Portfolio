"use client"

import { motion } from "framer-motion"
import { CERTIFICATIONS } from "@/lib/constants"
import { Award, Trophy } from "lucide-react"

export function Recognition() {
  return (
    <section id="recognition" className="relative py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-sm font-mono text-indigo-400 mb-2">
            05. Recognition
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-[var(--foreground)]">
            Awards & Certifications
          </h3>
        </motion.div>

        {/* Spot Award */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card gradient-border rounded-2xl p-8 mb-8"
        >
          <div className="flex items-start gap-4">
            <div className="shrink-0 w-12 h-12 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
              <Trophy size={24} className="text-yellow-400" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-[var(--foreground)]">
                Spot Award for Excellence{" "}
                <span className="gradient-text">× 3</span>
              </h4>
              <p className="text-sm text-indigo-400 mt-1">Deloitte USI</p>
              <p className="text-[var(--muted)] mt-3 leading-relaxed">
                Monetary recognition for high-impact AI delivery and performance
                optimization. A competitive award given to top performers for
                exceptional contributions to project delivery.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Certifications */}
        <div className="grid md:grid-cols-2 gap-4">
          {CERTIFICATIONS.map((cert, i) => (
            <motion.div
              key={cert.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="glass-card gradient-border rounded-2xl p-6"
            >
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 group"
              >
                <div className="shrink-0 w-10 h-10 rounded-lg bg-[var(--foreground)]/5 border border-[var(--border-color)] flex items-center justify-center">
                  <svg
                    viewBox="0 0 16 16"
                    width="20"
                    height="20"
                    fill="currentColor"
                    className="text-[var(--foreground)]"
                  >
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--foreground)] group-hover:text-indigo-400 transition-colors">
                    {cert.title}
                  </h4>
                  <p className="text-xs font-mono text-indigo-400 mt-0.5">
                    {cert.code}
                  </p>
                  <p className="text-sm text-[var(--muted)] mt-2">
                    {cert.description}
                  </p>
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
