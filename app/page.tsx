import { ModeToggle } from "@/components/mode-toggle"
import Hero from "@/components/hero"
import About from "@/components/about"
import Skills from "@/components/skills"
import Projects from "@/components/projects"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import AnimatedBackground from "@/components/animated-background"
import NavbarScroll from "@/components/navbar-scroll"
import MobileMenu from "@/components/mobile-menu"

export default function Home() {
  return (
    <div className="min-h-screen bg-background dark:bg-[#303030] bg-mesh">
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] dark:invert opacity-10 pointer-events-none"></div>
      <AnimatedBackground />
      <NavbarScroll />

      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300" id="navbar">
        <div className="container mx-auto py-3 px-6 flex justify-between items-center backdrop-blur-xl bg-background/80 dark:bg-[#1a1a1a]/90 border-b border-border/50 shadow-sm">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
                Carlos Marquez
              </span>
            </h1>
            <div className="ml-3 w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          </div>
          
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex items-center gap-8">
              <a 
                href="#about" 
                className="relative text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-200 group"
              >
                Sobre mí
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
              </a>
              <a 
                href="#skills" 
                className="relative text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-200 group"
              >
                Habilidades
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
              </a>
              <a 
                href="#projects" 
                className="relative text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-200 group"
              >
                Proyectos
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
              </a>
              <a 
                href="#contact" 
                className="relative text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-200 group"
              >
                Contacto
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
              </a>
            </nav>
            
            <div className="flex items-center gap-3">
              <ModeToggle />
              <MobileMenu />
            </div>
          </div>
        </div>
      </header>

      {/* Spacer para compensar el header fijo */}
      <div className="h-20"></div>

      <main className="bg-[#303030]">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

