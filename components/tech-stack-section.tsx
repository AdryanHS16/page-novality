"use client"

import { motion } from "framer-motion"

const technologies = [
  { name: "Node.js", icon: "⬢" },
  { name: "NestJS", icon: "🐱" },
  { name: "TypeScript", icon: "TS" },
  { name: "React", icon: "⚛" },
  { name: "Next.js", icon: "▲" },
  { name: "MySQL", icon: "🐬" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "AWS", icon: "☁" },
  { name: "Docker", icon: "🐳" },
  { name: "Redis", icon: "◆" },
]

export function TechStackSection() {
  return (
    <section id="tech" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.01] to-transparent" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-4">
            Tecnologias
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-[#FAFAFA] mb-4 text-balance">
            Stack de alta performance
          </h2>
          <p className="text-[#FFFFFFBF] text-base max-w-xl mx-auto">
            Utilizamos as tecnologias mais robustas do mercado para garantir
            segurança, escalabilidade e performance.
          </p>
        </motion.div>

        {/* Tech Marquee */}
        <div className="relative">
          {/* Gradient fades */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0B0C10] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0B0C10] to-transparent z-10" />

          {/* Scrolling container */}
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-8"
              animate={{
                x: [0, -1200],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 30,
                  ease: "linear",
                },
              }}
            >
              {/* Double the items for seamless loop */}
              {[...technologies, ...technologies].map((tech, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 flex items-center gap-3 px-6 py-4 rounded-xl bg-white/[0.03] border border-white/10 backdrop-blur-sm hover:bg-white/[0.06] hover:border-white/20 transition-all duration-300"
                >
                  <span className="text-2xl">{tech.icon}</span>
                  <span className="text-[#FAFAFA] font-medium whitespace-nowrap">
                    {tech.name}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Additional tech info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12"
        >
          {[
            { value: "99.9%", label: "Uptime garantido" },
            { value: "<100ms", label: "Tempo de resposta" },
            { value: "SOC2", label: "Compliance" },
            { value: "24/7", label: "Monitoramento" },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-4 rounded-xl bg-white/[0.02] border border-white/5"
            >
              <div className="text-xl md:text-2xl font-bold text-cyan-400">
                {stat.value}
              </div>
              <div className="text-sm text-[#FFFFFFBF]">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
