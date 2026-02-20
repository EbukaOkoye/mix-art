import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { ClubsSection } from "@/components/home/clubs-section"
import { DropsSection } from "@/components/home/drops-section"
import { NewsSection } from "@/components/home/news-section"
import { CTASection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <ClubsSection />
        <DropsSection />
        <NewsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
