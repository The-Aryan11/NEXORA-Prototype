"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Shield, Lock, Fingerprint, Cpu, Satellite, Radio } from "lucide-react";

interface SplashScreenProps {
  onComplete: () => void;
}

const BOOT_LINES: { text: string; delay: number; type: "system" | "success" | "warning" | "info" }[] = [
  { text: "[NEXORA v3.1.7] Initializing secure runtime environment...", delay: 0, type: "system" },
  { text: "[AUTH] Biometric verification — CLEARED (Level Omega)", delay: 200, type: "success" },
  { text: "[CRYPTO] AES-256 tunnel established — endpoint: PMO-SECNET", delay: 400, type: "success" },
  { text: "[INGEST] Connecting to 847 autonomous intelligence sources...", delay: 600, type: "info" },
  { text: "[GRAPH] Loading ontological knowledge graph (40 entities, 60 relations)...", delay: 900, type: "info" },
  { text: "[SCAN] Geopolitics domain — 12 entities loaded", delay: 1100, type: "system" },
  { text: "[SCAN] Economics domain — 8 entities loaded", delay: 1250, type: "system" },
  { text: "[SCAN] Defense domain — 8 entities loaded", delay: 1400, type: "system" },
  { text: "[SCAN] Technology domain — 7 entities loaded", delay: 1500, type: "system" },
  { text: "[SCAN] Climate domain — 3 entities loaded", delay: 1600, type: "system" },
  { text: "[SCAN] Society domain — 2 entities loaded", delay: 1650, type: "system" },
  { text: "[AI] GPT-5 Strategic Model — online (inference latency: 12ms)", delay: 1800, type: "success" },
  { text: "[THREAT] Real-time anomaly detection — ARMED", delay: 2000, type: "warning" },
  { text: "[STATUS] All systems nominal. Launching NEXORA dashboard...", delay: 2300, type: "success" },
];

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const [phase, setPhase] = useState<"boot" | "complete" | "fadeout">("boot");

  useEffect(() => {
    const timeouts: NodeJS.Timeout[] = [];
    BOOT_LINES.forEach((line, index) => {
      const t = setTimeout(() => {
        setVisibleLines(index + 1);
        setProgress(Math.round(((index + 1) / BOOT_LINES.length) * 100));
      }, line.delay);
      timeouts.push(t);
    });
    const completeTimeout = setTimeout(() => { setPhase("complete"); }, 2600);
    timeouts.push(completeTimeout);
    const fadeTimeout = setTimeout(() => { setPhase("fadeout"); }, 3000);
    timeouts.push(fadeTimeout);
    const doneTimeout = setTimeout(() => { onComplete(); }, 3500);
    timeouts.push(doneTimeout);
    return () => timeouts.forEach(clearTimeout);
  }, [onComplete]);

  const getLineColor = useCallback((type: string) => {
    switch (type) {
      case "success": return "text-emerald-400";
      case "warning": return "text-amber-400";
      case "info": return "text-nexora-geopolitics";
      default: return "text-slate-400";
    }
  }, []);

  return (
    <div
      className={`
        fixed inset-0 z-[100] bg-nexora-bg flex items-center justify-center
        transition-opacity duration-500
        ${phase === "fadeout" ? "opacity-0" : "opacity-100"}
      `}
    >
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,210,255,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,210,255,0.3) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-nexora-geopolitics/[0.03] blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-nexora-technology/[0.04] blur-[80px]" />
      </div>

      <div className="relative z-10 w-full max-w-2xl px-8">
        <div className="flex flex-col items-center mb-8">
          <div className="relative mb-4">
            <div className="absolute inset-[-20px] border border-nexora-geopolitics/10 rounded-full animate-spin" style={{ animationDuration: "8s" }} />
            <div className="absolute inset-[-35px] border border-nexora-technology/5 rounded-full animate-spin" style={{ animationDuration: "12s", animationDirection: "reverse" }} />
            <div className="absolute inset-[-50px] border border-white/[0.03] rounded-full animate-spin" style={{ animationDuration: "20s" }} />
            <div className="relative w-20 h-20 flex items-center justify-center">
              <div className="absolute inset-0 bg-nexora-geopolitics/20 rounded-2xl blur-xl animate-pulse" />
              <div className="relative glass-strong w-16 h-16 rounded-2xl flex items-center justify-center">
                <Shield className="w-8 h-8 text-nexora-geopolitics" />
              </div>
            </div>
          </div>
          <h1 className="text-3xl font-bold tracking-[0.3em] text-white animate-glow-pulse mb-1">NEXORA</h1>
          <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500 font-medium">
            Global Ontology Intelligence Engine
          </p>
          <p className="text-[9px] tracking-[0.2em] text-slate-600 mt-1">by Aegis Vanguard</p>
        </div>

        <div className="flex items-center justify-center gap-4 mb-6">
          {[
            { icon: Lock, label: "AES-256 Encrypted" },
            { icon: Fingerprint, label: "Biometric Auth" },
            { icon: Satellite, label: "Satellite Uplink" },
            { icon: Cpu, label: "AI Core Online" },
          ].map((badge) => (
            <div key={badge.label} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.06]">
              <badge.icon className="w-3 h-3 text-nexora-geopolitics/60" />
              <span className="text-[9px] text-slate-500 font-medium tracking-wider">{badge.label}</span>
            </div>
          ))}
        </div>

        <div className="glass-panel p-4 mb-4 font-mono text-[11px] max-h-[240px] overflow-hidden">
          <div className="space-y-1">
            {BOOT_LINES.slice(0, visibleLines).map((line, index) => (
              <div key={index} className={`animate-fade-in ${getLineColor(line.type)}`} style={{ animationDelay: `${index * 30}ms` }}>
                <span className="text-slate-600 mr-2">{String(index + 1).padStart(2, "0")}</span>
                {line.text}
              </div>
            ))}
            {phase === "boot" && (
              <div className="flex items-center gap-1 mt-1">
                <span className="text-slate-600">{String(visibleLines + 1).padStart(2, "0")}</span>
                <span className="w-2 h-4 bg-nexora-geopolitics/80 animate-typing-cursor" />
              </div>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">System Initialization</span>
            <span className="text-[11px] font-mono font-bold text-nexora-geopolitics">{progress}%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/[0.05] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300 ease-out relative"
              style={{ width: `${progress}%`, background: `linear-gradient(90deg, #00d2ff, #a855f7)` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-marquee" />
            </div>
          </div>
          <div className="flex items-center justify-center gap-3 pt-2">
            {[
              { label: "GEO", color: "#00d2ff", active: progress > 30 },
              { label: "ECO", color: "#22c55e", active: progress > 40 },
              { label: "DEF", color: "#3b82f6", active: progress > 50 },
              { label: "TECH", color: "#a855f7", active: progress > 60 },
              { label: "CLIM", color: "#f59e0b", active: progress > 70 },
              { label: "SOC", color: "#ec4899", active: progress > 75 },
            ].map((domain) => (
              <div key={domain.label} className="flex items-center gap-1">
                <div
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${domain.active ? "scale-100" : "scale-50 opacity-30"}`}
                  style={{ backgroundColor: domain.active ? domain.color : "#334155", boxShadow: domain.active ? `0 0 8px ${domain.color}50` : "none" }}
                />
                <span className={`text-[8px] font-bold tracking-widest transition-colors duration-500 ${domain.active ? "text-slate-300" : "text-slate-700"}`}>
                  {domain.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center mt-6">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-red-500/20 bg-red-500/5">
            <Radio className="w-3 h-3 text-red-400 animate-pulse" />
            <span className="text-[9px] font-bold tracking-[0.25em] uppercase text-red-400">
              Top Secret // SCI // REL TO IND-FVEY
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
