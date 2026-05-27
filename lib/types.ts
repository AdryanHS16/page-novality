export interface NavLink {
  name: string
  href: string
}

export interface HeroStat {
  value: string
  label: string
}

export interface Solution {
  id: string
  iconPath: string
  title: string
  description: string
  benefits: string[]
}

export interface Project {
  id: string
  title: string
  category: string
  description: string
  gradient: string
}

export interface Technology {
  name: string
  icon: string
}

export interface TechMetric {
  value: string
  label: string
}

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

export interface TrustIndicator {
  iconPath: string
  text: string
}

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
