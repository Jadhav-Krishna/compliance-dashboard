"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { MetricCard } from "@/components/metric-card"
import { ComplianceOverviewChart } from "@/components/compliance-overview-chart"
import { AdvancedAreaChart } from "@/components/advanced-area-chart"
import { AnimatedGaugeChart } from "@/components/animated-gauge-chart"
import { InteractiveFunnelChart } from "@/components/interactive-funnel-chart"
import { RealTimeMetricsGrid } from "@/components/real-time-metrics-grid"
import { mockMetrics, mockChartData } from "@/data/mock-data"
import { ShoppingCart, CheckCircle, AlertTriangle, Calendar, TrendingUp, FileText } from "lucide-react"

export default function DashboardPage() {
  const enhancedTrendData = [
    { month: "Jan", violations: 1200, resolved: 1100 },
    { month: "Feb", violations: 1450, resolved: 1300 },
    { month: "Mar", violations: 1320, resolved: 1250 },
    { month: "Apr", violations: 1680, resolved: 1500 },
    { month: "May", violations: 1520, resolved: 1400 },
    { month: "Jun", violations: 1632, resolved: 1450 },
  ]

  const funnelData = [
    {
      stage: "Products Scanned",
      value: 12847,
      color: "#8b5cf6",
      description: "Total products processed by AI scanner",
    },
    { stage: "Issues Detected", value: 3420, color: "#f59e0b", description: "Potential compliance violations found" },
    { stage: "Manual Review", value: 1632, color: "#ef4444", description: "Issues requiring human verification" },
    { stage: "Confirmed Violations", value: 847, color: "#dc2626", description: "Verified compliance violations" },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground font-[family-name:var(--font-space-grotesk)]">
            Dashboard Overview
          </h1>
          <p className="text-muted-foreground mt-2">Monitor your e-commerce compliance status and key metrics</p>
        </div>

        <RealTimeMetricsGrid />

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Total Listings Scanned"
            value={mockMetrics.totalListings.toLocaleString()}
            subtitle="Active product listings"
            icon={ShoppingCart}
            trend={{ value: 12.5, isPositive: true }}
            delay={0}
          />
          <MetricCard
            title="Compliance Rate"
            value={`${mockMetrics.complianceRate}%`}
            subtitle="Overall compliance score"
            icon={CheckCircle}
            trend={{ value: 2.3, isPositive: true }}
            delay={0.1}
          />
          <MetricCard
            title="Violations Found"
            value={mockMetrics.violationsFound.toLocaleString()}
            subtitle="Requiring attention"
            icon={AlertTriangle}
            trend={{ value: -8.2, isPositive: false }}
            delay={0.2}
          />
          <MetricCard
            title="Last Scan"
            value="Today"
            subtitle={new Date(mockMetrics.lastScanDate).toLocaleDateString()}
            icon={Calendar}
            delay={0.3}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AdvancedAreaChart
            data={enhancedTrendData}
            title="Violations & Resolutions Trend"
            description="Advanced analytics with predictive insights and trend analysis"
          />
          <AnimatedGaugeChart
            value={mockMetrics.complianceRate}
            title="Compliance Score"
            description="Real-time compliance rating with animated gauge"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <InteractiveFunnelChart
              data={funnelData}
              title="Compliance Detection Funnel"
              description="Track the flow from product scanning to violation confirmation"
            />
          </div>
          <div>
            <ComplianceOverviewChart data={mockChartData.complianceOverview} />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-card-foreground font-[family-name:var(--font-space-grotesk)] mb-4">
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-3 p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors cursor-pointer">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="font-medium text-foreground">Generate Report</p>
                <p className="text-sm text-muted-foreground">Create compliance summary</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors cursor-pointer">
              <div className="w-10 h-10 bg-chart-2 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-medium text-foreground">Review Violations</p>
                <p className="text-sm text-muted-foreground">Check pending issues</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors cursor-pointer">
              <div className="w-10 h-10 bg-chart-4 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-gray-800" />
              </div>
              <div>
                <p className="font-medium text-foreground">View Trends</p>
                <p className="text-sm text-muted-foreground">Analyze performance</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
