"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { TERMINAL_COMMANDS } from "@/lib/constants"

export function Terminal() {
  const [history, setHistory] = useState<{ input: string; output: string }[]>([])
  const [input, setInput] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [history])

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase()
    if (!trimmed) return

    if (trimmed === "clear") {
      setHistory([])
      setInput("")
      return
    }

    const output = TERMINAL_COMMANDS[trimmed] || `Command not found: ${trimmed}. Type "help" for available commands.`
    setHistory((prev) => [...prev, { input: cmd.trim(), output }])
    setInput("")
  }

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full glass-card flex items-center justify-center hover:border-emerald-500/50 transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Toggle terminal"
      >
        <span className="font-mono text-sm text-emerald-400">&gt;_</span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-20 right-6 z-50 w-[380px] max-w-[calc(100vw-3rem)] rounded-xl overflow-hidden border border-[var(--border-color)] bg-[#0d0d0d] shadow-2xl"
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--border-color)] bg-[#111]">
              <div className="flex gap-1.5">
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500"
                />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-xs text-[var(--muted)] font-mono ml-2">
                pavan@portfolio ~ %
              </span>
            </div>

            <div
              ref={scrollRef}
              className="p-4 h-64 overflow-y-auto font-mono text-sm space-y-2"
            >
              <p className="text-[var(--muted)]">
                Welcome! Type &quot;help&quot; for commands.
              </p>
              {history.map((entry, i) => (
                <div key={i}>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400">❯</span>
                    <span className="text-[var(--foreground)]">{entry.input}</span>
                  </div>
                  <pre className="text-[var(--muted)] whitespace-pre-wrap ml-4 mt-1">
                    {entry.output}
                  </pre>
                </div>
              ))}
              <div className="flex items-center gap-2">
                <span className="text-emerald-400">❯</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleCommand(input)
                  }}
                  className="flex-1 bg-transparent outline-none text-[var(--foreground)] caret-emerald-400"
                  autoFocus
                  spellCheck={false}
                  aria-label="Terminal input"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
