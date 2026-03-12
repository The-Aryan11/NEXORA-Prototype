"use client";

import React, { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import TopNav from "@/components/TopNav";
import Sidebar from "@/components/Sidebar";
import IntelligencePanel from "@/components/IntelligencePanel";
import SplashScreen from "@/components/SplashScreen";
import { graphData, demoQueryResponse } from "@/lib/mockData";
import type { GraphNodeWithCoords } from "@/lib/mockData";

const Graph3D = dynamic(() => import("@/components/Graph3D"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full w-full">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-16 h-16 border-2 border-nexora-geopolitics/30 rounded-full animate-spin">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-nexora-geopolitics rounded-full" />
          </div>
          <div className="absolute inset-2 w-12 h-12 border-2 border-nexora-technology/20 rounded-full animate-spin" style={{ animationDirection: "reverse" }} />
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="text-sm font-medium text-white/80 tracking-wider uppercase">
            Initializing Knowledge Graph
          </span>
          <span className="text-xs text-slate-500">
            Loading 3D intelligence topology...
          </span>
        </div>
      </div>
    </div>
  ),
});

export default function DashboardPage() {
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [selectedNode, setSelectedNode] = useState<GraphNodeWithCoords | null>(null);
  const [queryResult, setQueryResult] = useState<string | null>(null);
  const [isQuerying, setIsQuerying] = useState<boolean>(false);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  const handleNodeClick = useCallback((node: GraphNodeWithCoords) => {
    setSelectedNode(node);
  }, []);

  const handleRunQuery = useCallback(() => {
    if (isQuerying) return;
    setIsQuerying(true);
    setQueryResult(null);
    setTimeout(() => {
      setIsQuerying(false);
      setQueryResult(demoQueryResponse);
    }, 2400);
  }, [isQuerying]);

  const handleClearSelection = useCallback(() => {
    setSelectedNode(null);
  }, []);

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  return (
    <div className="relative flex flex-col h-screen w-screen overflow-hidden bg-nexora-bg animate-fade-in">
      <TopNav />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <div className="flex flex-1 overflow-hidden">
          <div className="relative w-[65%] h-full overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent z-10" />
            <div className="absolute top-4 left-4 z-20 glass-panel px-3 py-2.5 flex flex-col gap-1.5 opacity-80 hover:opacity-100 transition-opacity duration-300">
              <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold mb-0.5">
                Domains
              </span>
              {([
                ["Geopolitics", "#00d2ff"],
                ["Economics", "#22c55e"],
                ["Defense", "#3b82f6"],
                ["Technology", "#a855f7"],
                ["Climate", "#f59e0b"],
                ["Society", "#ec4899"],
              ] as const).map(([label, color]) => (
                <div key={label} className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: color, boxShadow: `0 0 6px ${color}50` }}
                  />
                  <span className="text-[10px] text-slate-300 font-medium">{label}</span>
                </div>
              ))}
            </div>
            <div className="absolute bottom-4 left-4 z-20 glass-panel px-3 py-2 opacity-70">
              <div className="flex items-center gap-3 text-[10px] text-slate-400">
                <span><span className="text-white font-semibold">{graphData.nodes.length}</span> entities</span>
                <span className="w-px h-3 bg-white/10" />
                <span><span className="text-white font-semibold">{graphData.links.length}</span> relationships</span>
                <span className="w-px h-3 bg-white/10" />
                <span><span className="text-white font-semibold">6</span> domains</span>
              </div>
            </div>
            <div className="absolute bottom-4 right-6 z-20 glass-panel px-2.5 py-1.5 opacity-50 hover:opacity-80 transition-opacity duration-300">
              <div className="flex items-center gap-2 text-[9px] text-slate-500">
                <span className="px-1 py-0.5 rounded bg-white/5 border border-white/10 font-mono text-[8px]">Scroll</span>
                <span>Zoom</span>
                <span className="w-px h-2.5 bg-white/10" />
                <span className="px-1 py-0.5 rounded bg-white/5 border border-white/10 font-mono text-[8px]">Drag</span>
                <span>Rotate</span>
                <span className="w-px h-2.5 bg-white/10" />
                <span className="px-1 py-0.5 rounded bg-white/5 border border-white/10 font-mono text-[8px]">Click</span>
                <span>Select</span>
              </div>
            </div>
            <Graph3D graphData={graphData} onNodeClick={handleNodeClick} />
          </div>
          <div className="w-[35%] h-full overflow-hidden border-l border-white/[0.04]">
            <IntelligencePanel
              selectedNode={selectedNode}
              queryResult={queryResult}
              isQuerying={isQuerying}
              onRunQuery={handleRunQuery}
              onClearSelection={handleClearSelection}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
