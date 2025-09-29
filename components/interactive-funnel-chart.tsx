"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useState } from "react"

interface FunnelData {
  stage: string
  value: number
  color: string
  description: string
}

interface InteractiveFunnelChartProps {
  data: FunnelData[]
  title: string
  description: string
}

export function InteractiveFunnelChart({ data, title, description }: InteractiveFunnelChartProps) {
  const [hoveredStage, setHoveredStage] = useState<string | null>(null)

  const maxValue = Math.max(...data.map((d) => d.value))

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <Card className="bg-gradient-to-br from-card to-card/50 border-border shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader>
          <CardTitle className="text-card-foreground font-[family-name:var(--font-space-grotesk)]">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {data.map((stage, index) => {
              const width = (stage.value / maxValue) * 100
              const conversionRate = index > 0 ? ((stage.value / data[index - 1].value) * 100).toFixed(1) : "100.0"
              const isHovered = hoveredStage === stage.stage

              return (
                <motion.div
                  key={stage.stage}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.5 }}
                  onMouseEnter={() => setHoveredStage(stage.stage)}
                  onMouseLeave={() => setHoveredStage(null)}
                  className="relative group cursor-pointer"
                >
                  {/* Funnel segment */}
                  <div className="relative">
                    <motion.div
                      className="h-12 rounded-lg flex items-center justify-between px-4 transition-all duration-300"
                      style={{
                        backgroundColor: stage.color,
                        width: `${width}%`,
                        minWidth: "200px",
                      }}
                      whileHover={{ scale: 1.02, x: 10 }}
                      animate={{
                        boxShadow: isHovered ? "0 8px 25px rgba(0,0,0,0.15)" : "0 2px 10px rgba(0,0,0,0.1)",
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-white text-sm">{stage.stage}</span>
                        <span className="text-white/80 text-xs">({conversionRate}%)</span>
                      </div>
                      <span className="font-bold text-white font-mono">{stage.value.toLocaleString()}</span>
                    </motion.div>

                    {/* Connecting line */}
                    {index < data.length - 1 && (
                      <motion.div
                        className="absolute left-full top-1/2 w-4 h-0.5 bg-border"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: (index + 1) * 0.2 + 0.3 }}
                      />
                    )}
                  </div>

                  {/* Hover tooltip */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{
                      opacity: isHovered ? 1 : 0,
                      y: isHovered ? 0 : 10,
                    }}
                    className="absolute top-full left-0 mt-2 p-3 bg-popover border border-border rounded-lg shadow-lg z-10 min-w-[200px]"
                  >
                    <p className="text-sm font-medium text-popover-foreground mb-1">{stage.stage}</p>
                    <p className="text-xs text-muted-foreground">{stage.description}</p>
                    <div className="flex justify-between items-center mt-2 pt-2 border-t border-border">
                      <span className="text-xs text-muted-foreground">Count:</span>
                      <span className="text-sm font-semibold text-popover-foreground">
                        {stage.value.toLocaleString()}
                      </span>
                    </div>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>

          {/* Summary stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: data.length * 0.2 + 0.5 }}
            className="mt-6 pt-4 border-t border-border"
          >
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-lg font-bold text-foreground font-[family-name:var(--font-space-grotesk)]">
                  {((data[data.length - 1].value / data[0].value) * 100).toFixed(1)}%
                </div>
                <div className="text-xs text-muted-foreground">Overall Conversion</div>
              </div>
              <div>
                <div className="text-lg font-bold text-foreground font-[family-name:var(--font-space-grotesk)]">
                  {data[0].value - data[data.length - 1].value}
                </div>
                <div className="text-xs text-muted-foreground">Total Drop-off</div>
              </div>
            </div>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
