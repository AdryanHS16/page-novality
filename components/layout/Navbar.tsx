'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { NAV_LINKS } from '@/lib/constants'
import type { NavLink } from '@/lib/types'

// ============================================
// Logo Component
// ============================================
function Logo() {
  return (
    <motion.a
      href="#"
      className="flex items-center gap-2 group"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center">
        <span className="text-[#0B0C10] font-bold text-sm">N</span>
      </div>
      <span className="text-[#FAFAFA] font-semibold text-lg tracking-tight">
        Novality
      </span>
    </motion.a>
  )
}

// ============================================
// NavLink Component
// ============================================
interface NavLinkItemProps {
  link: NavLink
}

function NavLinkItem({ link }: NavLinkItemProps) {
  return (
    <motion.a
      href={link.href}
      className="text-[#FFFFFFBF] text-sm font-medium hover:text-[#FAFAFA] transition-colors relative group"
      whileHover={{ y: -1 }}
    >
      {link.name}
      <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full" />
    </motion.a>
  )
}

// ============================================
// CTA Button Component
// ============================================
function NavCTAButton() {
  return (
    <motion.a
      href="#contato"
      className="relative px-5 py-2.5 rounded-xl bg-cyan-500 text-[#0B0C10] font-semibold text-sm overflow-hidden group"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="relative z-10">Fale com um Engenheiro</span>
      <motion.div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          boxShadow: '0 0 20px rgba(0, 217, 255, 0.5), 0 0 40px rgba(0, 217, 255, 0.3)',
        }}
      />
    </motion.a>
  )
}

// ============================================
// Navbar Component (Main Export)
// ============================================
export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl transition-all duration-300 ${
        scrolled ? 'top-2' : 'top-4'
      }`}
    >
      <nav
        className={`flex items-center justify-between px-6 py-4 rounded-2xl border border-white/10 backdrop-blur-md transition-all duration-300 ${
          scrolled
            ? 'bg-white/[0.08] shadow-lg shadow-cyan-500/5'
            : 'bg-white/[0.05]'
        }`}
      >
        <Logo />

        {/* Navigation Links - Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <NavLinkItem key={link.name} link={link} />
          ))}
        </div>

        <NavCTAButton />
      </nav>
    </motion.header>
  )
}
