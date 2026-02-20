import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const collections = [
  {
    name: "Cosmic Visions",
    artist: "Elena Voss",
    floor: "1.2",
    volume: "145",
    items: 42,
    images: ["/images/art-1.jpg", "/images/art-2.jpg", "/images/art-5.jpg"],
  },
  {
    name: "Neon Dreams",
    artist: "Jake Torres",
    floor: "0.8",
    volume: "98",
    items: 67,
    images: ["/images/art-4.jpg", "/images/art-7.jpg", "/images/art-8.jpg"],
  },
  {
    name: "Digital Flora",
    artist: "Aria Bloom",
    floor: "2.1",
    volume: "312",
    items: 24,
    images: ["/images/art-3.jpg", "/images/art-6.jpg", "/images/art-1.jpg"],
  },
]

export function DropsSection() {
  return (
    <section className="py-20 bg-card/30">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">
              Collections
            </p>
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-5xl text-balance">
              Trending Collections
            </h2>
          </div>
          <Link href="/">
            <Button variant="outline" className="border-border text-foreground hover:bg-secondary">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {collections.map((collection) => (
            <div
              key={collection.name}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-primary/30 hover:-translate-y-1"
            >
              <div className="grid grid-cols-3 gap-1 p-1">
                <div className="relative col-span-2 row-span-2 aspect-square overflow-hidden rounded-xl">
                  <Image
                    src={collection.images[0]}
                    alt={`${collection.name} main`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <div className="relative aspect-square overflow-hidden rounded-xl">
                    <Image
                      src={collection.images[1]}
                      alt={`${collection.name} piece 2`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative aspect-square overflow-hidden rounded-xl">
                    <Image
                      src={collection.images[2]}
                      alt={`${collection.name} piece 3`}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col p-5">
                <h3 className="text-base font-semibold text-foreground">{collection.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">by {collection.artist}</p>

                <div className="mt-4 grid grid-cols-3 gap-4 rounded-lg bg-secondary/50 p-3">
                  <div className="text-center">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Floor</p>
                    <p className="text-sm font-bold text-foreground">{collection.floor} ETH</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Volume</p>
                    <p className="text-sm font-bold text-foreground">{collection.volume} ETH</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Items</p>
                    <p className="text-sm font-bold text-foreground">{collection.items}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
