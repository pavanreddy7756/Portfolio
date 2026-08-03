"use client"

import { motion } from "framer-motion"
import { BIO, STATS } from "@/lib/constants"
import { AnimatedCounter } from "@/components/ui/AnimatedCounter"
import { TextScramble } from "@/components/ui/TextScramble"

export function About() {
  return (
    <section id="about" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-sm font-mono text-emerald-400 mb-2"><TextScramble text="01. About" /></h2>
          <h3 className="text-3xl md:text-4xl font-bold text-[var(--foreground)]">
            Who I am
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-[1fr,auto] gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p className="text-base md:text-lg text-[var(--muted)] leading-relaxed max-w-2xl">
              {BIO}
            </p>
          </motion.div>

          {/* Avatar placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden md:block"
          >
            <div className="w-48 h-48 rounded-2xl bg-emerald-500/5 border border-[var(--border-color)] flex items-center justify-center">
              <span className="text-4xl font-bold text-emerald-400">PR</span>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
        >
          {STATS.map((stat) => (
            <AnimatedCounter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
