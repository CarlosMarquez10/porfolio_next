"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Code, Database, Layout, Server, Terminal, Smartphone } from "lucide-react"

const skills = [
  {
    category: "Frontend",
    icon: <Layout className="h-8 w-8 mb-4 text-primary" />,
    technologies: ["JavaScript", "React", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    category: "Backend",
    icon: <Server className="h-8 w-8 mb-4 text-primary" />,
    technologies: ["Node.js", "Express", "Next.js", "Python", "RESTful APIs"],
  },
  {
    category: "Bases de Datos",
    icon: <Database className="h-8 w-8 mb-4 text-primary" />,
    technologies: ["MySQL", "PostgreSQL", "Firebase", "MongoDB", "SQL"],
  },
  {
    category: "DevOps",
    icon: <Terminal className="h-8 w-8 mb-4 text-primary" />,
    technologies: ["Git", "GitHub", "Docker", "CI/CD", "AWS"],
  },
  {
    category: "Móvil",
    icon: <Smartphone className="h-8 w-8 mb-4 text-primary" />,
    technologies: ["React Native", "Android", "Responsive Design", "PWA", "App Testing"],
  },
  {
    category: "Otras Habilidades",
    icon: <Code className="h-8 w-8 mb-4 text-primary" />,
    technologies: ["Metodologías Ágiles", "UI/UX", "Testing", "Resolución de Problemas", "Trabajo en Equipo"],
  },
]

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="skills" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent dark:from-transparent dark:via-primary/10 dark:to-transparent -z-10"></div>
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Mis <span className="text-primary">Habilidades</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{
                  y: -5,
                  boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
                }}
                className="bg-card p-6 rounded-lg shadow-sm border border-primary/10 backdrop-blur-sm"
              >
                <div className="flex flex-col items-center text-center">
                  <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                    {skill.icon}
                  </motion.div>
                  <h3 className="text-xl font-bold mb-4">{skill.category}</h3>
                  <ul className="space-y-2">
                    {skill.technologies.map((tech) => (
                      <li key={tech} className="text-muted-foreground">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

