import { Button } from "@/components/Button"
import { Logo } from "@/components/Logo"
import { Briefcase, Code2, Mail, Menu, User, X, Wrench } from "lucide-react"
import { useEffect, useState } from "react"

const navLinks = [
  {href : "#about", label : "About", icon : User},
  {href : "#skills", label : "Skills", icon : Wrench},
  {href : "#projects", label : "Projects", icon : Code2},
  {href : "#experience", label : "Experience", icon : Briefcase},
  {href : "#contact", label : "Contact", icon : Mail},
]
export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeId, setActiveId] = useState("")
  useEffect(()=>{
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      if (window.scrollY < 120) setActiveId("")
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  },[])
  // Highlight the link of the section that is currently in the middle of the screen
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(`#${entry.target.id}`)
        })
      },
      { rootMargin: "-45% 0px -50% 0px" }
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "glass-strong py-3" : " bg-transparent py-5"}`}>
      <nav className="container flex justify-between items-center mx-auto px-6">
        <a
          href="#"
          aria-label="Zaid Jamous, back to top"
          className="group flex items-center gap-3"
        >
          <Logo className="h-7 w-auto text-foreground transition-transform duration-300 group-hover:scale-105" />
          <span className="flex md:hidden lg:flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight">Zaid Jamous</span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              Full-Stack Developer
            </span>
          </span>
        </a>
        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          <div className="glass rounded-full px-2 py-1 flex items-center gap-1">
            {navLinks.map((link,i) => (
              <a
                href={link.href}
                key={i}
                aria-current={activeId === link.href ? "true" : undefined}
                className={`px-4 py-2 text-sm rounded-full transition-colors hover:text-foreground hover:bg-surface ${activeId === link.href ? "text-foreground bg-surface" : "text-muted-foreground"}`}
              >
                {activeId === link.href && (
                  <span aria-hidden="true" className="mr-2 inline-block h-1 w-1 rounded-full bg-crimson-glow align-middle" />
                )}
                {link.label}
              </a>
            ))}
          </div>
        </div>
        {/* CTA Button */}
        <div className="hidden md:block">
          <Button size="sm" href="#contact">Let's Talk</Button>
        </div>
        {/* Mobile Menu Button */}
        <button className="md:hidden p-2 text-foreground cursor-pointer"
        aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        aria-expanded={isMobileMenuOpen}
        onClick={()=> setIsMobileMenuOpen((prev) => !prev)}>
          {isMobileMenuOpen ? <X size={24}/> : <Menu size={24} /> }
        </button>
      </nav>
      {/* Mobile Menu*/}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-strong animate-fade-in rounded-b-2xl overflow-hidden">
          <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link,i) => {
              const Icon = link.icon
              return (
                <a 
                  key={i} 
                  href={link.href}
                  onClick={()=> setIsMobileMenuOpen(false)}
                  aria-current={activeId === link.href ? "true" : undefined}
                  className={`flex items-center gap-3 text-lg hover:text-foreground py-2 ${activeId === link.href ? "text-foreground" : "text-muted-foreground"}`}
                >
                  <Icon size={20} />
                  <span>{link.label}</span>
                </a>
              )
            })}
            <Button href="#contact" onClick={()=> setIsMobileMenuOpen(false)}>Let's Talk</Button>
          </div>
        </div>
      )}
    </header>
  )
}