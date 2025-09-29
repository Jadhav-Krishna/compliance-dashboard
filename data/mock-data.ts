export const mockMetrics = {
  totalListings: 12847,
  complianceRate: 87.3,
  violationsFound: 1632,
  lastScanDate: "2024-01-15T10:30:00Z",
}

export const mockChartData = {
  complianceOverview: [
    { name: "Compliant", value: 87.3, color: "#8b5cf6" },
    { name: "Non-Compliant", value: 12.7, color: "#dc2626" },
  ],
  violationsTrend: [
    { month: "Jul", violations: 1200 },
    { month: "Aug", violations: 1450 },
    { month: "Sep", violations: 1320 },
    { month: "Oct", violations: 1680 },
    { month: "Nov", violations: 1520 },
    { month: "Dec", violations: 1632 },
  ],
}

export const mockReportsData = [
  {
    id: 1,
    productName: "Premium Organic Rice 5kg",
    platform: "Amazon",
    complianceScore: 95,
    issuesFound: ["Missing MRP on package"],
    dateScanned: "2024-01-15",
    status: "warning",
  },
  {
    id: 2,
    productName: "Wireless Bluetooth Headphones",
    platform: "Flipkart",
    complianceScore: 100,
    issuesFound: [],
    dateScanned: "2024-01-15",
    status: "compliant",
  },
  {
    id: 3,
    productName: "Cotton T-Shirt Pack of 3",
    platform: "Myntra",
    complianceScore: 72,
    issuesFound: ["Wrong unit measurement", "Missing country of origin"],
    dateScanned: "2024-01-14",
    status: "critical",
  },
  {
    id: 4,
    productName: "Smartphone 128GB",
    platform: "Amazon",
    complianceScore: 88,
    issuesFound: ["Incomplete warranty information"],
    dateScanned: "2024-01-14",
    status: "warning",
  },
  {
    id: 5,
    productName: "Kitchen Mixer Grinder",
    platform: "Flipkart",
    complianceScore: 100,
    issuesFound: [],
    dateScanned: "2024-01-13",
    status: "compliant",
  },
]

export const mockViolationsData = [
  {
    id: 1,
    productName: "Premium Organic Rice 5kg",
    platform: "Amazon",
    violationType: "Missing MRP",
    severity: "warning",
    description: "Maximum Retail Price not displayed on product packaging",
    dateFound: "2024-01-15",
    status: "pending",
  },
  {
    id: 2,
    productName: "Cotton T-Shirt Pack of 3",
    platform: "Myntra",
    violationType: "Wrong Unit",
    severity: "critical",
    description: "Product weight displayed in incorrect units (lbs instead of kg)",
    dateFound: "2024-01-14",
    status: "pending",
  },
  {
    id: 3,
    productName: "Cotton T-Shirt Pack of 3",
    platform: "Myntra",
    violationType: "Missing Origin",
    severity: "critical",
    description: "Country of origin information not provided",
    dateFound: "2024-01-14",
    status: "pending",
  },
  {
    id: 4,
    productName: "Smartphone 128GB",
    platform: "Amazon",
    violationType: "Incomplete Warranty",
    severity: "warning",
    description: "Warranty terms and conditions not clearly specified",
    dateFound: "2024-01-14",
    status: "resolved",
  },
]

export const mockTrendsData = {
  violationsByCategory: [
    { category: "Food & Beverages", violations: 450 },
    { category: "Electronics", violations: 320 },
    { category: "Clothing", violations: 280 },
    { category: "Home & Garden", violations: 200 },
    { category: "Health & Beauty", violations: 180 },
    { category: "Sports", violations: 120 },
  ],
  monthlyTrend: [
    { month: "Jan", violations: 1200, resolved: 1100 },
    { month: "Feb", violations: 1450, resolved: 1300 },
    { month: "Mar", violations: 1320, resolved: 1250 },
    { month: "Apr", violations: 1680, resolved: 1500 },
    { month: "May", violations: 1520, resolved: 1400 },
    { month: "Jun", violations: 1632, resolved: 1450 },
  ],
}
