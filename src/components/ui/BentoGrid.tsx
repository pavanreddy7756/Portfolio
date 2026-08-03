"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { ReactNode } from "react"

interface BentoGridProps {
  children: ReactNode
  className?: string
}

export function BentoGrid({ children, className }: BentoGridProps) {
  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-3 gap-4", className)}>
      {children}
    </div>
  )
}

interface BentoCardProps {
  title: string
  children: ReactNode
  className?: string
  index?: number
}

export function BentoCard({ title, children, className, index = 0 }: BentoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn("glass-card gradient-border p-6 rounded-2xl", className)}
    >
      <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-4">
        {title}
      </h3>
      {children}
    </motion.div>
  )
}
