import Image from "next/image"
import { CheckCircle } from "lucide-react"

const artists = [
  { name: "Elena Voss", works: 42, sales: "145 ETH", avatar: "EV", image: "/images/art-1.jpg", verified: true },
  { name: "Marcus Chen", works: 31, sales: "98 ETH", avatar: "MC", image: "/images/art-2.jpg", verified: true },
  { name: "Aria Bloom", works: 24, sales: "312 ETH", avatar: "AB", image: "/images/art-3.jpg", verified: true },
  { name: "Jake Torres", works: 67, sales: "87 ETH", avatar: "JT", image: "/images/art-4.jpg", verified: false },
  { name: "Sophia Ray", works: 19, sales: "210 ETH", avatar: "SR", image: "/images/art-5.jpg", verified: true },
  { name: "Yuki Tanaka", works: 53, sales: "176 ETH", avatar: "YT", image: "/images/art-6.jpg", verified: true },
]

export function NewsSection() {
  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">
            Creators
          </p>
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-5xl text-balance">
            Featured Artists
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {artists.map((artist) => (
            <div
              key={artist.name}
              className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/30 hover:-translate-y-0.5"
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                <Image src={artist.image} alt={artist.name} fill className="object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="truncate text-sm font-semibold text-foreground">{artist.name}</h3>
                  {artist.verified && (
                    <CheckCircle className="h-3.5 w-3.5 shrink-0 text-primary" />
                  )}
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">{artist.works} works</p>
                <p className="mt-1 text-xs font-medium text-primary">{artist.sales} total sales</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
