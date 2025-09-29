"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useState, useEffect } from "react"
import { TrendingUp, TrendingDown, Activity, Zap, Shield, AlertTriangle } from "lucide-react"

interface MetricData {
  id: string
  title: string
  value: string | number
  change: number
  changeType: "increase" | "decrease" | "neutral"
  icon: any
  color: string
  description: string
}

export function RealTimeMetricsGrid() {
  const [metrics, setMetrics] = useState<MetricData[]>([
    {
      id: "scan-rate",
      title: "Scan Rate",
      value: "2.3/sec",
      change: 12.5,
      changeType: "increase",
      icon: Activity,
      color: "text-blue-600",
      description: "Products scanned per second",
    },
    {
      id: "detection-accuracy",
      title: "Detection Accuracy",
      value: "98.7%",
      change: 0.3,
      changeType: "increase",
      icon: Shield,
      color: "text-green-600",
      description: "AI model accuracy rate",
    },
    {
      id: "response-time",
      title: "Response Time",
      value: "145ms",
      change: -8.2,
      changeType: "decrease",
      icon: Zap,
      color: "text-yellow-600",
      description: "Average API response time",
    },
    {
      id: "active-violations",
      title: "Active Violations",
      value: 47,
      change: -15.3,
      changeType: "decrease",
      icon: AlertTriangle,
      color: "text-red-600",
      description: "Currently unresolved violations",
    },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) =>
        prev.map((metric) => ({
          ...metric,
          change: metric.change + (Math.random() - 0.5) * 2,
          value:
            metric.id === "active-violations"
              ? Math.max(0, Number(metric.value) + Math.floor((Math.random() - 0.5) * 5))
              : metric.value,
        })),
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <AnimatePresence>
        {metrics.map((metric, index) => {
          const Icon = metric.icon
          const isPositiveChange = metric.changeType === "increase"
          const TrendIcon = isPositiveChange ? TrendingUp : TrendingDown

          return (
            <motion.div
              key={metric.id}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                type: "spring",
                stiffness: 200,
              }}
              whileHover={{
                scale: 1.05,
                rotateY: 5,
                transition: { duration: 0.2 },
              }}
            >
              <Card className="relative overflow-hidden bg-gradient-to-br from-card to-card/50 border-border shadow-lg hover:shadow-xl transition-all duration-300">
                {/* Animated background pulse */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent"
                  animate={{
                    opacity: [0.3, 0.6, 0.3],
                    scale: [1, 1.02, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                />

                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
                  <CardTitle className="text-sm font-medium text-card-foreground">{metric.title}</CardTitle>
                  <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                    <Icon className={`w-4 h-4 ${metric.color}`} />
                  </motion.div>
                </CardHeader>

                <CardContent className="relative z-10">
                  <div className="flex items-center justify-between">
                    <motion.div
                      key={metric.value}
                      initial={{ scale: 1.2, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-2xl font-bold text-card-foreground font-[family-name:var(--font-space-grotesk)]"
                    >
                      {metric.value}
                    </motion.div>

                    <motion.div
                      animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{
                        duration: 0.5,
                        repeat: Number.POSITIVE_INFINITY,
                        repeatDelay: 2,
                      }}
                    >
                      <Badge
                        variant={isPositiveChange ? "default" : "secondary"}
                        className={`flex items-center gap-1 ${
                          isPositiveChange
                            ? "bg-green-100 text-green-700 hover:bg-green-200"
                            : "bg-red-100 text-red-700 hover:bg-red-200"
                        }`}
                      >
                        <TrendIcon className="w-3 h-3" />
                        <span className="text-xs font-mono">{Math.abs(metric.change).toFixed(1)}%</span>
                      </Badge>
                    </motion.div>
                  </div>

                  <motion.p
                    className="text-xs text-muted-foreground mt-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    {metric.description}
                  </motion.p>

                  {/* Live indicator */}
                  <div className="flex items-center gap-1 mt-2">
                    <motion.div
                      className="w-2 h-2 bg-green-500 rounded-full"
                      animate={{
                        opacity: [0.3, 1, 0.3],
                        scale: [0.8, 1.2, 0.8],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                      }}
                    />
                    <span className="text-xs text-green-600 font-medium">Live</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
