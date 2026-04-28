import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { HeroSection } from '@/components/home/hero-section'
import { FeaturedSection } from '@/components/home/featured-section'
import { ProductsSection } from '@/components/home/products-section'
import { PromoBanner } from '@/components/home/promo-banner'
import { TestimonialsSection } from '@/components/home/testimonials-section'
import { InstagramSection } from '@/components/home/instagram-section'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <FeaturedSection />
      <ProductsSection />
      <PromoBanner />
      <TestimonialsSection />
      <InstagramSection />
      <Footer />
    </main>
  )
}
