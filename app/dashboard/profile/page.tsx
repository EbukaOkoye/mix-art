"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Camera, Copy, Check, ExternalLink } from "lucide-react"

export default function ProfilePage() {
  const [copied, setCopied] = useState(false)

  const walletAddress = "0x1a2B...9cD4"

  const handleCopy = () => {
    navigator.clipboard.writeText("0x1a2B3c4D5e6F7a8B9cD4")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">
          Profile
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage your account settings and personal information.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex flex-col items-center gap-6 sm:flex-row">
          <div className="relative">
            <Avatar className="h-24 w-24 border-2 border-border">
              <AvatarFallback className="bg-secondary text-foreground text-2xl font-serif">
                JD
              </AvatarFallback>
            </Avatar>
            <button
              className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              aria-label="Change avatar"
            >
              <Camera className="h-4 w-4" />
            </button>
          </div>

          <div>
            <h2 className="text-xl font-bold text-foreground">John Doe</h2>
            <p className="text-sm text-muted-foreground">john@example.com</p>
            <div className="mt-2 flex items-center gap-2">
              <span className="rounded-full bg-secondary px-3 py-0.5 text-xs text-muted-foreground font-mono">
                {walletAddress}
              </span>
              <button
                onClick={handleCopy}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Copy wallet address"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-accent" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card">
        <div className="border-b border-border p-6">
          <h3 className="font-semibold text-foreground">Personal Information</h3>
          <p className="text-sm text-muted-foreground">Update your personal details.</p>
        </div>
        <div className="p-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="profileFirstName" className="text-sm font-medium text-foreground">
                First name
              </Label>
              <Input
                id="profileFirstName"
                defaultValue="John"
                className="h-10 border-border bg-background text-foreground focus-visible:ring-primary"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="profileLastName" className="text-sm font-medium text-foreground">
                Last name
              </Label>
              <Input
                id="profileLastName"
                defaultValue="Doe"
                className="h-10 border-border bg-background text-foreground focus-visible:ring-primary"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="profileEmail" className="text-sm font-medium text-foreground">
                Email
              </Label>
              <Input
                id="profileEmail"
                type="email"
                defaultValue="john@example.com"
                className="h-10 border-border bg-background text-foreground focus-visible:ring-primary"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="profileUsername" className="text-sm font-medium text-foreground">
                Username
              </Label>
              <Input
                id="profileUsername"
                defaultValue="@johndoe"
                className="h-10 border-border bg-background text-foreground focus-visible:ring-primary"
              />
            </div>
          </div>

          <Separator className="my-6 bg-border" />

          <div className="flex flex-col gap-2">
            <Label htmlFor="bio" className="text-sm font-medium text-foreground">
              Bio
            </Label>
            <textarea
              id="bio"
              rows={3}
              defaultValue="Web3 enthusiast and collector. Passionate about the intersection of fashion and technology."
              className="flex w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            />
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <Button variant="outline" className="border-border text-foreground hover:bg-secondary">
              Cancel
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Save Changes
            </Button>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card">
        <div className="border-b border-border p-6">
          <h3 className="font-semibold text-foreground">Connected Wallet</h3>
          <p className="text-sm text-muted-foreground">Manage your Web3 wallet connection.</p>
        </div>
        <div className="p-6">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <svg className="h-6 w-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <p className="font-medium text-foreground">MetaMask</p>
                <p className="text-sm text-muted-foreground font-mono">0x1a2B...9cD4</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="border-border text-foreground hover:bg-secondary gap-2">
                <ExternalLink className="h-3.5 w-3.5" />
                View on Etherscan
              </Button>
              <Button variant="outline" size="sm" className="border-destructive text-destructive hover:bg-destructive/10">
                Disconnect
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
