"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">
          Settings
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage your account preferences and security settings.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card">
        <div className="border-b border-border p-6">
          <h3 className="font-semibold text-foreground">Notifications</h3>
          <p className="text-sm text-muted-foreground">Choose what you want to be notified about.</p>
        </div>
        <div className="p-6 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">New Drops</p>
              <p className="text-xs text-muted-foreground">Get notified when new collections are released.</p>
            </div>
            <Switch defaultChecked className="data-[state=checked]:bg-primary" />
          </div>
          <Separator className="bg-border" />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Voting Reminders</p>
              <p className="text-xs text-muted-foreground">Reminders about active votes ending soon.</p>
            </div>
            <Switch defaultChecked className="data-[state=checked]:bg-primary" />
          </div>
          <Separator className="bg-border" />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Reward Updates</p>
              <p className="text-xs text-muted-foreground">Notifications when you earn new rewards.</p>
            </div>
            <Switch defaultChecked className="data-[state=checked]:bg-primary" />
          </div>
          <Separator className="bg-border" />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Marketing Emails</p>
              <p className="text-xs text-muted-foreground">Receive updates about new features and partnerships.</p>
            </div>
            <Switch className="data-[state=checked]:bg-primary" />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card">
        <div className="border-b border-border p-6">
          <h3 className="font-semibold text-foreground">Security</h3>
          <p className="text-sm text-muted-foreground">Manage your password and security preferences.</p>
        </div>
        <div className="p-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="currentPassword" className="text-sm font-medium text-foreground">
                Current Password
              </Label>
              <Input
                id="currentPassword"
                type="password"
                placeholder="Enter current password"
                className="h-10 border-border bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-primary"
              />
            </div>
            <div />
            <div className="flex flex-col gap-2">
              <Label htmlFor="newPassword" className="text-sm font-medium text-foreground">
                New Password
              </Label>
              <Input
                id="newPassword"
                type="password"
                placeholder="Enter new password"
                className="h-10 border-border bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-primary"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="confirmPassword" className="text-sm font-medium text-foreground">
                Confirm New Password
              </Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Confirm new password"
                className="h-10 border-border bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-primary"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Update Password
            </Button>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-destructive/30 bg-card">
        <div className="border-b border-destructive/30 p-6">
          <h3 className="font-semibold text-destructive">Danger Zone</h3>
          <p className="text-sm text-muted-foreground">Irreversible actions for your account.</p>
        </div>
        <div className="p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Delete Account</p>
            <p className="text-xs text-muted-foreground">
              Permanently delete your account and all associated data.
            </p>
          </div>
          <Button variant="outline" className="border-destructive text-destructive hover:bg-destructive/10 self-start">
            Delete Account
          </Button>
        </div>
      </div>
    </div>
  )
}
