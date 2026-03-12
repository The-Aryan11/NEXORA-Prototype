"use client";

import React, { useEffect, useState } from "react";
import { Shield, Wifi, Lock, ChevronDown } from "lucide-react";

export default function TopNav() {
  const [currentTime, setCurrentTime] = useState<string>("");
  const [currentDate, setCurrentDate] = useState<string>("");

  useEffect(() => {
    function tick() {
      const now = new Date();
      const timeStr = now.toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      const dateStr = now.toLocaleDateString("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
      setCurrentTime(timeStr);
      setCurrentDate(dateStr);
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="relative z-50 flex items-center justify-between h-14 px-5 glass-nav flex-shrink-0">
      <div className="flex items-center gap-3">
        <div className="relative flex items-center justify-center w-8 h-8">
          <div className="absolute inset-0 bg-nexora-geopolitics/20 rounded-lg blur-md" />
          <Shield className="relative w-5 h-5 text-nexora-geopolitics" />
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold tracking-wider text-white animate-glow-pulse">
              NEXORA
            </h1>
            <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[8px] font-bold tracking-[0.15em] uppercase bg-nexora-geopolitics/15 text-nexora-geopolitics border border-nexora-geopolitics/20">
              v3.1
            </span>
          </div>
          <span className="text-[10px] text-slate-500 tracking-wide -mt-0.5">
            by <span className="text-slate-400 font-medium">Aegis Vanguard</span>
          </span>
        </div>
      </div>

      <div className="hidden lg:flex items-center gap-2">
        <span className="text-[11px] uppercase tracking-[0.2em] text-slate-500 font-medium">
          Global Ontology Intelligence Engine
        </span>
      </div>

      <div className="flex items-center gap-5">
        <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-500/10 border border-red-500/20">
          <Lock className="w-3 h-3 text-red-400" />
          <span className="text-[10px] font-bold tracking-widest uppercase text-red-400">
            Top Secret
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-1.5">
          <Wifi className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-[10px] text-slate-400">Secure Uplink</span>
        </div>

        <div className="hidden sm:block w-px h-5 bg-white/10" />

        <div className="flex items-center gap-2">
          <div className="relative flex items-center justify-center">
            <span className="absolute inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400/60 animate-pulse-dot" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-emerald-400 font-semibold tracking-wide">
              Autonomous Ingestion: ACTIVE
            </span>
            <span className="text-[9px] text-slate-500">847 sources monitored</span>
          </div>
        </div>

        <div className="w-px h-5 bg-white/10" />

        <div className="flex flex-col items-end min-w-[72px]">
          <span className="text-sm font-mono font-semibold text-white tracking-wider tabular-nums">
            {currentTime || "--:--:--"}
          </span>
          <span className="text-[9px] text-slate-500 font-medium tracking-wide">
            {currentDate ? `${currentDate} IST` : "-- --- ---- IST"}
          </span>
        </div>

        <div className="hidden lg:flex items-center gap-2 pl-2 border-l border-white/10 cursor-pointer group">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-nexora-geopolitics/40 to-nexora-technology/40 border border-white/10 flex items-center justify-center text-[10px] font-bold text-white">
            AV
          </div>
          <ChevronDown className="w-3 h-3 text-slate-500 group-hover:text-slate-300 transition-colors" />
        </div>
      </div>
    </header>
  );
}
