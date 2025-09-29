"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Save, AlertTriangle } from "lucide-react"

const complianceRules = [
  {
    id: "mrp-display",
    title: "MRP Display Requirement",
    description: "Ensure Maximum Retail Price is clearly displayed on all products",
    category: "Pricing",
    severity: "critical",
    enabled: true,
  },
  {
    id: "unit-measurement",
    title: "Unit of Measurement",
    description: "Verify correct units (kg, grams, liters) are used for product quantities",
    category: "Measurement",
    severity: "critical",
    enabled: true,
  },
  {
    id: "country-origin",
    title: "Country of Origin",
    description: "Check that country of origin is specified for imported goods",
    category: "Origin",
    severity: "warning",
    enabled: true,
  },
  {
    id: "warranty-info",
    title: "Warranty Information",
    description: "Ensure warranty terms and conditions are clearly stated",
    category: "Legal",
    severity: "warning",
    enabled: false,
  },
  {
    id: "ingredient-list",
    title: "Ingredient Declaration",
    description: "Verify complete ingredient list for food and beverage products",
    category: "Food Safety",
    severity: "critical",
    enabled: true,
  },
  {
    id: "expiry-date",
    title: "Expiry Date Display",
    description: "Check that expiry/best before dates are clearly visible",
    category: "Food Safety",
    severity: "critical",
    enabled: true,
  },
  {
    id: "net-quantity",
    title: "Net Quantity Declaration",
    description: "Ensure net quantity is prominently displayed in prescribed units",
    category: "Measurement",
    severity: "warning",
    enabled: false,
  },
  {
    id: "manufacturer-details",
    title: "Manufacturer Information",
    description: "Verify manufacturer name and address are provided",
    category: "Legal",
    severity: "warning",
    enabled: true,
  },
]

export function ComplianceRulesSettings() {
  const [rules, setRules] = useState(complianceRules)
  const [isLoading, setIsLoading] = useState(false)

  const handleToggle = (ruleId: string) => {
    setRules((prev) => prev.map((rule) => (rule.id === ruleId ? { ...rule, enabled: !rule.enabled } : rule)))
  }

  const handleSave = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsLoading(false)
    alert("Compliance rules updated successfully!")
  }

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "critical":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Critical</Badge>
      case "warning":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Warning</Badge>
      default:
        return <Badge variant="secondary">{severity}</Badge>
    }
  }

  const enabledRules = rules.filter((rule) => rule.enabled).length
  const criticalRules = rules.filter((rule) => rule.enabled && rule.severity === "critical").length

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-card-foreground font-[family-name:var(--font-space-grotesk)]">
                Legal Metrology Rules
              </CardTitle>
              <CardDescription>Configure which compliance rules to monitor and enforce</CardDescription>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground">
                {enabledRules} of {rules.length} rules enabled
              </div>
              <div className="text-xs text-muted-foreground">{criticalRules} critical rules active</div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Rules List */}
          <div className="space-y-4">
            {rules.map((rule, index) => (
              <motion.div
                key={rule.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                className="flex items-start space-x-4 p-4 rounded-lg border border-border hover:bg-muted/30 transition-colors"
              >
                <Switch
                  id={rule.id}
                  checked={rule.enabled}
                  onCheckedChange={() => handleToggle(rule.id)}
                  className="mt-1"
                />
                <div className="flex-1 space-y-2">
                  <div className="flex items-center space-x-2">
                    <Label htmlFor={rule.id} className="font-medium text-card-foreground cursor-pointer">
                      {rule.title}
                    </Label>
                    {getSeverityBadge(rule.severity)}
                    <Badge variant="outline" className="border-border text-xs">
                      {rule.category}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{rule.description}</p>
                  {rule.severity === "critical" && !rule.enabled && (
                    <div className="flex items-center space-x-1 text-xs text-red-600">
                      <AlertTriangle className="w-3 h-3" />
                      <span>Disabling critical rules may affect compliance accuracy</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="pt-4 border-t border-border">
            <Button onClick={handleSave} disabled={isLoading} className="bg-primary text-primary-foreground">
              <Save className="w-4 h-4 mr-2" />
              {isLoading ? "Saving..." : "Save Rule Configuration"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
