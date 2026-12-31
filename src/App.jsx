import { Navbar } from "@/layout/Navbar"
import { Hero } from "@/sections/Hero"
import { About } from "@/sections/About"
import { Skills } from "@/sections/Skills"
import { FeaturedProject } from "@/sections/FeaturedProject";
import { Projects } from "@/sections/Projects"
import { Experience } from "@/sections/Experience"
import { Contact } from "@/sections/Contact"
import { Footer } from "./layout/Footer"
import { ScrollProgress } from "@/components/ScrollProgress"
import { useReveal } from "@/hooks/useReveal"
import { Cover } from "@/sections/Cover"

function App() {
  useReveal()

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Cover />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-primary focus:px-5 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar/>
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <FeaturedProject />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
