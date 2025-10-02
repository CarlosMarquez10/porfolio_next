"use client"

import { useEffect } from "react"

export default function NavbarScroll() {
  useEffect(() => {
    const navbar = document.getElementById("navbar")

    const handleScroll = () => {
      if (window.scrollY > 50) {
        navbar?.classList.add("shadow-lg", "border-b", "border-border/80")
        navbar?.classList.remove("shadow-sm", "border-border/50")
      } else {
        navbar?.classList.add("shadow-sm", "border-border/50")
        navbar?.classList.remove("shadow-lg", "border-border/80")
      }
    }

    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return null
}

