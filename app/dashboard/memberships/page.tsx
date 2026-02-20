import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Users, Calendar, Shield } from "lucide-react"

const memberships = [
  {
    name: "D-R-G-N KWOON",
    description:
      "A community that shares your passion for personal growth, style, fashion, and the teachings of Bruce Lee.",
    image: "/images/club-kwoon.jpg",
    status: "Active",
    members: "2,847",
    joined: "Jan 2026",
    perks: ["Exclusive drops", "Community events", "Member-only content"],
  },
  {
    name: "Handbag Designer Society",
    description:
      "Insider access to an exclusive handbag designer community and the ability to discover the next \"It Bag\" first.",
    image: "/images/club-handbag.jpg",
    status: "Active",
    members: "1,234",
    joined: "Dec 2025",
    perks: ["Designer showcases", "Early access", "Voting rights"],
  },
  {
    name: "The Balmain Thread",
    description:
      "Unparalleled access to Balmain events, designs and digital experiences inspired by the historic Parisian house.",
    image: "/images/club-balmain.jpg",
    status: "Waitlist",
    members: "5,120",
    joined: "Pending",
    perks: ["VIP events", "Exclusive NFTs", "Physical goods"],
  },
]

export default function MembershipsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">
            My Memberships
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage your club memberships and discover new experiences.
          </p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 self-start">
          Explore Clubs
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex flex-col gap-6">
        {memberships.map((membership) => (
          <div
            key={membership.name}
            className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/20 md:flex-row"
          >
            <div className="relative aspect-video w-full overflow-hidden md:aspect-auto md:w-72">
              <Image
                src={membership.image}
                alt={membership.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-3 left-3">
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-medium backdrop-blur-sm ${
                    membership.status === "Active"
                      ? "bg-accent/20 text-accent"
                      : "bg-secondary/80 text-muted-foreground"
                  }`}
                >
                  {membership.status}
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <h3 className="font-serif text-xl font-bold text-foreground">
                  {membership.name}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {membership.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {membership.perks.map((perk) => (
                    <span
                      key={perk}
                      className="rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground"
                    >
                      {perk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-border pt-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  {membership.members} members
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  Joined {membership.joined}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="h-4 w-4" />
                  Verified
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
