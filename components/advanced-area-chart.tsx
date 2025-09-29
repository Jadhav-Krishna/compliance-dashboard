"use client"

import { motion } from "framer-motion"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

interface AdvancedAreaChartProps {
  data: Array<{
    month: string
    violations: number
    resolved: number
    predicted?: number
  }>
  title: string
  description: string
}

export function AdvancedAreaChart({ data, title, description }: AdvancedAreaChartProps) {
  const latestMonth = data[data.length - 1]
  const previousMonth = data[data.length - 2]
  const trend =
    latestMonth && previousMonth
      ? ((latestMonth.violations - previousMonth.violations) / previousMonth.violations) * 100
      : 0
  const isPositiveTrend = trend > 0

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-popover border border-border rounded-lg p-4 shadow-xl backdrop-blur-sm"
        >
          <p className="text-sm font-semibold text-popover-foreground mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <motion.div
              key={index}
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                <span className="text-sm text-popover-foreground">{entry.name}:</span>
              </div>
              <span className="font-mono font-semibold">{entry.value.toLocaleString()}</span>
            </motion.div>
          ))}
        </motion.div>
      )
    }
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ scale: 1.02 }}
      className="transition-all duration-300"
    >
      <Card className="bg-gradient-to-br from-card to-card/50 border-border shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-card-foreground font-[family-name:var(--font-space-grotesk)] flex items-center gap-2">
                {title}
                <motion.div
                  initial={{ rotate: 0 }}
                  animate={{ rotate: isPositiveTrend ? 0 : 180 }}
                  transition={{ duration: 0.5 }}
                >
                  {isPositiveTrend ? (
                    <TrendingUp className="w-5 h-5 text-red-500" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-green-500" />
                  )}
                </motion.div>
              </CardTitle>
              <CardDescription>{description}</CardDescription>
            </div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                isPositiveTrend
                  ? "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400"
                  : "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400"
              }`}
            >
              {trend > 0 ? "+" : ""}
              {trend.toFixed(1)}%
            </motion.div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <defs>
                  <linearGradient id="violationsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0.1} />
                  </linearGradient>
                  <linearGradient id="resolvedGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--chart-4))" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="hsl(var(--chart-4))" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} tick={{ fontSize: 12 }} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tick={{ fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <ReferenceLine
                  y={1500}
                  stroke="hsl(var(--primary))"
                  strokeDasharray="5 5"
                  label={{ value: "Target", position: "topRight" }}
                />
                <Area
                  type="monotone"
                  dataKey="violations"
                  stroke="hsl(var(--chart-2))"
                  strokeWidth={3}
                  fill="url(#violationsGradient)"
                  name="Violations Found"
                />
                <Area
                  type="monotone"
                  dataKey="resolved"
                  stroke="hsl(var(--chart-4))"
                  strokeWidth={3}
                  fill="url(#resolvedGradient)"
                  name="Violations Resolved"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
