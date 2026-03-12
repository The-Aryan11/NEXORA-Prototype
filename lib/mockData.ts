export type Domain =
  | "Geopolitics"
  | "Economics"
  | "Defense"
  | "Technology"
  | "Climate"
  | "Society";

export interface GraphNode {
  id: string;
  name: string;
  domain: Domain;
  val: number;
  description: string;
}

export interface GraphLink {
  source: string;
  target: string;
  label: string;
}

export interface GraphNodeWithCoords extends GraphNode {
  x?: number;
  y?: number;
  z?: number;
  vx?: number;
  vy?: number;
  vz?: number;
}

export const DOMAIN_COLORS: Record<Domain, string> = {
  Geopolitics: "#00d2ff",
  Economics: "#22c55e",
  Defense: "#3b82f6",
  Technology: "#a855f7",
  Climate: "#f59e0b",
  Society: "#ec4899",
};

export const DOMAIN_LABELS: Domain[] = [
  "Geopolitics",
  "Economics",
  "Defense",
  "Technology",
  "Climate",
  "Society",
];

const nodes: GraphNode[] = [
  {
    id: "india",
    name: "India",
    domain: "Geopolitics",
    val: 10,
    description:
      "World's largest democracy and rising multipolar power. India navigates strategic autonomy across defense, technology, and climate domains while balancing relations with both the US and Russia.",
  },
  {
    id: "usa",
    name: "United States",
    domain: "Geopolitics",
    val: 9,
    description:
      "Global superpower leading semiconductor export controls against China. The US is strengthening Indo-Pacific alliances through the Quad while reshoring critical technology manufacturing via the CHIPS Act.",
  },
  {
    id: "china",
    name: "China",
    domain: "Geopolitics",
    val: 9,
    description:
      "Second-largest global economy and primary target of US technology restrictions. Controls 60% of rare earth processing and is accelerating domestic chip development under Made in China 2025.",
  },
  {
    id: "taiwan",
    name: "Taiwan",
    domain: "Geopolitics",
    val: 7,
    description:
      "Home to TSMC and 90% of advanced chip manufacturing. Cross-strait tensions with China represent the highest-probability flashpoint for global semiconductor supply disruption.",
  },
  {
    id: "russia",
    name: "Russia",
    domain: "Geopolitics",
    val: 7,
    description:
      "Key defense supplier to India via S-400 and BrahMos systems. Western sanctions have pushed Russia toward deeper strategic alignment with China through the BRICS framework.",
  },
  {
    id: "japan",
    name: "Japan",
    domain: "Geopolitics",
    val: 6,
    description:
      "Critical Quad partner and major semiconductor equipment manufacturer. Japan has aligned with US export controls restricting advanced lithography equipment exports to Chinese chipmakers.",
  },
  {
    id: "france",
    name: "France",
    domain: "Geopolitics",
    val: 6,
    description:
      "Strategic defense partner of India and Rafale manufacturer. France is a key node in India's defense diversification strategy, offering technology transfer and co-development agreements.",
  },
  {
    id: "australia",
    name: "Australia",
    domain: "Geopolitics",
    val: 5,
    description:
      "Quad Alliance member and critical mineral supplier. Australia's rare earth and lithium deposits are central to reducing Chinese dominance in mineral supply chains.",
  },
  {
    id: "brics",
    name: "BRICS Alliance",
    domain: "Geopolitics",
    val: 6,
    description:
      "Expanded economic bloc including India, China, Russia, Brazil, and South Africa. Internal India-China tensions complicate unified bloc positions on technology governance and trade.",
  },
  {
    id: "quad",
    name: "Quad Alliance",
    domain: "Geopolitics",
    val: 6,
    description:
      "Strategic security dialogue between India, USA, Japan, and Australia. Increasingly focused on semiconductor supply chain resilience, maritime security, and critical technology cooperation.",
  },
  {
    id: "asean",
    name: "ASEAN Bloc",
    domain: "Geopolitics",
    val: 5,
    description:
      "Ten-nation Southeast Asian bloc positioned between US and Chinese influence spheres. ASEAN nations are emerging as alternative semiconductor assembly, testing, and packaging hubs.",
  },
  {
    id: "eu",
    name: "European Union",
    domain: "Geopolitics",
    val: 6,
    description:
      "Pursuing strategic semiconductor autonomy through the 43 billion European Chips Act while drafting the world's most comprehensive AI governance framework under the EU AI Act.",
  },
  {
    id: "tsmc",
    name: "Taiwan Semiconductor (TSMC)",
    domain: "Economics",
    val: 9,
    description:
      "Manufactures 90% of the world's most advanced chips below 7nm. TSMC is the single most critical node in the global semiconductor supply chain with a $200B+ market capitalization.",
  },
  {
    id: "rare_earth",
    name: "Rare Earth Minerals",
    domain: "Economics",
    val: 7,
    description:
      "China controls 60% of global mining and 87% of processing capacity. Essential for defense electronics, EV batteries, permanent magnets, and advanced semiconductor substrates.",
  },
  {
    id: "chip_shortage",
    name: "Global Chip Shortage",
    domain: "Economics",
    val: 8,
    description:
      "Ongoing semiconductor supply crisis affecting defense production timelines, automotive manufacturing, and 5G infrastructure deployment. Full supply normalization not expected before 2027.",
  },
  {
    id: "rupee",
    name: "Indian Rupee Volatility",
    domain: "Economics",
    val: 5,
    description:
      "Semiconductor import dependency contributes to trade deficit pressure. Each 10% chip price increase adds approximately 4,200 crore to India's annual electronics import bill.",
  },
  {
    id: "bri",
    name: "Belt and Road Initiative",
    domain: "Economics",
    val: 7,
    description:
      "China's trillion-dollar infrastructure program spanning 140+ countries. BRI creates economic dependencies that complicate India's neighborhood security and strategic positioning in South Asia.",
  },
  {
    id: "foxconn",
    name: "Foxconn India Plant",
    domain: "Economics",
    val: 6,
    description:
      "Foxconn's $19.5 billion semiconductor and electronics facilities in Tamil Nadu represent a critical step in India's chip assembly ambitions under the national Semiconductor Mission.",
  },
  {
    id: "chips_act",
    name: "CHIPS Act (US)",
    domain: "Economics",
    val: 7,
    description:
      "US legislation allocating $52.7 billion for domestic semiconductor manufacturing and research. Includes allied-nation cooperation provisions enabling co-investment with India and Japan.",
  },
  {
    id: "semi_fab",
    name: "Semiconductor Fab India",
    domain: "Economics",
    val: 6,
    description:
      "India's Semiconductor Mission targeting domestic fabrication capability. The $10 billion initiative with Tata-PSMC and CG-Tower partnerships aims to achieve 28nm production by 2029.",
  },
  {
    id: "defense_proc",
    name: "Indian Defense Procurement",
    domain: "Defense",
    val: 8,
    description:
      "India's $72 billion defense modernization program. 34% of critical semiconductor components are sourced from entities now affected by US-China export restriction cascades.",
  },
  {
    id: "drone_x",
    name: "Project X Drone Program",
    domain: "Defense",
    val: 7,
    description:
      "Classified autonomous combat drone program under DRDO requiring advanced AI accelerator chips and rare earth components. US export ban threatens the 2026 IOC deployment timeline.",
  },
  {
    id: "vikrant",
    name: "INS Vikrant Carrier",
    domain: "Defense",
    val: 6,
    description:
      "India's indigenous aircraft carrier, a 20,000 crore national milestone. Combat Management System electronics rely on imported processors facing supply chain uncertainty.",
  },
  {
    id: "drdo",
    name: "DRDO",
    domain: "Defense",
    val: 7,
    description:
      "India's premier defense R&D organization managing 52 laboratories. DRDO is developing domestic substitutes for 127 critical semiconductor components currently under sanction risk.",
  },
  {
    id: "export_ban",
    name: "US Export Ban on China",
    domain: "Defense",
    val: 8,
    description:
      "Sweeping US restrictions on advanced semiconductor technology exports to Chinese entities. Secondary cascade effects disrupt India's defense supply chain through shared dual-use suppliers.",
  },
  {
    id: "s400",
    name: "S-400 Missile System",
    domain: "Defense",
    val: 6,
    description:
      "Russian S-400 Triumf air defense system deployed by India. The $5.4 billion procurement creates CAATSA sanctions risk and complicates US-India defense technology sharing channels.",
  },
  {
    id: "indian_ocean",
    name: "Indian Ocean Security",
    domain: "Defense",
    val: 6,
    description:
      "India's primary maritime security domain spanning critical energy and trade shipping lanes. Naval surveillance and autonomous patrol systems require advanced semiconductor sensor networks.",
  },
  {
    id: "rafale",
    name: "Rafale Fighter Jets",
    domain: "Defense",
    val: 5,
    description:
      "36 French-origin Dassault Rafale multirole fighters operated by the Indian Air Force. Represents India's most advanced Western defense platform with guaranteed long-term component supply.",
  },
  {
    id: "digital_india",
    name: "Digital India Initiative",
    domain: "Technology",
    val: 7,
    description:
      "Flagship program digitizing governance and services for 1.4 billion citizens. Digital India's backbone depends on affordable and sovereign semiconductor supply.",
  },
  {
    id: "ai_regulation",
    name: "AI Regulation Framework",
    domain: "Technology",
    val: 5,
    description:
      "India's emerging risk-based AI governance framework balancing innovation promotion with algorithmic accountability, aligned with the Digital Personal Data Protection Act 2023.",
  },
  {
    id: "five_g",
    name: "5G Infrastructure",
    domain: "Technology",
    val: 6,
    description:
      "India's 5G rollout across 700+ cities by Jio and Airtel. The Huawei ban forced reliance on Ericsson, Nokia, and Samsung, increasing base station equipment costs by an estimated 20%.",
  },
  {
    id: "quantum",
    name: "Quantum Computing Race",
    domain: "Technology",
    val: 5,
    description:
      "National Quantum Mission with 6,000 crore allocation targeting quantum supremacy. Advances will disrupt cryptography, materials science, and pharmaceutical modeling for defense applications.",
  },
  {
    id: "isro",
    name: "ISRO Space Program",
    domain: "Technology",
    val: 6,
    description:
      "India's space agency operating 56 active satellites for communication, earth observation, and strategic early warning. Radiation-hardened chip procurement faces new export control barriers.",
  },
  {
    id: "huawei_ban",
    name: "Huawei 5G Ban",
    domain: "Technology",
    val: 6,
    description:
      "De facto restriction of Huawei from Indian 5G networks on national security grounds. Has accelerated indigenous telecom equipment R&D but increased near-term network deployment costs.",
  },
  {
    id: "cyber_warfare",
    name: "Cyber Warfare Division",
    domain: "Technology",
    val: 5,
    description:
      "India's integrated cyber defense capabilities under the Defence Cyber Agency. Advanced persistent threat detection requires next-generation AI inference hardware at the edge.",
  },
  {
    id: "cop28",
    name: "COP28 Climate Accord",
    domain: "Climate",
    val: 6,
    description:
      "Global climate agreement with binding emission reduction targets. India's net-zero 2070 commitment requires massive deployment of smart grid, EV, and renewable monitoring semiconductor systems.",
  },
  {
    id: "green_hydrogen",
    name: "Green Hydrogen Mission",
    domain: "Climate",
    val: 5,
    description:
      "National Green Hydrogen Mission targeting 5 million tonnes annual production by 2030. Electrolyzer manufacturing and intelligent control systems require specialized power semiconductor components.",
  },
  {
    id: "critical_minerals",
    name: "Critical Mineral Supply Chain",
    domain: "Climate",
    val: 6,
    description:
      "Global race to secure lithium, cobalt, and rare earth supply chains. India has signed bilateral mining MOUs with Australia, Argentina, Chile, and the Democratic Republic of Congo.",
  },
  {
    id: "tech_workforce",
    name: "Indian Tech Workforce",
    domain: "Society",
    val: 6,
    description:
      "India's 5.4 million IT professionals forming the backbone of global technology services. Reskilling for VLSI design, semiconductor fabrication, and chip architecture is a declared national priority.",
  },
  {
    id: "skills_gap",
    name: "Semiconductor Skills Gap",
    domain: "Society",
    val: 5,
    description:
      "Projected shortage of 300,000 semiconductor engineers by 2027. The skills deficit directly threatens timelines for India's domestic fab initiatives and defense electronics self-reliance goals.",
  },
];

