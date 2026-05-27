'use client'

import { motion, type Variants } from 'framer-motion'
import { SOLUTIONS_DATA, SOLUTIONS_SECTION } from '@/lib/constants'
import type { Solution } from '@/lib/types'
import { SectionHeader, Icon, Badge } from '@/components/ui/section-header'
import { MotionGlassCard } from '@/components/ui/glass-card'

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

interface SolutionCardProps {
  solution: Solution
}

function SolutionCard({ solution }: SolutionCardProps) {
  return (
    <MotionGlassCard variants={itemVariants} className="p-8">
      <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-6 group-hover:bg-cyan-500/20 transition-colors duration-300">
        <Icon path={solution.iconPath} />
      </div>

      <h3 className="text-xl font-semibold text-[#FAFAFA] mb-3">{solution.title}</h3>
      <p className="text-[#FFFFFFBF] text-sm leading-relaxed mb-6">{solution.description}</p>

      <div className="flex flex-wrap gap-2">
        {solution.benefits.map((benefit) => (
          <Badge key={benefit} variant="outline">
            {benefit}
          </Badge>
        ))}
      </div>
    </MotionGlassCard>
  )
}

export function Solutions() {
  return (
    <section id="solucoes" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-cyan-500/2 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <SectionHeader
          badge={SOLUTIONS_SECTION.badge}
          title={SOLUTIONS_SECTION.title}
          description={SOLUTIONS_SECTION.description}
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {SOLUTIONS_DATA.map((solution) => (
            <SolutionCard key={solution.id} solution={solution} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
