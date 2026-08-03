"use client"

export function FloatingOrbs() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-emerald-500/5 blur-[100px] animate-float" />
      <div className="absolute top-3/4 -right-32 w-80 h-80 rounded-full bg-emerald-500/5 blur-[100px] animate-float [animation-delay:2s] [animation-duration:10s]" />
    </div>
  )
}
