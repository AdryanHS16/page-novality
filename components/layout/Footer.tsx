'use client'

import { motion } from 'framer-motion'
import { FOOTER_LINKS, SOCIAL_LINKS, COMPANY_INFO } from '@/lib/constants'
import type { FooterLinkSection, SocialLink } from '@/lib/types'
import { SocialIcon } from '@/components/ui/section-header'

// ============================================
// Footer Logo
// ============================================
function FooterLogo() {
  return (
    <motion.a href="#" className="flex items-center gap-2 mb-4" whileHover={{ scale: 1.02 }}>
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center">
        <span className="text-[#0B0C10] font-bold text-sm">N</span>
      </div>
      <span className="text-[#FAFAFA] font-semibold text-lg tracking-tight">
        {COMPANY_INFO.name}
      </span>
    </motion.a>
  )
}

// ============================================
// Social Links Component
// ============================================
interface SocialLinksProps {
  links: SocialLink[]
}

function SocialLinks({ links }: SocialLinksProps) {
  return (
    <div className="flex gap-3">
      {links.map((social) => (
        <motion.a
          key={social.name}
          href={social.href}
          className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#FFFFFFBF] hover:text-cyan-400 hover:border-cyan-400/30 transition-all duration-300"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          aria-label={social.name}
        >
          <SocialIcon path={social.iconPath} />
        </motion.a>
      ))}
    </div>
  )
}

// ============================================
// Footer Link Section Component
// ============================================
interface FooterLinkSectionProps {
  section: FooterLinkSection
}

function FooterLinkSectionComponent({ section }: FooterLinkSectionProps) {
  return (
    <div>
      <h4 className="text-[#FAFAFA] font-semibold mb-4">{section.title}</h4>
      <ul className="space-y-2">
        {section.links.map((link) => (
          <li key={link.name}>
            <a
              href={link.href}
              className="text-[#FFFFFFBF] text-sm hover:text-cyan-400 transition-colors"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

// ============================================
// Footer Component (Main Export)
// ============================================
export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative pt-16 pb-8 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <FooterLogo />
            <p className="text-[#FFFFFFBF] text-sm leading-relaxed mb-4">
              {COMPANY_INFO.description}
            </p>
            <SocialLinks links={SOCIAL_LINKS} />
          </div>

          {/* Link Sections */}
          {FOOTER_LINKS.map((section) => (
            <FooterLinkSectionComponent key={section.title} section={section} />
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#FFFFFFBF] text-sm">
            {COMPANY_INFO.copyright.replace('{year}', String(currentYear))}
          </p>
          <div className="flex gap-6">
            {COMPANY_INFO.legalLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[#FFFFFFBF] text-sm hover:text-cyan-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
