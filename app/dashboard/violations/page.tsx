"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { ViolationCard } from "@/components/violation-card"
import { ViolationsFilters } from "@/components/violations-filters"
import { mockViolationsData } from "@/data/mock-data"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, Clock, CheckCircle, AlertCircle } from "lucide-react"

export default function ViolationsPage() {
  const [violations, setViolations] = useState(mockViolationsData)
  const [searchTerm, setSearchTerm] = useState("")
  const [severityFilter, setSeverityFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [platformFilter, setPlatformFilter] = useState("all")

  // Filter violations based on search and filters
  const filteredViolations = violations.filter((violation) => {
    const matchesSearch =
      violation.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      violation.violationType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      violation.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSeverity = severityFilter === "all" || violation.severity === severityFilter
    const matchesStatus = statusFilter === "all" || violation.status === statusFilter
    const matchesPlatform = platformFilter === "all" || violation.platform === platformFilter
    return matchesSearch && matchesSeverity && matchesStatus && matchesPlatform
  })

  // Calculate summary statistics
  const totalViolations = violations.length
  const pendingCount = violations.filter((v) => v.status === "pending").length
  const inProgressCount = violations.filter((v) => v.status === "in-progress").length
  const resolvedCount = violations.filter((v) => v.status === "resolved").length
  const criticalCount = violations.filter((v) => v.severity === "critical").length

  const handleStatusChange = (id: number, newStatus: string) => {
    setViolations((prev) => prev.map((v) => (v.id === id ? { ...v, status: newStatus as any } : v)))
  }

  const handleClearFilters = () => {
    setSearchTerm("")
    setSeverityFilter("all")
    setStatusFilter("all")
    setPlatformFilter("all")
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-3xl font-bold text-foreground font-[family-name:var(--font-space-grotesk)]">
            Violations Tracking
          </h1>
          <p className="text-muted-foreground mt-2">
            Monitor and manage compliance violations across your product listings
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
                <CardTitle className="text-sm font-medium text-card-foreground">Total Violations</CardTitle>
                <AlertTriangle className="w-4 h-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-card-foreground font-[family-name:var(--font-space-grotesk)]">
                  {totalViolations}
                </div>
                <p className="text-xs text-muted-foreground">
                  {criticalCount} critical, {totalViolations - criticalCount} others
                </p>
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
                <CardTitle className="text-sm font-medium text-card-foreground">Pending</CardTitle>
                <Clock className="w-4 h-4 text-yellow-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600 font-[family-name:var(--font-space-grotesk)]">
                  {pendingCount}
                </div>
                <p className="text-xs text-muted-foreground">Awaiting review</p>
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
                <CardTitle className="text-sm font-medium text-card-foreground">In Progress</CardTitle>
                <AlertCircle className="w-4 h-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600 font-[family-name:var(--font-space-grotesk)]">
                  {inProgressCount}
                </div>
                <p className="text-xs text-muted-foreground">Being reviewed</p>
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
                <CardTitle className="text-sm font-medium text-card-foreground">Resolved</CardTitle>
                <CheckCircle className="w-4 h-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600 font-[family-name:var(--font-space-grotesk)]">
                  {resolvedCount}
                </div>
                <p className="text-xs text-muted-foreground">
                  {((resolvedCount / totalViolations) * 100).toFixed(1)}% resolution rate
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <ViolationsFilters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            severityFilter={severityFilter}
            onSeverityChange={setSeverityFilter}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            platformFilter={platformFilter}
            onPlatformChange={setPlatformFilter}
            onClearFilters={handleClearFilters}
          />
        </motion.div>

        {/* Results Summary */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {filteredViolations.length} of {totalViolations} violations
          </p>
        </div>

        {/* Violations List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredViolations.map((violation, index) => (
            <motion.div
              key={violation.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.6 + index * 0.05 }}
            >
              <ViolationCard violation={violation} onStatusChange={handleStatusChange} />
            </motion.div>
          ))}
        </div>

        {filteredViolations.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-center py-12"
          >
            <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No violations found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  )
}
