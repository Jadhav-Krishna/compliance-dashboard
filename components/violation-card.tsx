"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, CheckCircle, Clock, ExternalLink } from "lucide-react"

interface ViolationData {
  id: number
  productName: string
  platform: string
  violationType: string
  severity: "critical" | "warning" | "info"
  description: string
  dateFound: string
  status: "pending" | "resolved" | "in-progress"
}

interface ViolationCardProps {
  violation: ViolationData
  onStatusChange: (id: number, newStatus: string) => void
}

export function ViolationCard({ violation, onStatusChange }: ViolationCardProps) {
  const [isUpdating, setIsUpdating] = useState(false)

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "critical":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Critical</Badge>
      case "warning":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Warning</Badge>
      case "info":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Info</Badge>
      default:
        return <Badge variant="secondary">{severity}</Badge>
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <Badge variant="outline" className="border-yellow-300 text-yellow-700">
            <Clock className="w-3 h-3 mr-1" />
            Pending
          </Badge>
        )
      case "resolved":
        return (
          <Badge variant="outline" className="border-green-300 text-green-700">
            <CheckCircle className="w-3 h-3 mr-1" />
            Resolved
          </Badge>
        )
      case "in-progress":
        return (
          <Badge variant="outline" className="border-blue-300 text-blue-700">
            <AlertTriangle className="w-3 h-3 mr-1" />
            In Progress
          </Badge>
        )
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const handleStatusUpdate = async (newStatus: string) => {
    setIsUpdating(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))
    onStatusChange(violation.id, newStatus)
    setIsUpdating(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.01 }}
    >
      <Card className="bg-card border-border hover:shadow-md transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <CardTitle className="text-lg font-semibold text-card-foreground font-[family-name:var(--font-space-grotesk)]">
                {violation.violationType}
              </CardTitle>
              <div className="flex items-center gap-2">
                {getSeverityBadge(violation.severity)}
                {getStatusBadge(violation.status)}
              </div>
            </div>
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
              <ExternalLink className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-medium text-card-foreground mb-1">{violation.productName}</h4>
            <p className="text-sm text-muted-foreground">Platform: {violation.platform}</p>
          </div>

          <div>
            <p className="text-sm text-card-foreground leading-relaxed">{violation.description}</p>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-border">
            <div className="text-xs text-muted-foreground">
              Found on {new Date(violation.dateFound).toLocaleDateString()}
            </div>
            <div className="flex gap-2">
              {violation.status === "pending" && (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleStatusUpdate("in-progress")}
                    disabled={isUpdating}
                    className="border-border"
                  >
                    Start Review
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => handleStatusUpdate("resolved")}
                    disabled={isUpdating}
                    className="bg-primary text-primary-foreground"
                  >
                    Mark Resolved
                  </Button>
                </>
              )}
              {violation.status === "in-progress" && (
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => handleStatusUpdate("resolved")}
                  disabled={isUpdating}
                  className="bg-primary text-primary-foreground"
                >
                  Mark Resolved
                </Button>
              )}
              {violation.status === "resolved" && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleStatusUpdate("pending")}
                  disabled={isUpdating}
                  className="border-border"
                >
                  Reopen
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
