import type {
  NavLink,
  HeroStat,
  Solution,
  Project,
  Technology,
  TechMetric,
  FooterLinkSection,
  SocialLink,
  TrustIndicator,
} from './types'

// Navegação
export const NAV_LINKS: NavLink[] = [
  { name: 'Resultados', href: '#resultados' },
  { name: 'Soluções', href: '#solucoes' },
  { name: 'Projetos', href: '#projetos' },
  { name: 'Tecnologias', href: '#tech' },
  { name: 'Contato', href: '#contato' },
]

// Hero
export const HERO_STATS: HeroStat[] = [
  { value: '50+', label: 'Projetos Entregues' },
  { value: '98%', label: 'Clientes Satisfeitos' },
  { value: '5 anos', label: 'De Experiência' },
]

export const HERO_CONTENT = {
  brand: 'Novality',
  badge: 'Fábrica de Software B2B',
  titlePrefix: 'Sistemas robustos para',
  titleHighlight: 'empresas que precisam escalar',
  description:
    'Desenvolvemos plataformas SaaS, CRMs inteligentes e software B2B sob medida. Transformamos processos complexos em soluções escaláveis que impulsionam o crescimento do seu negócio.',
  primaryCta: 'Agendar Consultoria Gratuita',
  secondaryCta: 'Ver Projetos',
}

export const STATS_SECTION = {
  badge: 'Resultados em operação',
  title: 'Da origem do lead ao follow-up que fecha negócio',
  description:
    'Mostramos como a Novality transforma dados comerciais em decisões claras — com rastreamento, automação e interfaces pensadas para o dia a dia do time.',
}

export const STATS_SHOWCASES = [
  {
    id: 'lead-source',
    eyebrow: 'Origem do lead',
    title: 'Lead sem origem vira aposta.',
    description:
      'Registre campanha, canal, cidade e página de entrada para saber o que realmente gera oportunidade e onde vale investir mais energia comercial.',
    bullets: [
      'Origem de campanha identificada',
      'Leads conectados ao funil',
      'Menos decisão baseada em achismo',
    ],
    linkLabel: 'Ver como rastrear leads',
    visual: 'revenue' as const,
  },
  {
    id: 'follow-up',
    eyebrow: 'Follow-up',
    title: 'Proposta parada não vende sozinha.',
    description:
      'Automatize lembretes, respostas e acompanhamento para manter o cliente aquecido sem depender de um processo manual toda vez.',
    bullets: [
      'Mensagens acionadas no timing certo',
      'Modelos conectados ao processo',
      'Fluxo comercial mais consistente',
    ],
    linkLabel: 'Explorar automações de follow-up',
    visual: 'assistant' as const,
  },
]

// Soluções
export const SOLUTIONS_DATA: Solution[] = [
  {
    id: 'automation',
    iconPath:
      'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15',
    title: 'Automação de Processos',
    description:
      'Elimine tarefas manuais e repetitivas. Automatizamos fluxos de trabalho complexos, reduzindo custos operacionais em até 60% e liberando sua equipe para atividades estratégicas.',
    benefits: ['Redução de erros', 'Economia de tempo', 'Maior produtividade'],
  },
  {
    id: 'crm',
    iconPath:
      'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
    title: 'CRMs Inteligentes',
    description:
      'Sistemas de gestão de relacionamento personalizados para seu modelo de negócio. Centralize dados, automatize follow-ups e aumente suas taxas de conversão.',
    benefits: ['Visão 360° do cliente', 'Automação de vendas', 'Relatórios em tempo real'],
  },
  {
    id: 'platforms',
    iconPath:
      'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
    title: 'Plataformas sob Medida',
    description:
      'Desenvolvimento de plataformas SaaS e sistemas corporativos do zero. Arquitetura escalável, interfaces intuitivas e integração com seus sistemas existentes.',
    benefits: ['100% personalizado', 'Escalabilidade', 'Integração total'],
  },
]

export const SOLUTIONS_SECTION = {
  badge: 'Nossas Soluções',
  title: 'Tecnologia que gera resultados',
  description:
    'Soluções de software que transformam a operação do seu negócio, reduzem custos e aceleram o crescimento.',
}

