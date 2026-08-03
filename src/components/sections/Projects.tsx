"use client"

import { motion } from "framer-motion"
import { PROJECTS } from "@/lib/constants"
import { ProjectCard } from "@/components/ui/ProjectCard"

export function Projects() {
  return (
    <section id="projects" className="relative py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-sm font-mono text-emerald-400 mb-2">03. Projects</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-[var(--foreground)]">
            What I&apos;ve built
          </h3>
          <p className="text-[var(--muted)] mt-3 max-w-xl">
            Side projects I ship on my own time — real products with real users.
          </p>
        </motion.div>

        <div className="space-y-8">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.title}
              {...project}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
