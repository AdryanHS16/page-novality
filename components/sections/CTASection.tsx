'use client'

import { motion } from 'framer-motion'
import { CTA_CONTENT, TRUST_INDICATORS } from '@/lib/constants'
import type { TrustIndicator } from '@/lib/types'
import { AnimatedButton, ArrowIcon } from '@/components/ui/animated-button'
import { Icon } from '@/components/ui/section-header'

function CTABackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[150px]" />
    </div>
  )
}

function TrustIndicatorsList({ indicators }: { indicators: TrustIndicator[] }) {
  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-6 border-t border-white/10 pt-8">
      {indicators.map((indicator) => (
        <div key={indicator.text} className="flex items-center gap-2 text-sm text-[#FFFFFFBF]">
          <Icon path={indicator.iconPath} className="h-5 w-5 text-cyan-400" strokeWidth={2} />
          {indicator.text}
        </div>
      ))}
    </div>
  )
}

function CTACardContent() {
  return (
    <div className="relative z-10">
      <span className="mb-6 inline-block rounded-full bg-cyan-500/10 px-4 py-1.5 text-sm font-medium text-cyan-400">
        {CTA_CONTENT.badge}
      </span>

      <h2 className="font-display mb-6 text-balance text-3xl font-semibold text-[#FAFAFA] md:text-5xl">
        {CTA_CONTENT.title}
      </h2>

      <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-[#FFFFFFBF]">
        {CTA_CONTENT.description}
      </p>

      <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
        <AnimatedButton
          href={`mailto:${CTA_CONTENT.email}`}
          variant="primary"
          className="w-full sm:w-auto"
          icon={<ArrowIcon />}
        >
          {CTA_CONTENT.primaryCta}
        </AnimatedButton>

        <AnimatedButton
          href={CTA_CONTENT.whatsapp}
          variant="whatsapp"
          className="w-full sm:w-auto"
          external
        >
          {CTA_CONTENT.whatsappCta}
        </AnimatedButton>
      </div>

      <TrustIndicatorsList indicators={TRUST_INDICATORS} />
    </div>
  )
}

export function CTASection() {
  return (
    <section id="contato" className="relative py-24 md:py-32">
      <CTABackground />

      <div className="relative z-10 mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/3 p-10 text-center backdrop-blur-md md:p-16"
        >
          <div
            className="absolute inset-0 rounded-3xl"
            style={{ boxShadow: 'inset 0 0 100px rgba(0, 217, 255, 0.05)' }}
          />

          <CTACardContent />
        </motion.div>
      </div>
    </section>
  )
}
