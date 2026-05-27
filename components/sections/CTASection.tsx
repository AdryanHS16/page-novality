'use client'

import { motion } from 'framer-motion'
import { CTA_CONTENT, TRUST_INDICATORS } from '@/lib/constants'
import type { TrustIndicator } from '@/lib/types'
import { AnimatedButton, ArrowIcon, WhatsAppIcon } from '@/components/ui/animated-button'
import { Icon } from '@/components/ui/section-header'

// ============================================
// CTA Background
// ============================================
function CTABackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-cyan-500/10 blur-[150px]" />
    </div>
  )
}

// ============================================
// Trust Indicators Component
// ============================================
interface TrustIndicatorsListProps {
  indicators: TrustIndicator[]
}

function TrustIndicatorsList({ indicators }: TrustIndicatorsListProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 mt-10 pt-8 border-t border-white/10">
      {indicators.map((indicator) => (
        <div key={indicator.text} className="flex items-center gap-2 text-[#FFFFFFBF] text-sm">
          <Icon path={indicator.iconPath} className="w-5 h-5 text-cyan-400" strokeWidth={2} />
          {indicator.text}
        </div>
      ))}
    </div>
  )
}

// ============================================
// CTA Card Content
// ============================================
function CTACardContent() {
  return (
    <div className="relative z-10">
      <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-6">
        {CTA_CONTENT.badge}
      </span>

      <h2 className="text-3xl md:text-5xl font-bold text-[#FAFAFA] mb-6 text-balance">
        {CTA_CONTENT.title}
      </h2>

      <p className="text-[#FFFFFFBF] text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
        {CTA_CONTENT.description}
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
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

// ============================================
// CTA Section (Main Export)
// ============================================
export function CTASection() {
  return (
    <section id="contato" className="py-24 md:py-32 relative">
      <CTABackground />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative p-10 md:p-16 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md text-center overflow-hidden"
        >
          {/* Inner glow */}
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
