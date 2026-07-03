import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/hero-section'
import { TrendingBento } from '@/components/trending-bento'
import { PopularPosts } from '@/components/popular-posts'
import { Leaderboard } from '@/components/leaderboard'
import { FeaturedClubs } from '@/components/featured-clubs'
import { Footer } from '@/components/footer'
import { MobileNav } from '@/components/mobile-nav'

export default function Home() {
  return (
    <main className="min-h-screen pb-20 lg:pb-0">
      <Navbar />
      <HeroSection />
      <TrendingBento />
      <PopularPosts />
      <Leaderboard />
      <FeaturedClubs />
      <Footer />
      <MobileNav />
    </main>
  )
}