// Projetos
export const PROJECTS_DATA: Project[] = [
  {
    id: 'financehub',
    title: 'FinanceHub Pro',
    category: 'Plataforma SaaS',
    description:
      'Sistema completo de gestão financeira para fintechs com integração bancária e relatórios automatizados.',
    gradient: 'from-cyan-500/20 to-blue-500/20',
  },
  {
    id: 'logitrack',
    title: 'LogiTrack Enterprise',
    category: 'Automação',
    description:
      'Plataforma de rastreamento e otimização de frotas com IA para redução de custos logísticos.',
    gradient: 'from-emerald-500/20 to-cyan-500/20',
  },
  {
    id: 'medicare',
    title: 'MediCare CRM',
    category: 'CRM Personalizado',
    description:
      'CRM especializado para clínicas e hospitais com agendamento inteligente e prontuário eletrônico.',
    gradient: 'from-purple-500/20 to-cyan-500/20',
  },
  {
    id: 'retailflow',
    title: 'RetailFlow',
    category: 'E-commerce B2B',
    description:
      'Marketplace B2B para distribuidoras com gestão de estoque e pedidos em tempo real.',
    gradient: 'from-orange-500/20 to-red-500/20',
  },
  {
    id: 'hrconnect',
    title: 'HRConnect',
    category: 'Gestão de RH',
    description:
      'Sistema integrado de recursos humanos com recrutamento, folha de pagamento e avaliação de desempenho.',
    gradient: 'from-pink-500/20 to-purple-500/20',
  },
]

export const PROJECTS_SECTION = {
  badge: 'Portfólio',
  title: 'Projetos que impulsionam negócios',
  description:
    'Conheça algumas das soluções que desenvolvemos para empresas que buscam excelência em tecnologia.',
  dragHint: '← Arraste para ver mais projetos →',
}

// Stack tecnológica
export const TECHNOLOGIES: Technology[] = [
  { name: 'Node.js', icon: '⬢' },
  { name: 'NestJS', icon: '🐱' },
  { name: 'TypeScript', icon: 'TS' },
  { name: 'React', icon: '⚛' },
  { name: 'Next.js', icon: '▲' },
  { name: 'MySQL', icon: '🐬' },
  { name: 'PostgreSQL', icon: '🐘' },
  { name: 'AWS', icon: '☁' },
  { name: 'Docker', icon: '🐳' },
  { name: 'Redis', icon: '◆' },
]

export const TECH_METRICS: TechMetric[] = [
  { value: '99.9%', label: 'Uptime garantido' },
  { value: '<100ms', label: 'Tempo de resposta' },
  { value: 'SOC2', label: 'Compliance' },
  { value: '24/7', label: 'Monitoramento' },
]

export const TECH_SECTION = {
  badge: 'Tecnologias',
  title: 'Stack de alta performance',
  description:
    'Utilizamos as tecnologias mais robustas do mercado para garantir segurança, escalabilidade e performance.',
}

// CTA
export const CTA_CONTENT = {
  badge: 'Vamos conversar?',
  title: 'Pronto para transformar sua operação?',
  description:
    'Agende uma consultoria técnica gratuita com nossos engenheiros. Vamos analisar seus desafios e propor soluções sob medida para o seu negócio.',
  primaryCta: 'Agendar Consultoria Gratuita',
  whatsappCta: 'WhatsApp',
  email: 'contato@novality.com.br',
  whatsapp: 'https://wa.me/5511999999999',
}

export const TRUST_INDICATORS: TrustIndicator[] = [
  {
    iconPath:
      'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    text: 'Consultoria sem compromisso',
  },
  {
    iconPath: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
    text: 'Resposta em até 24h',
  },
  {
    iconPath:
      'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
    text: 'Time de especialistas',
  },
]

// Rodapé
export const FOOTER_LINKS: FooterLinkSection[] = [
  {
    title: 'Soluções',
    links: [
      { name: 'Automação de Processos', href: '#solucoes' },
      { name: 'CRMs Inteligentes', href: '#solucoes' },
      { name: 'Plataformas SaaS', href: '#solucoes' },
      { name: 'Integrações', href: '#solucoes' },
    ],
  },
  {
    title: 'Empresa',
    links: [
      { name: 'Sobre Nós', href: '#' },
      { name: 'Projetos', href: '#projetos' },
      { name: 'Blog', href: '#' },
      { name: 'Carreiras', href: '#' },
    ],
  },
  {
    title: 'Contato',
    links: [
      { name: 'contato@novality.com.br', href: 'mailto:contato@novality.com.br' },
      { name: '+55 11 99999-9999', href: 'tel:+5511999999999' },
      { name: 'São Paulo, SP', href: '#' },
    ],
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'LinkedIn',
    href: '#',
    iconPath:
      'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    name: 'GitHub',
    href: '#',
    iconPath:
      'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z',
  },
  {
    name: 'Instagram',
    href: '#',
    iconPath:
      'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z',
  },
]

export const COMPANY_INFO = {
  name: 'Novality',
  description:
    'Fábrica de software B2B especializada em sistemas sob medida, plataformas SaaS e CRMs corporativos.',
  copyright: '© {year} Novality. Todos os direitos reservados.',
  legalLinks: [
    { name: 'Política de Privacidade', href: '#' },
    { name: 'Termos de Uso', href: '#' },
  ],
}
