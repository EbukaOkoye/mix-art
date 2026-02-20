import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Palette, ShoppingBag, Shield } from "lucide-react"

const steps = [
  {
    icon: Shield,
    title: "Connect Wallet",
    description: "Link your crypto wallet to get started. We support MetaMask, Coinbase Wallet, and more.",
    step: "01",
  },
  {
    icon: Palette,
    title: "Create or Discover",
    description: "Mint your own art as an NFT or browse thousands of curated collections from top creators.",
    step: "02",
  },
  {
    icon: ShoppingBag,
    title: "Collect & Trade",
    description: "Buy, sell, and auction unique digital artworks. Build your collection and join the community.",
    step: "03",
  },
]

export function CTASection() {
  return (
    <section className="py-20 bg-card/30">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">
            How it Works
          </p>
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-5xl text-balance">
            Start Your Journey
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted-foreground leading-relaxed">
            Three simple steps to enter the world of digital art collecting.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.title}
              className="group relative flex flex-col rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/30 hover:-translate-y-1"
            >
              <span className="absolute -top-4 left-8 flex h-8 items-center justify-center rounded-full bg-primary px-3 text-xs font-bold text-primary-foreground">
                {step.step}
              </span>
              <div className="mt-2 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <step.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 overflow-hidden rounded-2xl border border-border bg-card">
          <div className="relative flex flex-col items-center px-8 py-16 text-center md:py-20">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(195_100%_50%/0.06),transparent_70%)]" />
            <div className="relative z-10">
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl text-balance">
                Ready to Start Collecting?
              </h2>
              <p className="mx-auto mt-4 max-w-md text-muted-foreground leading-relaxed">
                Join thousands of artists and collectors on the most curated digital art marketplace.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/auth/sign-up">
                  <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/">
                  <Button size="lg" variant="outline" className="border-border text-foreground hover:bg-secondary">
                    Explore Marketplace
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
