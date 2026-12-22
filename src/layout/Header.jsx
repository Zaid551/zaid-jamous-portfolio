import { Button } from "@/components/Button"
import { Logo } from "@/components/Logo"
import { Briefcase, Code2, House, Mail, Menu, User, X } from "lucide-react"
import { useEffect, useState } from "react"

const navLinks = [
  {href : "#home", label : "Home", icon : House},
  {href : "#about", label : "About", icon : User},
  {href : "#projects", label : "Projects", icon : Code2},
  {href : "#experience", label : "Experience", icon : Briefcase},
  {href : "#contact", label : "Contact", icon : Mail},
]
export const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  useEffect(()=>{
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  },[])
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
              <a href={link.href} key={i} className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface">{link.label}</a>
            ))}
          </div>
        </div>
        {/* CTA Button */}
        <div className="hidden md:block">
          <Button size="sm" href="#contact">Contact Me</Button>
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
                  className="flex items-center gap-3 text-lg text-muted-foreground hover:text-foreground py-2"
                >
                  <Icon size={20} />
                  <span>{link.label}</span>
                </a>
              )
            })}
            <Button href="#contact" onClick={()=> setIsMobileMenuOpen(false)}>Contact Me</Button>
          </div>
        </div>
      )}
    </header>
  )
}