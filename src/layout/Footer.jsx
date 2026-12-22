import { Heart } from "lucide-react"
import { Logo } from "@/components/Logo"
import { GithubLogo, LinkedinLogo } from "@phosphor-icons/react"
import GlowingAshBackground from "../components/GlowingAshBackground"

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
]

const socials = [
  { icon: GithubLogo, href: "https://github.com/Zaid551", label: "GitHub" },
  {
    icon: LinkedinLogo,
    href: "https://linkedin.com/in/zaid-jamous-530543273",
    label: "LinkedIn",
  },
]

export const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative border-t border-border">
       {/* Flaking ash */}
              <GlowingAshBackground count={14} className="opacity-70"/>
      <div className="container mx-auto px-6 py-10">
       
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a
            href="#"
            aria-label="Zaid Jamous, back to top"
            className="group flex items-center gap-4"
          >
            <Logo className="h-9 w-auto text-foreground transition-transform duration-300 group-hover:scale-105" />
            <span className="flex flex-col leading-tight text-left">
              <span className="font-semibold tracking-tight">Zaid Jamous</span>
              <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Junior Full-Stack Developer
              </span>
            </span>
          </a>

          {/* Links */}
          <nav
            aria-label="Footer"
            className="flex flex-wrap justify-center gap-x-6 gap-y-2"
          >
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-accent-text transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="p-2 rounded-full glass hover:text-accent-text hover:bg-primary/10 transition-all duration-300"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>
            © {currentYear} Zaid Jamous. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1">
            Built with <span className="text-red-500"><Heart className="w-4 h-4" /></span> for the web.
          </p>
        </div>
      </div>
    </footer>
  )
}