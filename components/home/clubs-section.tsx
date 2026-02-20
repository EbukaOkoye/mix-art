"use client"

import Image from "next/image"
import { Heart, Clock } from "lucide-react"
import { useState } from "react"

const artworks = [
  {
    title: "Cosmic Nebula #14",
    artist: "Elena Voss",
    avatar: "EV",
    price: "2.5",
    currency: "ETH",
    likes: 142,
    image: "/images/art-1.jpg",
    timeLeft: "6h 22m",
  },
  {
    title: "Ethereal Geometry",
    artist: "Marcus Chen",
    avatar: "MC",
    price: "3.2",
    currency: "ETH",
    likes: 89,
    image: "/images/art-2.jpg",
    timeLeft: "12h 05m",
  },
  {
    title: "Flora Portrait",
    artist: "Aria Bloom",
    avatar: "AB",
    price: "1.8",
    currency: "ETH",
    likes: 217,
    image: "/images/art-3.jpg",
    timeLeft: "2d 4h",
  },
  {
    title: "Neon Cityscape",
    artist: "Jake Torres",
    avatar: "JT",
    price: "4.1",
    currency: "ETH",
    likes: 63,
    image: "/images/art-4.jpg",
    timeLeft: "8h 45m",
  },
  {
    title: "Chrome Liquid",
    artist: "Sophia Ray",
    avatar: "SR",
    price: "5.0",
    currency: "ETH",
    likes: 301,
    image: "/images/art-5.jpg",
    timeLeft: "1d 2h",
  },
  {
    title: "Sakura Dreams",
    artist: "Yuki Tanaka",
    avatar: "YT",
    price: "2.8",
    currency: "ETH",
    likes: 178,
    image: "/images/art-6.jpg",
    timeLeft: "18h 30m",
  },
  {
    title: "Abstract Fury",
    artist: "Leo Brand",
    avatar: "LB",
    price: "1.5",
    currency: "ETH",
    likes: 96,
    image: "/images/art-7.jpg",
    timeLeft: "3d 1h",
  },
  {
    title: "Geo Harmony",
    artist: "Mina Park",
    avatar: "MP",
    price: "3.7",
    currency: "ETH",
    likes: 124,
    image: "/images/art-8.jpg",
    timeLeft: "5h 12m",
  },
]

const categories = ["All", "Art", "Photography", "Music", "3D", "Collectibles"]

export function ClubsSection() {
  const [activeCategory, setActiveCategory] = useState("All")

  return (
    <section className="py-20 bg-background" id="top-selling">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">
              Marketplace
            </p>
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-5xl text-balance">
              Top Selling Art
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {artworks.map((art) => (
            <div
              key={art.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-primary/30 hover:-translate-y-1"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={art.image}
                  alt={art.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 right-3">
                  <button className="flex h-8 w-8 items-center justify-center rounded-full bg-background/70 backdrop-blur-sm text-muted-foreground transition-colors hover:text-destructive" aria-label={`Like ${art.title}`}>
                    <Heart className="h-4 w-4" />
                  </button>
                </div>
                <div className="absolute bottom-3 left-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-background/70 backdrop-blur-sm px-2.5 py-1 text-xs font-medium text-foreground">
                    <Clock className="h-3 w-3 text-primary" />
                    {art.timeLeft}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-sm font-semibold text-foreground">{art.title}</h3>
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-[10px] font-bold text-primary">
                    {art.avatar}
                  </div>
                  <span className="text-xs text-muted-foreground">{art.artist}</span>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Price</p>
                    <p className="text-sm font-bold text-foreground">
                      {art.price} <span className="text-xs text-muted-foreground">{art.currency}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Heart className="h-3 w-3" />
                    {art.likes}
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
