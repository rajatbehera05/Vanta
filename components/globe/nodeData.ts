export interface SecurityNode {
  id: string;
  name: string;
  country: string;
  region: string;
  lat: number;
  lng: number;
  status: "NORMAL" | "ELEVATED" | "CRITICAL";
  riskScore: number;
  activeEvents: number;
  recentEvent?: string;
  connectedTo?: string[];
}

export const GLOBAL_NODES: SecurityNode[] = [
  {
    id: "node-frankfurt",
    name: "FRANKFURT",
    country: "Germany",
    region: "Europe",
    lat: 50.1109,
    lng: 8.6821,
    status: "CRITICAL",
    riskScore: 92,
    activeEvents: 47,
    recentEvent: "Malware signature identified",
    connectedTo: ["node-toronto", "node-dubai", "node-london"],
  },
  {
    id: "node-toronto",
    name: "TORONTO",
    country: "Canada",
    region: "North America",
    lat: 43.6532,
    lng: -79.3832,
    status: "ELEVATED",
    riskScore: 78,
    activeEvents: 27,
    recentEvent: "Credential attack blocked",
    connectedTo: ["node-saopaulo", "node-london", "node-tokyo"],
  },
  {
    id: "node-singapore",
    name: "SINGAPORE",
    country: "Singapore",
    region: "Southeast Asia",
    lat: 1.3521,
    lng: 103.8198,
    status: "ELEVATED",
    riskScore: 84,
    activeEvents: 33,
    recentEvent: "Brute force attempt mitigated",
    connectedTo: ["node-mumbai", "node-tokyo", "node-sydney"],
  },
  {
    id: "node-saopaulo",
    name: "SÃO PAULO",
    country: "Brazil",
    region: "South America",
    lat: -23.5505,
    lng: -46.6333,
    status: "NORMAL",
    riskScore: 45,
    activeEvents: 12,
    recentEvent: "Ransomware payload intercepted",
    connectedTo: ["node-toronto", "node-frankfurt"],
  },
  {
    id: "node-mumbai",
    name: "MUMBAI",
    country: "India",
    region: "Asia",
    lat: 19.0760,
    lng: 72.8777,
    status: "ELEVATED",
    riskScore: 71,
    activeEvents: 29,
    recentEvent: "DDoS vector neutralised",
    connectedTo: ["node-singapore", "node-dubai"],
  },
  {
    id: "node-dubai",
    name: "DUBAI",
    country: "UAE",
    region: "Middle East",
    lat: 25.2048,
    lng: 55.2708,
    status: "NORMAL",
    riskScore: 58,
    activeEvents: 18,
    recentEvent: "Zero-day vulnerability probe isolated",
    connectedTo: ["node-frankfurt", "node-mumbai"],
  },
  {
    id: "node-sydney",
    name: "SYDNEY",
    country: "Australia",
    region: "Australia",
    lat: -33.8688,
    lng: 151.2093,
    status: "NORMAL",
    riskScore: 39,
    activeEvents: 8,
    recentEvent: "API anomaly filtered",
    connectedTo: ["node-singapore", "node-tokyo"],
  },
  {
    id: "node-tokyo",
    name: "TOKYO",
    country: "Japan",
    region: "East Asia",
    lat: 35.6762,
    lng: 139.6503,
    status: "CRITICAL",
    riskScore: 89,
    activeEvents: 41,
    recentEvent: "Advanced Persistent Threat isolated",
    connectedTo: ["node-singapore", "node-toronto", "node-sydney"],
  },
  {
    id: "node-london",
    name: "LONDON",
    country: "UK",
    region: "Europe",
    lat: 51.5074,
    lng: -0.1278,
    status: "NORMAL",
    riskScore: 62,
    activeEvents: 19,
    recentEvent: "Encrypted payload verified",
    connectedTo: ["node-frankfurt", "node-toronto"],
  },
];

export function latLngToVector3(lat: number, lng: number, radius: number = 2.4): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);

  return [x, y, z];
}
