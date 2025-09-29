"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { ProfileSettings } from "@/components/profile-settings"
import { ComplianceRulesSettings } from "@/components/compliance-rules-settings"
import { NotificationSettings } from "@/components/notification-settings"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useTheme } from "next-themes"
import { Sun, Moon, Download, Upload, Shield, Key } from "lucide-react"

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()

  const handleExportSettings = () => {
    // Mock export functionality
    const settings = {
      profile: "exported",
      rules: "exported",
      notifications: "exported",
      timestamp: new Date().toISOString(),
    }
    console.log("Exporting settings:", settings)
    alert("Settings exported successfully!")
  }

  const handleImportSettings = () => {
    // Mock import functionality
    alert("Import settings functionality - would open file picker")
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground font-[family-name:var(--font-space-grotesk)]">
                Settings
              </h1>
              <p className="text-muted-foreground mt-2">
                Configure your compliance rules, notifications, and user preferences
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleImportSettings}
                className="border-border bg-transparent"
              >
                <Upload className="w-4 h-4 mr-2" />
                Import
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleExportSettings}
                className="border-border bg-transparent"
              >
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Quick Settings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-card-foreground">Theme</CardTitle>
              </CardHeader>
              <CardContent>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="w-full border-border"
                >
                  {theme === "dark" ? (
                    <>
                      <Sun className="w-4 h-4 mr-2" />
                      Switch to Light
                    </>
                  ) : (
                    <>
                      <Moon className="w-4 h-4 mr-2" />
                      Switch to Dark
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-card-foreground">Security</CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="outline" size="sm" className="w-full border-border bg-transparent">
                  <Shield className="w-4 h-4 mr-2" />
                  Security Settings
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-card-foreground">API Access</CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="outline" size="sm" className="w-full border-border bg-transparent">
                  <Key className="w-4 h-4 mr-2" />
                  Manage API Keys
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Main Settings Sections */}
        <div className="space-y-8">
          <ProfileSettings />
          <ComplianceRulesSettings />
          <NotificationSettings />
        </div>

        {/* Additional Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-card-foreground font-[family-name:var(--font-space-grotesk)]">
                Advanced Settings
              </CardTitle>
              <CardDescription>Additional configuration options and account management</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button variant="outline" className="justify-start border-border bg-transparent">
                  Data Export & Privacy
                </Button>
                <Button variant="outline" className="justify-start border-border bg-transparent">
                  Integration Settings
                </Button>
                <Button variant="outline" className="justify-start border-border bg-transparent">
                  Audit Logs
                </Button>
                <Button
                  variant="outline"
                  className="justify-start border-border text-red-600 hover:text-red-700 bg-transparent"
                >
                  Delete Account
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </DashboardLayout>
  )
}
