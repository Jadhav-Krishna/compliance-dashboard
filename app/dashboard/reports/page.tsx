"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { ReportsTable } from "@/components/reports-table"
import { mockReportsData } from "@/data/mock-data"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, CheckCircle, AlertTriangle, AlertCircle } from "lucide-react"

export default function ReportsPage() {
  // Calculate summary statistics
  const totalReports = mockReportsData.length
  const compliantCount = mockReportsData.filter((item) => item.status === "compliant").length
  const warningCount = mockReportsData.filter((item) => item.status === "warning").length
  const criticalCount = mockReportsData.filter((item) => item.status === "critical").length

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-3xl font-bold text-foreground font-[family-name:var(--font-space-grotesk)]">
            Compliance Reports
          </h1>
          <p className="text-muted-foreground mt-2">
            Detailed reports of product listings and compliance status across all platforms
          </p>
        </motion.div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-card-foreground">Total Reports</CardTitle>
                <FileText className="w-4 h-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-card-foreground font-[family-name:var(--font-space-grotesk)]">
                  {totalReports}
                </div>
                <p className="text-xs text-muted-foreground">Product listings scanned</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-card-foreground">Compliant</CardTitle>
                <CheckCircle className="w-4 h-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600 font-[family-name:var(--font-space-grotesk)]">
                  {compliantCount}
                </div>
                <p className="text-xs text-muted-foreground">
                  {((compliantCount / totalReports) * 100).toFixed(1)}% of total
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-card-foreground">Warnings</CardTitle>
                <AlertTriangle className="w-4 h-4 text-yellow-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600 font-[family-name:var(--font-space-grotesk)]">
                  {warningCount}
                </div>
                <p className="text-xs text-muted-foreground">
                  {((warningCount / totalReports) * 100).toFixed(1)}% of total
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card className="bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-card-foreground">Critical</CardTitle>
                <AlertCircle className="w-4 h-4 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600 font-[family-name:var(--font-space-grotesk)]">
                  {criticalCount}
                </div>
                <p className="text-xs text-muted-foreground">
                  {((criticalCount / totalReports) * 100).toFixed(1)}% of total
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Reports Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <ReportsTable data={mockReportsData} />
        </motion.div>
      </div>
    </DashboardLayout>
  )
}
