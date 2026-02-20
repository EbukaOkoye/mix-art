import { Button } from "@/components/ui/button"
import { Gift, Star, Sparkles, Lock, Check } from "lucide-react"

const rewards = [
  {
    id: 1,
    title: "Mystery Box - Gold",
    description: "Unlock a surprise collectible from a premium brand collaboration.",
    points: 500,
    status: "available",
    icon: Gift,
  },
  {
    id: 2,
    title: "Early Access Pass",
    description: "Get 24-hour early access to the next exclusive drop.",
    points: 300,
    status: "available",
    icon: Sparkles,
  },
  {
    id: 3,
    title: "VIP Event Ticket",
    description: "Attend an exclusive virtual meet-and-greet with featured artists.",
    points: 1000,
    status: "locked",
    icon: Star,
  },
  {
    id: 4,
    title: "Physical Merch Pack",
    description: "Receive a limited edition branded merchandise package.",
    points: 750,
    status: "locked",
    icon: Gift,
  },
]

const earnedRewards = [
  {
    title: "Welcome Bonus NFT",
    description: "Received for creating your account",
    date: "Jan 15, 2026",
  },
  {
    title: "Referral Reward",
    description: "Earned for referring 3 friends",
    date: "Jan 22, 2026",
  },
  {
    title: "Voting Participant Badge",
    description: "Earned for participating in 5 votes",
    date: "Feb 1, 2026",
  },
]

export default function RewardsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">
          Rewards
        </h1>
        <p className="text-sm text-muted-foreground">
          Earn and redeem rewards for your engagement and loyalty.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Your Points Balance</p>
            <p className="text-3xl font-bold text-primary">1,250</p>
          </div>
          <div className="flex items-center gap-4 text-center sm:text-right">
            <div>
              <p className="text-sm text-muted-foreground">Lifetime Earned</p>
              <p className="text-lg font-semibold text-foreground">3,480</p>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <p className="text-sm text-muted-foreground">Redeemed</p>
              <p className="text-lg font-semibold text-foreground">2,230</p>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold text-foreground">Available Rewards</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {rewards.map((reward) => (
            <div
              key={reward.id}
              className={`rounded-xl border bg-card p-6 transition-colors ${
                reward.status === "available"
                  ? "border-border hover:border-primary/20"
                  : "border-border opacity-60"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <reward.icon className="h-5 w-5" />
                </div>
                {reward.status === "locked" ? (
                  <Lock className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                    {reward.points} pts
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-semibold text-foreground">{reward.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{reward.description}</p>

              <div className="mt-4">
                {reward.status === "available" ? (
                  <Button
                    size="sm"
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Redeem
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    variant="outline"
                    disabled
                    className="border-border text-muted-foreground"
                  >
                    {reward.points} pts needed
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold text-foreground">Earned Rewards</h2>
        <div className="rounded-xl border border-border bg-card divide-y divide-border">
          {earnedRewards.map((reward, i) => (
            <div key={i} className="flex items-center gap-4 p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Check className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{reward.title}</p>
                <p className="text-xs text-muted-foreground">{reward.description}</p>
              </div>
              <p className="shrink-0 text-xs text-muted-foreground">{reward.date}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
