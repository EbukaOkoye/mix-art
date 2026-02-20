import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  Ticket,
  Grid3X3,
  Trophy,
  TrendingUp,
  Wallet,
} from "lucide-react"

const stats = [
  {
    label: "Active Memberships",
    value: "3",
    icon: Ticket,
    change: "+1 this month",
  },
  {
    label: "Collectibles",
    value: "12",
    icon: Grid3X3,
    change: "+4 this month",
  },
  {
    label: "Rewards Earned",
    value: "8",
    icon: Trophy,
    change: "+2 this week",
  },
  {
    label: "Wallet Balance",
    value: "2.4 ETH",
    icon: Wallet,
    change: "+0.3 ETH",
  },
]

const recentActivity = [
  {
    title: "Joined D-R-G-N KWOON",
    description: "You became a member of the KWOON community",
    time: "2 hours ago",
    type: "membership",
  },
  {
    title: "Received Barbie x Balmain NFT",
    description: "A new collectible was added to your collection",
    time: "1 day ago",
    type: "collectible",
  },
  {
    title: "Voted on Summer Collection",
    description: "Your vote has been cast on the blockchain",
    time: "3 days ago",
    type: "vote",
  },
  {
    title: "Earned Surprise Box Reward",
    description: "Congratulations! You unlocked a mystery reward",
    time: "5 days ago",
    type: "reward",
  },
]

const memberships = [
  {
    name: "D-R-G-N KWOON",
    image: "/images/club-kwoon.jpg",
    status: "Active",
  },
  {
    name: "Handbag Designer Society",
    image: "/images/club-handbag.jpg",
    status: "Active",
  },
  {
    name: "The Balmain Thread",
    image: "/images/club-balmain.jpg",
    status: "Waitlist",
  },
]

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
          Welcome back, John
        </h1>
        <p className="mt-1 text-muted-foreground">
          {"Here's what's happening with your memberships."}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/20"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <stat.icon className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-3 text-2xl font-bold text-foreground">{stat.value}</p>
            <div className="mt-1 flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-accent" />
              <p className="text-xs text-accent">{stat.change}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border p-6">
            <h3 className="font-semibold text-foreground">Recent Activity</h3>
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground hover:bg-secondary gap-1">
              View all
              <ArrowRight className="h-3 w-3" />
            </Button>
          </div>
          <div className="flex flex-col divide-y divide-border">
            {recentActivity.map((activity, i) => (
              <div key={i} className="flex items-start gap-4 p-6">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary">
                  {activity.type === "membership" && <Ticket className="h-4 w-4 text-primary" />}
                  {activity.type === "collectible" && <Grid3X3 className="h-4 w-4 text-accent" />}
                  {activity.type === "vote" && <TrendingUp className="h-4 w-4 text-muted-foreground" />}
                  {activity.type === "reward" && <Trophy className="h-4 w-4 text-primary" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{activity.title}</p>
                  <p className="text-xs text-muted-foreground">{activity.description}</p>
                </div>
                <p className="shrink-0 text-xs text-muted-foreground">{activity.time}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border p-6">
            <h3 className="font-semibold text-foreground">My Memberships</h3>
            <Link href="/dashboard/memberships">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground hover:bg-secondary gap-1">
                View all
                <ArrowRight className="h-3 w-3" />
              </Button>
            </Link>
          </div>
          <div className="flex flex-col divide-y divide-border">
            {memberships.map((membership) => (
              <div key={membership.name} className="flex items-center gap-4 p-4">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
                  <Image
                    src={membership.image}
                    alt={membership.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{membership.name}</p>
                  <span
                    className={`inline-block mt-1 rounded-full px-2 py-0.5 text-xs font-medium ${
                      membership.status === "Active"
                        ? "bg-accent/10 text-accent"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {membership.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
