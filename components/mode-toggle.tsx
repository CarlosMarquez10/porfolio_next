"use client"

import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Moon, Sun } from "lucide-react"
import { useEffect, useState } from "react"

export function ModeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Necesario para evitar errores de hidratación
  useEffect(() => {
    setMounted(true)
  }, [])

  // Función para alternar entre temas
  const toggleTheme = () => {
    if (theme === "dark") {
      setTheme("light")
    } else {
      setTheme("dark")
    }
    // Añadir una clase temporal para la animación
    document.documentElement.classList.add("theme-transition")
    setTimeout(() => {
      document.documentElement.classList.remove("theme-transition")
    }, 500)
  }

  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" disabled>
        <Sun className="h-5 w-5" />
      </Button>
    )
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label="Cambiar tema"
      className="relative overflow-hidden transition-colors hover:bg-primary/10"
    >
      <div className="relative z-10">
        {theme === "dark" ? <Sun className="h-5 w-5 transition-all" /> : <Moon className="h-5 w-5 transition-all" />}
      </div>
      <span className="absolute inset-0 bg-primary/10 transform scale-0 rounded-full transition-transform duration-300 group-hover:scale-100"></span>
    </Button>
  )
}

