"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Save, Bell, Mail, Smartphone } from "lucide-react"

export function NotificationSettings() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    smsNotifications: false,
    violationAlerts: true,
    weeklyReports: true,
    systemUpdates: false,
    frequency: "immediate",
    quietHours: "22:00-08:00",
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleToggle = (key: string) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key as keyof typeof prev] }))
  }

  const handleSave = async () => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsLoading(false)
    alert("Notification settings updated successfully!")
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground font-[family-name:var(--font-space-grotesk)]">
            Notification Preferences
          </CardTitle>
          <CardDescription>Configure how and when you receive compliance alerts and updates</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Notification Channels */}
          <div className="space-y-4">
            <h4 className="font-medium text-card-foreground">Notification Channels</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <Label htmlFor="email" className="text-card-foreground">
                    Email Notifications
                  </Label>
                </div>
                <Switch
                  id="email"
                  checked={settings.emailNotifications}
                  onCheckedChange={() => handleToggle("emailNotifications")}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Bell className="w-4 h-4 text-muted-foreground" />
                  <Label htmlFor="push" className="text-card-foreground">
                    Push Notifications
                  </Label>
                </div>
                <Switch
                  id="push"
                  checked={settings.pushNotifications}
                  onCheckedChange={() => handleToggle("pushNotifications")}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Smartphone className="w-4 h-4 text-muted-foreground" />
                  <Label htmlFor="sms" className="text-card-foreground">
                    SMS Notifications
                  </Label>
                </div>
                <Switch
                  id="sms"
                  checked={settings.smsNotifications}
                  onCheckedChange={() => handleToggle("smsNotifications")}
                />
              </div>
            </div>
          </div>

          {/* Notification Types */}
          <div className="space-y-4">
            <h4 className="font-medium text-card-foreground">Notification Types</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="violations" className="text-card-foreground">
                    Violation Alerts
                  </Label>
                  <p className="text-xs text-muted-foreground">Get notified when new violations are detected</p>
                </div>
                <Switch
                  id="violations"
                  checked={settings.violationAlerts}
                  onCheckedChange={() => handleToggle("violationAlerts")}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="reports" className="text-card-foreground">
                    Weekly Reports
                  </Label>
                  <p className="text-xs text-muted-foreground">Receive weekly compliance summary reports</p>
                </div>
                <Switch
                  id="reports"
                  checked={settings.weeklyReports}
                  onCheckedChange={() => handleToggle("weeklyReports")}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="updates" className="text-card-foreground">
                    System Updates
                  </Label>
                  <p className="text-xs text-muted-foreground">Get notified about system maintenance and updates</p>
                </div>
                <Switch
                  id="updates"
                  checked={settings.systemUpdates}
                  onCheckedChange={() => handleToggle("systemUpdates")}
                />
              </div>
            </div>
          </div>

          {/* Frequency Settings */}
          <div className="space-y-4">
            <h4 className="font-medium text-card-foreground">Frequency & Timing</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-card-foreground">Notification Frequency</Label>
                <Select
                  value={settings.frequency}
                  onValueChange={(value) => setSettings({ ...settings, frequency: value })}
                >
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="immediate">Immediate</SelectItem>
                    <SelectItem value="hourly">Hourly Digest</SelectItem>
                    <SelectItem value="daily">Daily Summary</SelectItem>
                    <SelectItem value="weekly">Weekly Summary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-card-foreground">Quiet Hours</Label>
                <Select
                  value={settings.quietHours}
                  onValueChange={(value) => setSettings({ ...settings, quietHours: value })}
                >
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No Quiet Hours</SelectItem>
                    <SelectItem value="22:00-08:00">10 PM - 8 AM</SelectItem>
                    <SelectItem value="23:00-07:00">11 PM - 7 AM</SelectItem>
                    <SelectItem value="00:00-06:00">12 AM - 6 AM</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <Button onClick={handleSave} disabled={isLoading} className="bg-primary text-primary-foreground">
            <Save className="w-4 h-4 mr-2" />
            {isLoading ? "Saving..." : "Save Notification Settings"}
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}
