"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { ViolationsByCategoryChart } from "@/components/violations-by-category-chart"
import { MonthlyTrendChart } from "@/components/monthly-trend-chart"
import { ComplianceHeatmap } from "@/components/compliance-heatmap"
import { TrendsInsights } from "@/components/trends-insights"
import { mockTrendsData } from "@/data/mock-data"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Calendar, Download, RefreshCw } from "lucide-react"

export default function TrendsPage() {
  const [timePeriod, setTimePeriod] = useState("6months")
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = async () => {
    setIsRefreshing(true)
    // Simulate data refresh
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsRefreshing(false)
  }

  const handleExport = () => {
    // Mock export functionality
    console.log("Exporting trends data...")
    alert("Mock export: trends-analytics-report.pdf")
  }

  // Calculate key metrics
  const totalViolationsThisMonth = mockTrendsData.monthlyTrend[mockTrendsData.monthlyTrend.length - 1]?.violations || 0
  const totalResolvedThisMonth = mockTrendsData.monthlyTrend[mockTrendsData.monthlyTrend.length - 1]?.resolved || 0
  const resolutionRate = ((totalResolvedThisMonth / totalViolationsThisMonth) * 100).toFixed(1)
  const topCategory = mockTrendsData.violationsByCategory[0]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground font-[family-name:var(--font-space-grotesk)]">
                Compliance Trends
              </h1>
              <p className="text-muted-foreground mt-2">Analytics and trends for compliance violations over time</p>
            </div>
            <div className="flex items-center gap-2">
              <Select value={timePeriod} onValueChange={setTimePeriod}>
                <SelectTrigger className="w-[140px] bg-input border-border">
                  <Calendar className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7days">Last 7 days</SelectItem>
                  <SelectItem value="30days">Last 30 days</SelectItem>
                  <SelectItem value="3months">Last 3 months</SelectItem>
                  <SelectItem value="6months">Last 6 months</SelectItem>
                  <SelectItem value="1year">Last year</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="border-border bg-transparent"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
                Refresh
              </Button>
              <Button variant="outline" size="sm" onClick={handleExport} className="border-border bg-transparent">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="bg-card border-border">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-card-foreground">This Month</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-card-foreground font-[family-name:var(--font-space-grotesk)]">
                  {totalViolationsThisMonth}
                </div>
                <p className="text-xs text-muted-foreground">Total violations</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="bg-card border-border">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-card-foreground">Resolution Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600 font-[family-name:var(--font-space-grotesk)]">
                  {resolutionRate}%
                </div>
                <p className="text-xs text-muted-foreground">Violations resolved</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="bg-card border-border">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-card-foreground">Top Category</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-lg font-bold text-card-foreground font-[family-name:var(--font-space-grotesk)]">
                  {topCategory?.category}
                </div>
                <p className="text-xs text-muted-foreground">{topCategory?.violations} violations</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card className="bg-card border-border">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-card-foreground">Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600 font-[family-name:var(--font-space-grotesk)]">
                  -8.2%
                </div>
                <p className="text-xs text-muted-foreground">vs last month</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ViolationsByCategoryChart data={mockTrendsData.violationsByCategory} />
          <MonthlyTrendChart data={mockTrendsData.monthlyTrend} />
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ComplianceHeatmap />
          </div>
          <div>
            <TrendsInsights />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
