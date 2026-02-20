"use client"

import Image from "next/image"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter, ExternalLink } from "lucide-react"

const collections = [
  {
    id: 1,
    name: "Golden Nexus #042",
    collection: "D-R-G-N KWOON",
    image: "/images/nft-1.jpg",
    rarity: "Legendary",
    acquired: "Jan 15, 2026",
  },
  {
    id: 2,
    name: "Crystal Formation #018",
    collection: "Balmain x Arrechea",
    image: "/images/nft-2.jpg",
    rarity: "Rare",
    acquired: "Jan 10, 2026",
  },
  {
    id: 3,
    name: "Designer Avatar #007",
    collection: "Barbie x Balmain",
    image: "/images/nft-3.jpg",
    rarity: "Epic",
    acquired: "Dec 28, 2025",
  },
  {
    id: 4,
    name: "Barbie Couture #033",
    collection: "Barbie x Balmain",
    image: "/images/drop-barbie.jpg",
    rarity: "Rare",
    acquired: "Dec 20, 2025",
  },
  {
    id: 5,
    name: "Hexagon Garden #012",
    collection: "Balmain x Arrechea",
    image: "/images/drop-arrechea.jpg",
    rarity: "Legendary",
    acquired: "Dec 15, 2025",
  },
  {
    id: 6,
    name: "Unicorn Sneaker #021",
    collection: "Unicorn x Jeff Cole",
    image: "/images/drop-unicorn.jpg",
    rarity: "Epic",
    acquired: "Dec 10, 2025",
  },
]

const rarityColors: Record<string, string> = {
  Legendary: "bg-primary/10 text-primary",
  Epic: "bg-accent/10 text-accent",
  Rare: "bg-secondary text-muted-foreground",
}

export default function CollectionPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredCollections = collections.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.collection.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">
            My Collection
          </h1>
          <p className="text-sm text-muted-foreground">
            {collections.length} collectibles in your portfolio.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search collectibles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-10 border-border bg-card text-foreground placeholder:text-muted-foreground focus-visible:ring-primary"
          />
        </div>
        <Button
          variant="outline"
          className="border-border text-foreground hover:bg-secondary gap-2"
        >
          <Filter className="h-4 w-4" />
          Filter
        </Button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCollections.map((item) => (
          <div
            key={item.id}
            className="group overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/20"
          >
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  size="icon"
                  variant="secondary"
                  className="h-8 w-8 bg-background/80 backdrop-blur-sm text-foreground hover:bg-background"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="sr-only">View details</span>
                </Button>
              </div>
              <div className="absolute top-3 left-3">
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium backdrop-blur-sm ${rarityColors[item.rarity]}`}
                >
                  {item.rarity}
                </span>
              </div>
            </div>

            <div className="p-4">
              <h3 className="font-medium text-foreground">{item.name}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{item.collection}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                Acquired {item.acquired}
              </p>
            </div>
          </div>
        ))}
      </div>

      {filteredCollections.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card py-16 text-center">
          <Search className="h-10 w-10 text-muted-foreground/50" />
          <p className="mt-4 text-lg font-medium text-foreground">No collectibles found</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      )}
    </div>
  )
}