const links: GraphLink[] = [
  { source: "usa", target: "china", label: "imposes sanctions on" },
  { source: "usa", target: "export_ban", label: "enacts" },
  { source: "usa", target: "chips_act", label: "legislates" },
  { source: "usa", target: "quad", label: "co-leads" },
  { source: "usa", target: "india", label: "strategic partner of" },
  { source: "usa", target: "taiwan", label: "arms sales to" },
  { source: "export_ban", target: "china", label: "restricts technology to" },
  { source: "export_ban", target: "tsmc", label: "limits exports from" },
  { source: "export_ban", target: "defense_proc", label: "disrupts supply for" },
  { source: "export_ban", target: "chip_shortage", label: "exacerbates" },
  { source: "china", target: "rare_earth", label: "controls supply of" },
  { source: "china", target: "bri", label: "funds" },
  { source: "china", target: "taiwan", label: "claims sovereignty over" },
  { source: "china", target: "russia", label: "strategic alignment with" },
  { source: "china", target: "brics", label: "member of" },
  { source: "china", target: "huawei_ban", label: "affected by" },
  { source: "taiwan", target: "tsmc", label: "hosts" },
  { source: "tsmc", target: "chip_shortage", label: "central to" },
  { source: "tsmc", target: "defense_proc", label: "supplies chips to" },
  { source: "india", target: "defense_proc", label: "funds" },
  { source: "india", target: "digital_india", label: "drives" },
  { source: "india", target: "isro", label: "funds" },
  { source: "india", target: "cop28", label: "commits to" },
  { source: "india", target: "brics", label: "member of" },
  { source: "india", target: "quad", label: "member of" },
  { source: "india", target: "foxconn", label: "hosts" },
  { source: "india", target: "indian_ocean", label: "secures" },
  { source: "india", target: "green_hydrogen", label: "launches" },
  { source: "india", target: "tech_workforce", label: "develops" },
  { source: "defense_proc", target: "drone_x", label: "funds" },
  { source: "defense_proc", target: "vikrant", label: "commissions" },
  { source: "defense_proc", target: "drdo", label: "contracts" },
  { source: "defense_proc", target: "rafale", label: "procures" },
  { source: "drdo", target: "drone_x", label: "develops" },
  { source: "drdo", target: "cyber_warfare", label: "operates" },
  { source: "france", target: "rafale", label: "manufactures" },
  { source: "france", target: "india", label: "tech transfer to" },
  { source: "russia", target: "s400", label: "supplies" },
  { source: "s400", target: "india", label: "deployed by" },
  { source: "s400", target: "usa", label: "tensions with" },
  { source: "quad", target: "indian_ocean", label: "secures" },
  { source: "quad", target: "japan", label: "includes" },
  { source: "quad", target: "australia", label: "includes" },
  { source: "chips_act", target: "semi_fab", label: "incentivizes" },
  { source: "chips_act", target: "chip_shortage", label: "mitigates" },
  { source: "foxconn", target: "semi_fab", label: "builds" },
  { source: "semi_fab", target: "skills_gap", label: "reveals" },
  { source: "tech_workforce", target: "skills_gap", label: "addresses" },
  { source: "rare_earth", target: "drone_x", label: "critical for" },
  { source: "rare_earth", target: "critical_minerals", label: "part of" },
  { source: "critical_minerals", target: "green_hydrogen", label: "enables" },
  { source: "critical_minerals", target: "australia", label: "sourced from" },
  { source: "chip_shortage", target: "rupee", label: "pressures" },
  { source: "chip_shortage", target: "five_g", label: "delays" },
  { source: "digital_india", target: "five_g", label: "requires" },
  { source: "digital_india", target: "ai_regulation", label: "shapes" },
  { source: "huawei_ban", target: "five_g", label: "disrupts" },
  { source: "eu", target: "ai_regulation", label: "co-drafts" },
  { source: "quantum", target: "cyber_warfare", label: "enhances" },
  { source: "cop28", target: "green_hydrogen", label: "accelerates" },
  { source: "bri", target: "asean", label: "targets" },
  { source: "isro", target: "drone_x", label: "satellite support for" },
  { source: "japan", target: "semi_fab", label: "invests in" },
];

