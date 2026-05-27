import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { SolutionsSection } from "@/components/solutions-section"
import { ProjectsCarousel } from "@/components/projects-carousel"
import { TechStackSection } from "@/components/tech-stack-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B0C10] overflow-x-hidden">
      <Header />
      <HeroSection />
      <SolutionsSection />
      <ProjectsCarousel />
      <TechStackSection />
      <CTASection />
      <Footer />
    </main>
  )
}
