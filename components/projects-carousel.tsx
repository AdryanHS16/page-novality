"use client"

import { motion, useMotionValue, useTransform, animate } from "framer-motion"
import { useEffect, useRef, useState } from "react"

const projects = [
  {
    title: "FinanceHub Pro",
    category: "Plataforma SaaS",
    description:
      "Sistema completo de gestão financeira para fintechs com integração bancária e relatórios automatizados.",
    gradient: "from-cyan-500/20 to-blue-500/20",
  },
  {
    title: "LogiTrack Enterprise",
    category: "Automação",
    description:
      "Plataforma de rastreamento e otimização de frotas com IA para redução de custos logísticos.",
    gradient: "from-emerald-500/20 to-cyan-500/20",
  },
  {
    title: "MediCare CRM",
    category: "CRM Personalizado",
    description:
      "CRM especializado para clínicas e hospitais com agendamento inteligente e prontuário eletrônico.",
    gradient: "from-purple-500/20 to-cyan-500/20",
  },
  {
    title: "RetailFlow",
    category: "E-commerce B2B",
    description:
      "Marketplace B2B para distribuidoras com gestão de estoque e pedidos em tempo real.",
    gradient: "from-orange-500/20 to-red-500/20",
  },
  {
    title: "HRConnect",
    category: "Gestão de RH",
    description:
      "Sistema integrado de recursos humanos com recrutamento, folha de pagamento e avaliação de desempenho.",
    gradient: "from-pink-500/20 to-purple-500/20",
  },
]

export function ProjectsCarousel() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const x = useMotionValue(0)
  const [containerWidth, setContainerWidth] = useState(0)
  const [scrollWidth, setScrollWidth] = useState(0)

  useEffect(() => {
    if (containerRef.current) {
      setContainerWidth(containerRef.current.offsetWidth)
      setScrollWidth(containerRef.current.scrollWidth)
    }
  }, [])

  const dragConstraints = {
    left: -(scrollWidth - containerWidth + 48),
    right: 0,
  }

  return (
    <section id="projetos" className="py-24 md:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-4">
            Portfólio
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#FAFAFA] mb-4 text-balance">
            Projetos que impulsionam negócios
          </h2>
          <p className="text-[#FFFFFFBF] text-lg max-w-2xl mx-auto">
            Conheça algumas das soluções que desenvolvemos para empresas que
            buscam excelência em tecnologia.
          </p>
        </motion.div>

        {/* Draggable Carousel */}
        <div className="relative">
          {/* Gradient fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#0B0C10] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#0B0C10] to-transparent z-10 pointer-events-none" />

          <motion.div
            ref={containerRef}
            className="flex gap-6 cursor-grab active:cursor-grabbing"
            drag="x"
            dragConstraints={dragConstraints}
            dragElastic={0.1}
            style={{ x }}
            onDragStart={() => setIsDragging(true)}
            onDragEnd={() => setIsDragging(false)}
          >
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex-shrink-0 w-[350px] md:w-[400px]"
              >
                <div className="group relative h-full p-6 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md hover:bg-white/[0.06] hover:border-white/20 transition-all duration-500 overflow-hidden">
                  {/* Project Image Placeholder with Gradient */}
                  <div
                    className={`relative h-48 rounded-xl bg-gradient-to-br ${project.gradient} mb-6 overflow-hidden group-hover:scale-[1.02] transition-transform duration-500`}
                  >
                    {/* Mock UI elements */}
                    <div className="absolute inset-4 rounded-lg bg-white/[0.08] backdrop-blur-sm border border-white/10">
                      <div className="flex gap-1.5 p-3">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/60" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-400/60" />
                      </div>
                      <div className="px-4 space-y-2">
                        <div className="h-2 w-3/4 rounded bg-white/10" />
                        <div className="h-2 w-1/2 rounded bg-white/10" />
                        <div className="h-8 w-full rounded bg-white/5 mt-4" />
                        <div className="flex gap-2 mt-4">
                          <div className="h-6 w-16 rounded bg-cyan-500/20" />
                          <div className="h-6 w-20 rounded bg-white/5" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Category Badge */}
                  <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-medium mb-3">
                    {project.category}
                  </span>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-[#FAFAFA] mb-2">
                    {project.title}
                  </h3>
                  <p className="text-[#FFFFFFBF] text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Hover glow */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div
                      className="absolute inset-0 rounded-2xl"
                      style={{
                        boxShadow:
                          "inset 0 0 60px rgba(0, 217, 255, 0.05), 0 0 30px rgba(0, 217, 255, 0.03)",
                      }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Drag hint */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-center text-[#FFFFFFBF] text-sm mt-6"
          >
            ← Arraste para ver mais projetos →
          </motion.p>
        </div>
      </div>
    </section>
  )
}