export const graphData: { nodes: GraphNode[]; links: GraphLink[] } = {
  nodes,
  links,
};

export const alertMessages: string[] = [
  "ANOMALY: 40% sentiment drop in Taiwan semiconductor sector — potential TSMC supply disruption imminent",
  "SIGINT INTERCEPT: Unusual PLA Navy movement in Taiwan Strait correlates with TSMC Q3 guidance revision",
  "CRITICAL: China announces rare earth export licensing restrictions effective 72 hours — DRDO procurement at risk",
  "ECONOMIC: Rupee at 86.4/USD — semiconductor import costs projected to rise 18% in Q3 2026",
  "CYBER: APT-41 activity targeting Indian defense contractors — semiconductor IP exfiltration pattern detected",
  "DEFENSE: Project X Drone IOC timeline slipped 4 months due to AI accelerator chip procurement delay",
  "SUPPLY CHAIN: TSMC 3nm allocation for Indian defense orders deprioritized by 30% — escalation required",
  "GEOPOLITICAL: BRICS summit communique reveals fracture on semiconductor technology governance positions",
];

export const demoQueryResponse = `**Analysis Complete — Confidence: 94.7% | Sources: 847 | Classification: SECRET//REL TO IND**

US Section 301 sanctions on Chinese semiconductor entities will disrupt approximately **14% of India's legacy defense electronics supply chain** over the next 6 months.

**Key Findings:**
• 23 active Indian defense programs have direct dependency on 6 sanctioned Chinese chip suppliers
• DRDO's Project X Autonomous Drone IOC faces 8-month delay without alternative sourcing
• Taiwan Semiconductor (TSMC) advanced node capacity oversubscribed — Indian defense orders deprioritized 30%
• Rare earth component costs projected to increase 22% due to Chinese export licensing changes

**Cascading Impact Assessment:**
↳ Indian Defense Procurement → 34% component exposure [CRITICAL]
↳ Project X Drone Program → AI accelerator chips unavailable [CRITICAL]
↳ INS Vikrant CMS → Legacy processors still accessible [MODERATE]
↳ 5G Infrastructure → 6-month delay across 12 Tier-1 cities [HIGH]
↳ ISRO NavIC constellation → Radiation-hardened chips backordered [MODERATE]

**Recommended Strategic Actions:**
1. Accelerate bilateral tech-transfer agreement with France (Safran/Thales Group)
2. Fast-track Semiconductor Fab India under US CHIPS Act allied-nation co-investment
3. Invoke Quad Alliance semiconductor supply chain resilience protocol (Article 7)
4. Activate DRDO's domestic chip substitution program for 127 at-risk components
5. Initiate emergency procurement from Japan (Renesas) for critical defense-grade MCUs

**Risk Level: HIGH | Time Horizon: 6 months | Next Automated Review: 48 hours**`;

export function generateThreatSparkline(nodeId: string): number[] {
  let hash = 0;
  for (let i = 0; i < nodeId.length; i++) {
    hash = (hash << 5) - hash + nodeId.charCodeAt(i);
    hash |= 0;
  }
  const seed = Math.abs(hash);
  const data: number[] = [];
  let value = 30 + (seed % 40);
  for (let i = 0; i < 12; i++) {
    const delta = ((seed * (i + 1) * 7) % 21) - 10;
    value = Math.max(10, Math.min(95, value + delta));
    data.push(Math.round(value));
  }
  return data;
}
