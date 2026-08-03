"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { PERSONAL_INFO } from "@/lib/constants"
import { Send, Mail, MapPin, Phone, Github, Linkedin } from "lucide-react"

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const mailtoLink = `mailto:${PERSONAL_INFO.email}?subject=Portfolio Contact from ${formState.name}&body=${encodeURIComponent(formState.message)}%0A%0AFrom: ${formState.email}`
    window.open(mailtoLink, "_blank")
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-sm font-mono text-emerald-400 mb-2">
            07. Contact
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-[var(--foreground)]">
            Let&apos;s build something together
          </h3>
          <p className="text-[var(--muted)] mt-3 max-w-lg mx-auto">
            I&apos;m always interested in new opportunities, collaborations, or
            just talking about engineering and AI systems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-[1fr,1.2fr] gap-8">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <div className="glass-card rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <Mail size={18} className="text-emerald-400" />
              </div>
              <div>
                <p className="text-xs text-[var(--muted)]">Email</p>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-sm text-[var(--foreground)] hover:text-emerald-400 transition-colors"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </div>

            <div className="glass-card rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <Phone size={18} className="text-emerald-400" />
              </div>
              <div>
                <p className="text-xs text-[var(--muted)]">Phone</p>
                <p className="text-sm text-[var(--foreground)]">
                  {PERSONAL_INFO.phone}
                </p>
              </div>
            </div>

            <div className="glass-card rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <MapPin size={18} className="text-emerald-400" />
              </div>
              <div>
                <p className="text-xs text-[var(--muted)]">Location</p>
                <p className="text-sm text-[var(--foreground)]">
                  {PERSONAL_INFO.location}
                </p>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg glass-card flex items-center justify-center text-[var(--muted)] hover:text-[var(--foreground)] hover:border-emerald-500/30 transition-colors"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg glass-card flex items-center justify-center text-[var(--muted)] hover:text-[var(--foreground)] hover:border-emerald-500/30 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="glass-card rounded-2xl p-6 space-y-4"
          >
            <div>
              <label
                htmlFor="name"
                className="text-xs text-[var(--muted)] mb-1.5 block"
              >
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={formState.name}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, name: e.target.value }))
                }
                className="w-full px-4 py-2.5 rounded-lg bg-[var(--foreground)]/5 border border-[var(--border-color)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/50 focus:outline-none focus:border-emerald-500/50 transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="text-xs text-[var(--muted)] mb-1.5 block"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={formState.email}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, email: e.target.value }))
                }
                className="w-full px-4 py-2.5 rounded-lg bg-[var(--foreground)]/5 border border-[var(--border-color)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/50 focus:outline-none focus:border-emerald-500/50 transition-colors"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="text-xs text-[var(--muted)] mb-1.5 block"
              >
                Message
              </label>
              <textarea
                id="message"
                required
                rows={4}
                value={formState.message}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, message: e.target.value }))
                }
                className="w-full px-4 py-2.5 rounded-lg bg-[var(--foreground)]/5 border border-[var(--border-color)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/50 focus:outline-none focus:border-emerald-500/50 transition-colors resize-none"
                placeholder="What's on your mind?"
              />
            </div>
            <button
              type="submit"
              disabled={submitted}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium rounded-lg bg-emerald-500 text-white hover:bg-emerald-600 disabled:opacity-50 transition-colors"
            >
              {submitted ? (
                "Opening email client..."
              ) : (
                <>
                  Send Message
                  <Send size={14} />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
