import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { Solutions } from '@/components/sections/Solutions'
import { ShowcaseCarousel } from '@/components/sections/ShowcaseCarousel'
import { TechStack } from '@/components/sections/TechStack'
import { CTASection } from '@/components/sections/CTASection'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B0C10] overflow-x-hidden">
      <Navbar />
      <Hero />
      <Solutions />
      <ShowcaseCarousel />
      <TechStack />
      <CTASection />
      <Footer />
    </main>
  )
}
