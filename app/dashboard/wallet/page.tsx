"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Copy, Check, ArrowUpRight, ArrowDownLeft, ExternalLink } from "lucide-react"

const transactions = [
  {
    id: 1,
    type: "received",
    title: "NFT Purchase Refund",
    amount: "+0.15 ETH",
    date: "Feb 12, 2026",
    hash: "0xabc...123",
  },
  {
    id: 2,
    type: "sent",
    title: "Membership Fee - KWOON",
    amount: "-0.08 ETH",
    date: "Feb 10, 2026",
    hash: "0xdef...456",
  },
  {
    id: 3,
    type: "received",
    title: "Reward Payout",
    amount: "+0.05 ETH",
    date: "Feb 5, 2026",
    hash: "0xghi...789",
  },
  {
    id: 4,
    type: "sent",
    title: "NFT Mint - Crystal Formation",
    amount: "-0.12 ETH",
    date: "Jan 28, 2026",
    hash: "0xjkl...012",
  },
  {
    id: 5,
    type: "received",
    title: "Secondary Sale Royalty",
    amount: "+0.03 ETH",
    date: "Jan 20, 2026",
    hash: "0xmno...345",
  },
]

export default function WalletPage() {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText("0x1a2B3c4D5e6F7a8B9cD4E5f6A7b8C9d0E1F2a3B")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">
          Wallet
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage your connected wallet and view transaction history.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground">Total Balance</p>
          <p className="mt-2 text-3xl font-bold text-foreground">2.40 ETH</p>
          <p className="mt-1 text-sm text-muted-foreground">~$7,680 USD</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground">NFTs Owned</p>
          <p className="mt-2 text-3xl font-bold text-foreground">12</p>
          <p className="mt-1 text-sm text-accent">Floor value: 1.8 ETH</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground">Total Transactions</p>
          <p className="mt-2 text-3xl font-bold text-foreground">34</p>
          <p className="mt-1 text-sm text-muted-foreground">Last 30 days</p>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Connected Wallet</p>
            <div className="mt-1 flex items-center gap-2">
              <span className="font-mono text-sm text-foreground">0x1a2B...9cD4E5f6</span>
              <button
                onClick={handleCopy}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Copy wallet address"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-accent" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="border-border text-foreground hover:bg-secondary gap-2">
              <ExternalLink className="h-3.5 w-3.5" />
              Etherscan
            </Button>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card">
        <div className="border-b border-border p-6">
          <h3 className="font-semibold text-foreground">Recent Transactions</h3>
        </div>
        <div className="divide-y divide-border">
          {transactions.map((tx) => (
            <div key={tx.id} className="flex items-center gap-4 p-4">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                  tx.type === "received"
                    ? "bg-accent/10 text-accent"
                    : "bg-secondary text-muted-foreground"
                }`}
              >
                {tx.type === "received" ? (
                  <ArrowDownLeft className="h-4 w-4" />
                ) : (
                  <ArrowUpRight className="h-4 w-4" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{tx.title}</p>
                <p className="text-xs text-muted-foreground font-mono">{tx.hash}</p>
              </div>
              <div className="text-right">
                <p
                  className={`text-sm font-medium ${
                    tx.type === "received" ? "text-accent" : "text-foreground"
                  }`}
                >
                  {tx.amount}
                </p>
                <p className="text-xs text-muted-foreground">{tx.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
