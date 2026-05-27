"use client"

import { motion } from "framer-motion"

const solutions = [
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
        />
      </svg>
    ),
    title: "Automação de Processos",
    description:
      "Elimine tarefas manuais e repetitivas. Automatizamos fluxos de trabalho complexos, reduzindo custos operacionais em até 60% e liberando sua equipe para atividades estratégicas.",
    benefits: ["Redução de erros", "Economia de tempo", "Maior produtividade"],
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
    ),
    title: "CRMs Inteligentes",
    description:
      "Sistemas de gestão de relacionamento personalizados para seu modelo de negócio. Centralize dados, automatize follow-ups e aumente suas taxas de conversão.",
    benefits: [
      "Visão 360° do cliente",
      "Automação de vendas",
      "Relatórios em tempo real",
    ],
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
        />
      </svg>
    ),
    title: "Plataformas sob Medida",
    description:
      "Desenvolvimento de plataformas SaaS e sistemas corporativos do zero. Arquitetura escalável, interfaces intuitivas e integração com seus sistemas existentes.",
    benefits: ["100% personalizado", "Escalabilidade", "Integração total"],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
}

export function SolutionsSection() {
  return (
    <section id="solucoes" className="py-24 md:py-32 relative">
      {/* Background subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/[0.02] to-transparent" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-4">
            Nossas Soluções
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#FAFAFA] mb-4 text-balance">
            Tecnologia que gera resultados
          </h2>
          <p className="text-[#FFFFFFBF] text-lg max-w-2xl mx-auto">
            Soluções de software que transformam a operação do seu negócio,
            reduzem custos e aceleram o crescimento.
          </p>
        </motion.div>

        {/* Solutions Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative p-8 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md hover:bg-white/[0.06] hover:border-white/20 transition-all duration-500"
              whileHover={{ y: -5 }}
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-6 group-hover:bg-cyan-500/20 transition-colors duration-300">
                {solution.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-[#FAFAFA] mb-3">
                {solution.title}
              </h3>
              <p className="text-[#FFFFFFBF] text-sm leading-relaxed mb-6">
                {solution.description}
              </p>

              {/* Benefits */}
              <div className="flex flex-wrap gap-2">
                {solution.benefits.map((benefit, benefitIndex) => (
                  <span
                    key={benefitIndex}
                    className="px-3 py-1 rounded-full bg-white/[0.05] text-[#FFFFFFBF] text-xs border border-white/5"
                  >
                    {benefit}
                  </span>
                ))}
              </div>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    boxShadow:
                      "inset 0 0 60px rgba(0, 217, 255, 0.05), 0 0 30px rgba(0, 217, 255, 0.03)",
                  }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
