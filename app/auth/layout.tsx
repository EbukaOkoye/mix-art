import Image from "next/image"
import Link from "next/link"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen bg-background">
      <div className="hidden relative w-1/2 overflow-hidden lg:block">
        <Image
          src="/images/auth-bg.jpg"
          alt="Artsmarketplace authentication background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-background/60" />
        <div className="relative z-10 flex h-full flex-col justify-between p-12">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <svg className="h-5 w-5 text-primary-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">Artsmarketplace</span>
          </Link>

          <div className="max-w-md">
            <h2 className="font-serif text-4xl font-bold leading-tight text-foreground">
              Discover & Collect <span className="text-primary">Digital Art</span>
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              The premier marketplace for extraordinary digital art. Explore, collect, and sell unique pieces from world-class artists.
            </p>
            <div className="mt-8 flex items-center gap-6">
              <div>
                <p className="text-lg font-bold text-foreground">32K+</p>
                <p className="text-xs text-muted-foreground">Artworks</p>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <p className="text-lg font-bold text-foreground">8.5K</p>
                <p className="text-xs text-muted-foreground">Artists</p>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <p className="text-lg font-bold text-foreground">$24M+</p>
                <p className="text-xs text-muted-foreground">Volume</p>
              </div>
            </div>
          </div>

          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Artsmarketplace. All rights reserved.
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        <div className="lg:hidden mb-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <svg className="h-5 w-5 text-primary-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">Artsmarketplace</span>
          </Link>
        </div>
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  )
}
