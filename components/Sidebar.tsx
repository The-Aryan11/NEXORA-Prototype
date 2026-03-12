"use client";

import React, { useState } from "react";
import {
  Globe,
  Network,
  ShieldAlert,
  Terminal,
  Radio,
  Settings,
  BarChart3,
  Layers,
} from "lucide-react";

interface SidebarItem {
  icon: React.ElementType;
  label: string;
  id: string;
  active?: boolean;
}

const topItems: SidebarItem[] = [
  { icon: Globe, label: "Geopolitical Map", id: "globe" },
  { icon: Network, label: "Knowledge Graph", id: "network", active: true },
  { icon: ShieldAlert, label: "Threat Assessment", id: "threat" },
  { icon: Terminal, label: "Intelligence Query", id: "query" },
  { icon: Radio, label: "Signal Intercepts", id: "signals" },
  { icon: BarChart3, label: "Analytics", id: "analytics" },
  { icon: Layers, label: "Data Layers", id: "layers" },
];

const bottomItems: SidebarItem[] = [
  { icon: Settings, label: "Settings", id: "settings" },
];

export default function Sidebar() {
  const [activeId, setActiveId] = useState<string>("network");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <aside className="relative z-40 flex flex-col items-center justify-between w-16 h-full py-3 bg-[#0a1628]/60 backdrop-blur-xl border-r border-white/[0.06] flex-shrink-0">
      <div className="flex flex-col items-center gap-1">
        {topItems.map((item) => {
          const isActive = activeId === item.id;
          const isHovered = hoveredId === item.id;
          const Icon = item.icon;

          return (
            <div key={item.id} className="relative group">
              <button
                onClick={() => setActiveId(item.id)}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`
                  relative flex items-center justify-center w-10 h-10 rounded-xl
                  transition-all duration-200 ease-out
                  ${
                    isActive
                      ? "bg-nexora-geopolitics/15 text-nexora-geopolitics shadow-lg shadow-nexora-geopolitics/10"
                      : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
                  }
                `}
                title={item.label}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-[5px] w-[3px] h-5 rounded-r-full bg-nexora-geopolitics shadow-[0_0_8px_rgba(0,210,255,0.5)]" />
                )}
                <Icon className="w-[18px] h-[18px]" strokeWidth={isActive ? 2.2 : 1.8} />
              </button>
              <div
                className={`
                  absolute left-full top-1/2 -translate-y-1/2 ml-3
                  px-2.5 py-1.5 rounded-lg
                  bg-slate-800/95 backdrop-blur-sm border border-white/10
                  shadow-xl shadow-black/30
                  text-[11px] font-medium text-white whitespace-nowrap
                  pointer-events-none transition-all duration-200
                  ${isHovered ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-1"}
                `}
              >
                {item.label}
                <div className="absolute right-full top-1/2 -translate-y-1/2 w-0 h-0 border-y-[5px] border-y-transparent border-r-[5px] border-r-slate-800/95" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col items-center gap-1">
        {bottomItems.map((item) => {
          const isHovered = hoveredId === item.id;
          const Icon = item.icon;
          return (
            <div key={item.id} className="relative group">
              <button
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="flex items-center justify-center w-10 h-10 rounded-xl text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-all duration-200"
                title={item.label}
              >
                <Icon className="w-[18px] h-[18px]" strokeWidth={1.8} />
              </button>
              <div
                className={`
                  absolute left-full top-1/2 -translate-y-1/2 ml-3
                  px-2.5 py-1.5 rounded-lg
                  bg-slate-800/95 backdrop-blur-sm border border-white/10
                  shadow-xl shadow-black/30
                  text-[11px] font-medium text-white whitespace-nowrap
                  pointer-events-none transition-all duration-200
                  ${isHovered ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-1"}
                `}
              >
                {item.label}
                <div className="absolute right-full top-1/2 -translate-y-1/2 w-0 h-0 border-y-[5px] border-y-transparent border-r-[5px] border-r-slate-800/95" />
              </div>
            </div>
          );
        })}
        <div className="mt-2 pt-2 border-t border-white/[0.06]">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-nexora-geopolitics/20 to-nexora-technology/20 border border-white/10 flex items-center justify-center">
            <span className="text-[9px] font-bold text-white/60 tracking-wide">AV</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
