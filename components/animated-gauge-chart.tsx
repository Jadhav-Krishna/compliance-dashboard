"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, AlertTriangle, CheckCircle } from "lucide-react"

interface AnimatedGaugeChartProps {
  value: number
  title: string
  description: string
  maxValue?: number
}

export function AnimatedGaugeChart({ value, title, description, maxValue = 100 }: AnimatedGaugeChartProps) {
  const percentage = (value / maxValue) * 100
  const circumference = 2 * Math.PI * 45
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  const getStatusColor = (val: number) => {
    if (val >= 90) return { color: "text-green-600", bg: "bg-green-100", icon: CheckCircle }
    if (val >= 70) return { color: "text-yellow-600", bg: "bg-yellow-100", icon: Shield }
    return { color: "text-red-600", bg: "bg-red-100", icon: AlertTriangle }
  }

  const status = getStatusColor(value)
  const StatusIcon = status.icon

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ scale: 1.05 }}
      className="transition-all duration-300"
    >
      <Card className="bg-gradient-to-br from-card to-card/50 border-border shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader className="text-center">
          <CardTitle className="text-card-foreground font-[family-name:var(--font-space-grotesk)] flex items-center justify-center gap-2">
            <StatusIcon className={`w-5 h-5 ${status.color}`} />
            {title}
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center">
          <div className="relative w-32 h-32 mb-4">
            {/* Background circle */}
            <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke="hsl(var(--muted))"
                strokeWidth="8"
                fill="none"
                className="opacity-20"
              />
              {/* Animated progress circle */}
              <motion.circle
                cx="50"
                cy="50"
                r="45"
                stroke={value >= 90 ? "#16a34a" : value >= 70 ? "#ca8a04" : "#dc2626"}
                strokeWidth="8"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={strokeDasharray}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
                className="drop-shadow-sm"
              />
            </svg>

            {/* Center value */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1, type: "spring", stiffness: 200 }}
                className="text-center"
              >
                <div className={`text-2xl font-bold font-[family-name:var(--font-space-grotesk)] ${status.color}`}>
                  {value}%
                </div>
                <div className="text-xs text-muted-foreground">Score</div>
              </motion.div>
            </div>
          </div>

          {/* Status indicator */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.5 }}
            className={`px-4 py-2 rounded-full ${status.bg} ${status.color} text-sm font-medium`}
          >
            {value >= 90 ? "Excellent" : value >= 70 ? "Good" : "Needs Attention"}
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
