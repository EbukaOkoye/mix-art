"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Clock, CheckCircle2, Users } from "lucide-react"

interface VoteOption {
  label: string
  votes: number
  percentage: number
}

interface VotingItem {
  id: number
  title: string
  club: string
  description: string
  status: "active" | "closed"
  endsIn: string
  totalVotes: number
  options: VoteOption[]
  voted: boolean
}

const votingItems: VotingItem[] = [
  {
    id: 1,
    title: "Summer 2026 Collection Theme",
    club: "D-R-G-N KWOON",
    description: "Vote for the theme of the upcoming Summer 2026 exclusive drop.",
    status: "active",
    endsIn: "3 days",
    totalVotes: 1247,
    options: [
      { label: "Neo-Tokyo Nights", votes: 523, percentage: 42 },
      { label: "Desert Warrior", votes: 412, percentage: 33 },
      { label: "Ocean Dynasty", votes: 312, percentage: 25 },
    ],
    voted: false,
  },
  {
    id: 2,
    title: "Next Guest Designer Collaboration",
    club: "Handbag Designer Society",
    description: "Choose which designer will create the next limited edition handbag.",
    status: "active",
    endsIn: "5 days",
    totalVotes: 892,
    options: [
      { label: "Anya Hindmarch", votes: 356, percentage: 40 },
      { label: "Bottega Veneta", votes: 312, percentage: 35 },
      { label: "Loewe", votes: 224, percentage: 25 },
    ],
    voted: false,
  },
  {
    id: 3,
    title: "Community Event Location",
    club: "D-R-G-N KWOON",
    description: "Where should the next community meetup take place?",
    status: "closed",
    endsIn: "Ended",
    totalVotes: 2103,
    options: [
      { label: "Paris", votes: 890, percentage: 42 },
      { label: "Tokyo", votes: 756, percentage: 36 },
      { label: "New York", votes: 457, percentage: 22 },
    ],
    voted: true,
  },
]

export default function VotingPage() {
  const [userVotes, setUserVotes] = useState<Record<number, string>>({})

  const handleVote = (votingId: number, optionLabel: string) => {
    setUserVotes((prev) => ({ ...prev, [votingId]: optionLabel }))
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">
          Voting
        </h1>
        <p className="text-sm text-muted-foreground">
          Have your say in upcoming collections and initiatives. Votes are cast on the blockchain.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {votingItems.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-border bg-card overflow-hidden"
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    item.status === "active"
                      ? "bg-accent/10 text-accent"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {item.status === "active" ? (
                    <Clock className="h-3 w-3" />
                  ) : (
                    <CheckCircle2 className="h-3 w-3" />
                  )}
                  {item.status === "active" ? `Ends in ${item.endsIn}` : "Closed"}
                </span>
                <span className="text-xs text-muted-foreground">{item.club}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Users className="h-3 w-3" />
                {item.totalVotes.toLocaleString()} votes
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>

              <div className="mt-6 flex flex-col gap-3">
                {item.options.map((option) => {
                  const isSelected = userVotes[item.id] === option.label
                  const isVoted = item.voted || userVotes[item.id] !== undefined

                  return (
                    <button
                      key={option.label}
                      onClick={() =>
                        item.status === "active" && !item.voted
                          ? handleVote(item.id, option.label)
                          : undefined
                      }
                      disabled={item.status === "closed" || item.voted}
                      className={`relative flex flex-col gap-2 rounded-lg border p-4 text-left transition-colors ${
                        isSelected
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/20"
                      } ${item.status === "closed" || item.voted ? "cursor-default" : "cursor-pointer"}`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground">
                          {option.label}
                        </span>
                        {isVoted && (
                          <span className="text-sm font-medium text-muted-foreground">
                            {option.percentage}%
                          </span>
                        )}
                      </div>
                      {isVoted && (
                        <Progress
                          value={option.percentage}
                          className="h-1.5 bg-secondary"
                        />
                      )}
                    </button>
                  )
                })}
              </div>

              {item.status === "active" && !item.voted && userVotes[item.id] && (
                <div className="mt-4 flex justify-end">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Confirm Vote on Chain
                  </Button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
