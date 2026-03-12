# 🌐 NEXORA: The Global Ontology Intelligence Engine

> **Team Aegis Vanguard** | India Innovates 2026 | Domain: Digital Democracy

NEXORA is a classified, production-grade intelligence dashboard designed for the Prime Minister's Office. It ingests fragmented global events and synthesizes them into a real-time, interactive 3D ontology—revealing hidden strategic threats and opportunities for India before they materialize.

---

## 🚀 The Vision

In an era of hyper-connected global crises, linear intelligence fails. A minor policy shift in Washington can cripple a defense supply chain in New Delhi. 

**The NEXORA Prototype** demonstrates a completely autonomous intelligence loop. By mapping global entities across six critical domains, NEXORA simulates an AI-driven "war room" capable of mapping geopolitical ripple effects in real-time. 

### 🛑 The Live Scenario: The Semiconductor Ripple
This prototype is currently simulating a high-stakes strategic narrative: **A US-China semiconductor conflict affecting Indian defense.** Interact with the 3D graph to trace how a *US Export Ban* on *Chinese Tech* disrupts *Taiwanese Semiconductor* output, ultimately creating a 14% supply chain bottleneck for *Indian Defense Procurement* (specifically impacting *Project X Drone*).

---

## 🎨 The Interface & Design System

NEXORA operates on a meticulously crafted, glassmorphism-heavy UI optimized for focus and speed. The dashboard is restricted to a `100vh/100vw` zero-scroll environment, featuring a deep slate backdrop (`#0a1628`) and glowing, domain-specific data nodes.

### The 6 Strategic Domains
Our intelligence web categorizes all global entities into six strict domains, instantly recognizable by their hex signatures:
* **Geopolitics:** Cyan (`#00d2ff`)
* **Economics:** Green (`#22c55e`)
* **Defense:** Blue (`#3b82f6`)
* **Technology:** Purple (`#a855f7`)
* **Climate:** Amber (`#f59e0b`)
* **Society:** Pink (`#ec4899`)

---

## 🛠️ Technical Architecture

NEXORA is built for absolute performance, leveraging a modern React Server Components architecture merged with heavy client-side WebGL rendering.

* **Framework:** Next.js 14+ (App Router)
* **Language:** TypeScript (Strict Mode)
* **Styling:** Tailwind CSS (Glassmorphism, CSS keyframe animations)
* **3D Rendering:** `three.js` & `react-force-graph-3d` (Dynamically imported to bypass SSR limitations)
* **Icons & Data Vis:** `lucide-react` & `recharts`

### Core Modules
1.  **Autonomous 3D Graph (`<Graph3D />`):** A fully interactive, auto-rotating WebGL canvas. Features directional particle flow to visualize intelligence relationships (e.g., "sanctions", "funds", "disrupts").
2.  **State Orchestrator (`page.tsx`):** Acts as the primary client boundary, managing state lifts from the 3D graph to the intelligence panels instantly.
3.  **Live Intelligence Panel:** Surfaces real-time entity briefs, a live alert marquee (CSS-driven), and a Natural Language Query engine simulating an LLM streaming response.

---

## ⚙️ Running Locally

Because NEXORA relies on heavily optimized WebGL and Next.js, running the development server is incredibly straightforward.

```bash
# 1. Clone the repository
git clone [https://github.com/your-repo/nexora.git](https://github.com/your-repo/nexora.git)

# 2. Install dependencies
npm install

# 3. Start the intelligence engine
npm run dev
