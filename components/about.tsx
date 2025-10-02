"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import Image from "next/image"

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="about" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent dark:from-transparent dark:via-primary/10 dark:to-transparent -z-10"></div>
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Sobre <span className="text-primary">Mí</span>
          </h2>

          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/3 flex-shrink-0">
              <div className="relative w-64 h-64 mx-auto rounded-full overflow-hidden border-4 border-primary">
                <Image src="/placeholder.svg?height=256&width=256" alt="Carlos Marquez" fill className="object-cover" />
              </div>
            </div>

            <div className="md:w-2/3">
              <p className="text-lg mb-4">
                Soy Carlos Davida Marquez Valencia, Ingeniero de Sistemas de Colombia con experiencia en desarrollo web
                y móvil. Me especializo en crear aplicaciones modernas, eficientes y escalables utilizando las
                tecnologías más demandadas del mercado.
              </p>
              <p className="text-lg mb-4">
                Mi enfoque full-stack me permite abordar proyectos de manera integral, desde la interfaz de usuario
                hasta la infraestructura de backend. Disfruto resolviendo problemas complejos y optimizando el
                rendimiento de las aplicaciones.
              </p>
              <p className="text-lg mb-6">
                Constantemente me mantengo actualizado con las últimas tendencias y mejores prácticas en desarrollo de
                software. Soy un aprendiz ágil, colaborador efectivo y apasionado por la calidad del código.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="font-medium mb-2">Educación</h3>
                  <p className="text-muted-foreground">
                    Ingeniería de Sistemas
                    <br />
                    Universidad de Colombia
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Ubicación</h3>
                  <p className="text-muted-foreground">
                    Colombia
                    <br />
                    Disponible para trabajo remoto
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

