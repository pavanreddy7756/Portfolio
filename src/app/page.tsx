import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/sections/Hero"
import { About } from "@/components/sections/About"
import { Experience } from "@/components/sections/Experience"
import { Projects } from "@/components/sections/Projects"
import { Skills } from "@/components/sections/Skills"
import { Recognition } from "@/components/sections/Recognition"
import { Education } from "@/components/sections/Education"
import { Contact } from "@/components/sections/Contact"
import { Footer } from "@/components/Footer"
import { FloatingOrbs } from "@/components/ui/FloatingOrbs"
import { CursorGlow } from "@/components/ui/CursorGlow"
import { ScrollProgress } from "@/components/ui/ScrollProgress"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <ScrollProgress />
      <CursorGlow />
      <FloatingOrbs />
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Recognition />
      <Education />
      <Contact />
      <Footer />
    </main>
  )
}
