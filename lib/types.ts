// ============================================
// TYPES & INTERFACES - Novality Landing Page
// ============================================

// Navigation
export interface NavLink {
  name: string
  href: string
}

// Hero Section
export interface HeroStat {
  value: string
  label: string
}

// Solutions
export interface Solution {
  id: string
  iconPath: string
  title: string
  description: string
  benefits: string[]
}

// Projects
export interface Project {
  id: string
  title: string
  category: string
  description: string
  gradient: string
}

// Tech Stack
export interface Technology {
  name: string
  icon: string
}

export interface TechMetric {
  value: string
  label: string
}

// Footer
export interface FooterLink {
  name: string
  href: string
}

export interface FooterLinkSection {
  title: string
  links: FooterLink[]
}

export interface SocialLink {
  name: string
  href: string
  iconPath: string
}

// CTA Section
export interface TrustIndicator {
  iconPath: string
  text: string
}

// Common Props
export interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export interface SectionHeaderProps {
  badge: string
  title: string
  description: string
}

export interface AnimatedButtonProps {
  children: React.ReactNode
  href: string
  variant: 'primary' | 'secondary' | 'whatsapp'
  className?: string
  external?: boolean
}
