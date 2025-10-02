"use client"

import { motion } from "framer-motion"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-8 border-t border-primary/10 relative overflow-hidden bg-[#303030]">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent dark:from-primary/10 dark:to-transparent -z-10"></div>
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-muted-foreground">
            © {currentYear} <span className="text-primary font-medium">Carlos Davida Marquez Valencia</span>. Todos los
            derechos reservados.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Desarrollado con <span className="text-primary">♥</span> usando Next.js y Tailwind CSS
          </p>

          <motion.div
            className="mt-6 flex justify-center space-x-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <motion.a
              href="#"
              className="text-muted-foreground hover:text-primary transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              Inicio
            </motion.a>
            <motion.a
              href="#about"
              className="text-muted-foreground hover:text-primary transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              Sobre mí
            </motion.a>
            <motion.a
              href="#projects"
              className="text-muted-foreground hover:text-primary transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              Proyectos
            </motion.a>
            <motion.a
              href="#contact"
              className="text-muted-foreground hover:text-primary transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              Contacto
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  )
}

