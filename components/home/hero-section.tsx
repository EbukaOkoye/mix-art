import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, TrendingUp, Users, ImageIcon } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(195_100%_50%/0.08),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-medium text-muted-foreground">Live Marketplace</span>
            </div>
            <h1 className="text-balance font-serif text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl lg:text-7xl">
              Discover &amp; Collect{" "}
              <span className="text-primary">Digital Art</span>
            </h1>
            <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
              The premier marketplace for extraordinary digital art. Explore, collect, and sell unique pieces from world-class artists.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/auth/sign-up">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Start Exploring
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/auth/sign-in">
                <Button size="lg" variant="outline" className="border-border text-foreground hover:bg-secondary">
                  Create Art
                </Button>
              </Link>
            </div>
            <div className="mt-4 flex items-center gap-8">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-foreground">32K+</span>
                <span className="text-xs text-muted-foreground">Artworks</span>
              </div>
              <div className="h-8 w-px bg-border" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-foreground">8.5K</span>
                <span className="text-xs text-muted-foreground">Artists</span>
              </div>
              <div className="h-8 w-px bg-border" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-foreground">$24M+</span>
                <span className="text-xs text-muted-foreground">Volume</span>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-4">
                <div className="group relative overflow-hidden rounded-2xl border border-border bg-card">
                  <Image src="/images/art-1.jpg" alt="Cosmic Nebula digital art" width={300} height={300} className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 transition-opacity group-hover:opacity-100">
                    <p className="text-xs font-medium text-foreground">Cosmic Nebula</p>
                    <p className="text-xs text-primary">2.5 ETH</p>
                  </div>
                </div>
                <div className="group relative overflow-hidden rounded-2xl border border-border bg-card">
                  <Image src="/images/art-3.jpg" alt="Flora Portrait digital art" width={300} height={400} className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 transition-opacity group-hover:opacity-100">
                    <p className="text-xs font-medium text-foreground">Flora Portrait</p>
                    <p className="text-xs text-primary">1.8 ETH</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-4 pt-8">
                <div className="group relative overflow-hidden rounded-2xl border border-border bg-card">
                  <Image src="/images/art-2.jpg" alt="Ethereal Geometry digital art" width={300} height={400} className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 transition-opacity group-hover:opacity-100">
                    <p className="text-xs font-medium text-foreground">Ethereal Geometry</p>
                    <p className="text-xs text-primary">3.2 ETH</p>
                  </div>
                </div>
                <div className="group relative overflow-hidden rounded-2xl border border-border bg-card">
                  <Image src="/images/art-4.jpg" alt="Neon Cityscape digital art" width={300} height={300} className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 transition-opacity group-hover:opacity-100">
                    <p className="text-xs font-medium text-foreground">Neon Cityscape</p>
                    <p className="text-xs text-primary">4.1 ETH</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-4 rounded-xl border border-border bg-card/50 p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <TrendingUp className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Trending Now</p>
              <p className="text-xs text-muted-foreground">Over 2,400 new artworks this week</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-xl border border-border bg-card/50 p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Growing Community</p>
              <p className="text-xs text-muted-foreground">Join 50K+ collectors worldwide</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-xl border border-border bg-card/50 p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <ImageIcon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Curated Collections</p>
              <p className="text-xs text-muted-foreground">Handpicked by our expert team</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
