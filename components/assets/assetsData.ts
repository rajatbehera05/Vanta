export type AssetStatus = "healthy" | "warning" | "critical";
export type AssetCategory = "ALL" | "SERVERS" | "ENDPOINTS" | "DATABASES" | "CLOUD" | "APIs";

export interface AssetActivity {
  event: string;
  time: string;
}

export interface Asset {
  id: string;
  name: string;
  type: "Server" | "Endpoint" | "Database" | "Cloud" | "API";
  location: string;
  country: string;
  status: AssetStatus;
  riskScore: number;
  lastActivity: string;
  lastScan: string;
  threatsDetected: number;
  uptime: string;
  ipAddress: string;
  os?: string;
  recentActivity: AssetActivity[];
  securityHealth: number;
  performanceHealth: number;
  complianceHealth: number;
}

export const MOCK_ASSETS: Asset[] = [
  {
    id: "a-001",
    name: "Production API Gateway",
    type: "API",
    location: "Mumbai",
    country: "India",
    status: "healthy",
    riskScore: 18,
    lastActivity: "2 min ago",
    lastScan: "2 min ago",
    threatsDetected: 1,
    uptime: "99.99%",
    ipAddress: "10.0.1.42",
    recentActivity: [
      { event: "Rate limit threshold adjusted", time: "2 min ago" },
      { event: "Security scan completed", time: "14 min ago" },
      { event: "SSL certificate rotated", time: "1 hr ago" },
    ],
    securityHealth: 94,
    performanceHealth: 98,
    complianceHealth: 100,
  },
  {
    id: "a-002",
    name: "Authentication Server",
    type: "Server",
    location: "Frankfurt",
    country: "Germany",
    status: "warning",
    riskScore: 42,
    lastActivity: "4 min ago",
    lastScan: "2 min ago",
    threatsDetected: 3,
    uptime: "99.98%",
    ipAddress: "10.0.2.11",
    os: "Ubuntu 22.04 LTS",
    recentActivity: [
      { event: "Suspicious login attempt blocked", time: "4 min ago" },
      { event: "Security scan completed", time: "14 min ago" },
      { event: "Configuration change detected", time: "28 min ago" },
    ],
    securityHealth: 72,
    performanceHealth: 91,
    complianceHealth: 100,
  },
  {
    id: "a-003",
    name: "Customer Database",
    type: "Database",
    location: "Singapore",
    country: "Singapore",
    status: "healthy",
    riskScore: 12,
    lastActivity: "7 min ago",
    lastScan: "7 min ago",
    threatsDetected: 0,
    uptime: "100%",
    ipAddress: "10.0.3.88",
    os: "PostgreSQL 15.3",
    recentActivity: [
      { event: "Automated backup completed", time: "7 min ago" },
      { event: "Index optimization run", time: "1 hr ago" },
      { event: "Access audit log exported", time: "3 hr ago" },
    ],
    securityHealth: 98,
    performanceHealth: 95,
    complianceHealth: 100,
  },
  {
    id: "a-004",
    name: "Employee Endpoint Cluster",
    type: "Endpoint",
    location: "Toronto",
    country: "Canada",
    status: "critical",
    riskScore: 67,
    lastActivity: "11 min ago",
    lastScan: "11 min ago",
    threatsDetected: 7,
    uptime: "97.2%",
    ipAddress: "10.0.4.0/24",
    os: "Windows 11",
    recentActivity: [
      { event: "Malware signature detected on Node 14", time: "11 min ago" },
      { event: "Lateral movement attempt blocked", time: "22 min ago" },
      { event: "Patch deployment failed on 3 nodes", time: "1 hr ago" },
    ],
    securityHealth: 41,
    performanceHealth: 78,
    complianceHealth: 63,
  },
  {
    id: "a-005",
    name: "Cloud Storage Cluster",
    type: "Cloud",
    location: "São Paulo",
    country: "Brazil",
    status: "healthy",
    riskScore: 29,
    lastActivity: "16 min ago",
    lastScan: "16 min ago",
    threatsDetected: 2,
    uptime: "99.95%",
    ipAddress: "AWS S3 / us-east-1",
    recentActivity: [
      { event: "Bucket policy reviewed", time: "16 min ago" },
      { event: "Object access anomaly resolved", time: "42 min ago" },
      { event: "Data encryption verified", time: "2 hr ago" },
    ],
    securityHealth: 82,
    performanceHealth: 97,
    complianceHealth: 95,
  },
  {
    id: "a-006",
    name: "Load Balancer — EU West",
    type: "Server",
    location: "London",
    country: "United Kingdom",
    status: "healthy",
    riskScore: 9,
    lastActivity: "1 min ago",
    lastScan: "5 min ago",
    threatsDetected: 0,
    uptime: "99.99%",
    ipAddress: "172.16.0.1",
    os: "NGINX / Alpine Linux",
    recentActivity: [
      { event: "Traffic routing updated", time: "1 min ago" },
      { event: "Health check passed", time: "5 min ago" },
      { event: "Certificate renewed", time: "6 hr ago" },
    ],
    securityHealth: 99,
    performanceHealth: 100,
    complianceHealth: 100,
  },
];
