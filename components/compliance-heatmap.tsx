"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const mockHeatmapData = [
  { region: "North", compliance: 92, color: "bg-green-200" },
  { region: "South", compliance: 87, color: "bg-yellow-200" },
  { region: "East", compliance: 94, color: "bg-green-300" },
  { region: "West", compliance: 89, color: "bg-yellow-100" },
  { region: "Central", compliance: 85, color: "bg-orange-200" },
  { region: "Northeast", compliance: 78, color: "bg-red-200" },
]

export function ComplianceHeatmap() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.6 }}
    >
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground font-[family-name:var(--font-space-grotesk)]">
            Regional Compliance Distribution
          </CardTitle>
          <CardDescription>Compliance rates across different geographical regions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {mockHeatmapData.map((region, index) => (
              <motion.div
                key={region.region}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
                className={`p-4 rounded-lg border border-border ${region.color} hover:scale-105 transition-transform cursor-pointer`}
              >
                <div className="text-center">
                  <h4 className="font-medium text-gray-800 mb-1">{region.region}</h4>
                  <p className="text-2xl font-bold text-gray-900 font-[family-name:var(--font-space-grotesk)]">
                    {region.compliance}%
                  </p>
                  <p className="text-xs text-gray-600">Compliance Rate</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-red-200 rounded"></div>
              <span>70-80%</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-orange-200 rounded"></div>
              <span>80-85%</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-yellow-200 rounded"></div>
              <span>85-90%</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-200 rounded"></div>
              <span>90-95%</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-300 rounded"></div>
              <span>95%+</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
