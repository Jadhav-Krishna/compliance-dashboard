"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle } from "lucide-react"

const insights = [
  {
    title: "Violations Decreased",
    description: "8.2% reduction in violations compared to last month",
    trend: "positive",
    icon: TrendingDown,
    color: "text-green-600",
  },
  {
    title: "Food Category Alert",
    description: "Food & Beverages showing highest violation rate at 35%",
    trend: "negative",
    icon: AlertTriangle,
    color: "text-red-600",
  },
  {
    title: "Resolution Rate Improved",
    description: "15.7% increase in violation resolution speed",
    trend: "positive",
    icon: CheckCircle,
    color: "text-green-600",
  },
  {
    title: "Platform Performance",
    description: "Amazon showing best compliance rate at 94.2%",
    trend: "positive",
    icon: TrendingUp,
    color: "text-blue-600",
  },
]

export function TrendsInsights() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
    >
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground font-[family-name:var(--font-space-grotesk)]">
            Key Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {insights.map((insight, index) => {
              const Icon = insight.icon
              return (
                <motion.div
                  key={insight.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.9 + index * 0.1 }}
                  className="flex items-start space-x-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className={`p-2 rounded-lg bg-background ${insight.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-card-foreground">{insight.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{insight.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
