import type { Metadata } from 'next'
import { DM_Sans, Syne } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
})

export const metadata: Metadata = {
  title: 'Novality | Fábrica de Software B2B',
  description:
    'Sistemas robustos e escaláveis para empresas que precisam crescer. Desenvolvemos SaaS, CRMs e plataformas sob medida com excelência em engenharia.',
  keywords: [
    'software B2B',
    'desenvolvimento de sistemas',
    'SaaS',
    'CRM',
    'automação',
    'plataforma sob medida',
  ],
  authors: [{ name: 'Novality' }],
  openGraph: {
    title: 'Novality | Fábrica de Software B2B',
    description: 'Sistemas robustos e escaláveis para empresas que precisam crescer.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="scroll-pt-28 bg-[#0B0C10] md:scroll-pt-32">
      <body
        className={`${syne.variable} ${dmSans.variable} bg-[#0B0C10] font-sans antialiased`}
      >
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
