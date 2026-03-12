"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Crosshair,
  ChevronRight,
  AlertTriangle,
  BrainCircuit,
  Sparkles,
  Send,
  RotateCcw,
  X,
  TrendingUp,
  Clock,
  ShieldAlert,
  Database,
  Activity,
} from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, YAxis } from "recharts";
import {
  DOMAIN_COLORS,
  alertMessages,
  generateThreatSparkline,
  type GraphNodeWithCoords,
  type Domain,
} from "@/lib/mockData";

interface IntelligencePanelProps {
  selectedNode: GraphNodeWithCoords | null;
  queryResult: string | null;
  isQuerying: boolean;
  onRunQuery: () => void;
  onClearSelection: () => void;
}

function EntityDetail({
  node,
  onClear,
}: {
  node: GraphNodeWithCoords | null;
  onClear: () => void;
}) {
  if (!node) {
    return (
      <div className="flex flex-col items-center justify-center h-full py-8 px-4 text-center gap-3">
        <div className="relative">
          <div className="absolute inset-0 bg-nexora-geopolitics/10 rounded-full blur-xl" />
          <Crosshair className="relative w-10 h-10 text-slate-600" strokeWidth={1.2} />
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-sm text-slate-400 font-medium">No Entity Selected</span>
          <span className="text-[11px] text-slate-600 leading-relaxed max-w-[200px]">
            Click any node in the 3D knowledge graph to view its intelligence brief
          </span>
        </div>
      </div>
    );
  }

  const color = DOMAIN_COLORS[node.domain as Domain] || "#ffffff";
  const sparklineData = generateThreatSparkline(node.id).map((v, i) => ({ idx: i, val: v }));
  const latestThreat = sparklineData[sparklineData.length - 1].val;

  return (
    <div className="flex flex-col gap-3 animate-fade-in-up">
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1.5 flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base font-bold text-white truncate">{node.name}</h3>
            <button
              onClick={onClear}
              className="flex-shrink-0 p-0.5 rounded-md hover:bg-white/10 text-slate-500 hover:text-slate-300 transition-colors"
              title="Clear selection"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider"
              style={{ backgroundColor: color + "18", color: color, border: `1px solid ${color}30` }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
              {node.domain}
            </span>
            <span className="flex items-center gap-1 text-[10px] text-slate-500">
              <Database className="w-3 h-3" />
              Weight: {node.val}/10
            </span>
          </div>
        </div>
      </div>
      <p className="text-[12px] leading-relaxed text-slate-400">{node.description}</p>
      <div className="glass-panel p-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <Activity className="w-3 h-3 text-slate-500" />
            <span className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">
              Threat Index (12mo)
            </span>
          </div>
          <span
            className="text-[11px] font-bold"
            style={{ color: latestThreat > 70 ? "#ef4444" : latestThreat > 45 ? "#f59e0b" : "#22c55e" }}
          >
            {latestThreat}%
          </span>
        </div>
        <div className="h-12">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sparklineData}>
              <defs>
                <linearGradient id={`grad-${node.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <YAxis domain={[0, 100]} hide />
              <Area
                type="monotone"
                dataKey="val"
                stroke={color}
                strokeWidth={1.5}
                fill={`url(#grad-${node.id})`}
                dot={false}
                animationDuration={800}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Sources", value: Math.floor(30 + node.val * 12), icon: Database },
          { label: "Connections", value: Math.floor(3 + node.val * 2), icon: Activity },
          { label: "Freshness", value: `${Math.floor(1 + Math.random() * 4)}h`, icon: Clock },
        ].map((stat) => (
          <div key={stat.label} className="glass-panel px-2 py-2 flex flex-col items-center gap-0.5">
            <stat.icon className="w-3 h-3 text-slate-500 mb-0.5" />
            <span className="text-xs font-bold text-white">{stat.value}</span>
            <span className="text-[9px] text-slate-500 uppercase tracking-wider">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AlertMarquee() {
  const combinedAlerts = [...alertMessages, ...alertMessages].join("     ●     ");
  return (
    <div className="glass-panel border-red-500/20 overflow-hidden relative">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-white/[0.06]">
        <div className="relative flex items-center justify-center">
          <span className="absolute inline-flex h-2 w-2 rounded-full bg-red-500/50 animate-ping" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red-500" />
        </div>
        <span className="text-[10px] uppercase tracking-[0.2em] text-red-400 font-bold">
          Critical Intelligence Alerts
        </span>
        <span className="ml-auto text-[9px] text-slate-600 font-mono">LIVE</span>
      </div>
      <div className="relative h-9 overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-8 z-10 bg-gradient-to-r from-[#0d1520] to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-8 z-10 bg-gradient-to-l from-[#0d1520] to-transparent pointer-events-none" />
        <div className="absolute whitespace-nowrap flex items-center h-full animate-marquee">
          <span className="text-[11px] text-red-300/80 font-medium">{combinedAlerts}</span>
        </div>
      </div>
    </div>
  );
}

function QueryPanel({
  queryResult,
  isQuerying,
  onRunQuery,
}: {
  queryResult: string | null;
  isQuerying: boolean;
  onRunQuery: () => void;
}) {
  const [displayedText, setDisplayedText] = useState<string>("");
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!queryResult) {
      setDisplayedText("");
      setIsTyping(false);
      return;
    }
    setIsTyping(true);
    setDisplayedText("");
    let index = 0;
    intervalRef.current = setInterval(() => {
      index++;
      setDisplayedText(queryResult.slice(0, index));
      if (index >= queryResult.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setIsTyping(false);
      }
    }, 8);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [queryResult]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [displayedText]);

  function formatText(text: string): React.ReactNode[] {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <span key={i} className="font-bold text-white">
            {part.slice(2, -2)}
          </span>
        );
      }
      if (part.includes("[CRITICAL]")) {
        return (
          <span key={i}>
            {part.replace("[CRITICAL]", "")}
            <span className="text-red-400 font-bold">[CRITICAL]</span>
          </span>
        );
      }
      if (part.includes("[HIGH]")) {
        return (
          <span key={i}>
            {part.replace("[HIGH]", "")}
            <span className="text-amber-400 font-bold">[HIGH]</span>
          </span>
        );
      }
      if (part.includes("[MODERATE]")) {
        return (
          <span key={i}>
            {part.replace("[MODERATE]", "")}
            <span className="text-emerald-400 font-bold">[MODERATE]</span>
          </span>
        );
      }
      return <span key={i}>{part}</span>;
    });
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 px-3 py-2.5 border-b border-white/[0.06] flex-shrink-0">
        <BrainCircuit className="w-4 h-4 text-nexora-technology" />
        <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">
          Intelligence Query Engine
        </span>
        <span className="ml-auto flex items-center gap-1 px-1.5 py-0.5 rounded bg-nexora-technology/10 border border-nexora-technology/20">
          <Sparkles className="w-2.5 h-2.5 text-nexora-technology" />
          <span className="text-[8px] font-bold text-nexora-technology tracking-wider">GPT-5 STRATEGIC</span>
        </span>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-3 py-3 space-y-3 min-h-0">
        {!queryResult && !isQuerying ? (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
            <div className="relative">
              <div className="absolute inset-0 bg-nexora-technology/10 rounded-full blur-xl" />
              <BrainCircuit className="relative w-8 h-8 text-slate-600" strokeWidth={1.2} />
            </div>
            <span className="text-[11px] text-slate-500 leading-relaxed max-w-[220px]">
              Run a strategic intelligence query to receive an AI-synthesized threat assessment with recommended actions.
            </span>
          </div>
        ) : null}

        {isQuerying && (
          <div className="animate-fade-in">
            <div className="flex justify-end mb-3">
              <div className="glass-strong px-3 py-2 max-w-[85%] rounded-xl rounded-br-sm">
                <p className="text-[11px] text-white">
                  Analyze the cascading impact of US semiconductor sanctions on India&apos;s defense procurement pipeline and recommend strategic countermeasures.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <div className="flex-shrink-0 w-6 h-6 rounded-lg bg-nexora-technology/20 flex items-center justify-center mt-0.5">
                <BrainCircuit className="w-3.5 h-3.5 text-nexora-technology animate-pulse" />
              </div>
              <div className="glass-panel px-3 py-2.5 rounded-xl rounded-bl-sm">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-nexora-technology animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-nexora-technology animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-nexora-technology animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                  <span className="text-[10px] text-slate-500">Synthesizing from 847 intelligence sources...</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {(displayedText || (queryResult && !isQuerying)) && (
          <div className="animate-fade-in">
            <div className="flex justify-end mb-3">
              <div className="glass-strong px-3 py-2 max-w-[85%] rounded-xl rounded-br-sm">
                <p className="text-[11px] text-white">
                  Analyze the cascading impact of US semiconductor sanctions on India&apos;s defense procurement pipeline and recommend strategic countermeasures.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <div className="flex-shrink-0 w-6 h-6 rounded-lg bg-nexora-technology/20 flex items-center justify-center mt-0.5">
                <BrainCircuit className="w-3.5 h-3.5 text-nexora-technology" />
              </div>
              <div className="glass-panel px-3 py-2.5 rounded-xl rounded-bl-sm flex-1 min-w-0">
                <pre className="text-[11px] leading-[1.7] text-slate-300 whitespace-pre-wrap font-[inherit] break-words">
                  {formatText(displayedText)}
                  {isTyping && (
                    <span className="inline-block w-1.5 h-3.5 bg-nexora-technology/80 ml-0.5 animate-typing-cursor align-middle" />
                  )}
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex-shrink-0 px-3 py-3 border-t border-white/[0.06] space-y-2">
        <button
          onClick={onRunQuery}
          disabled={isQuerying}
          className={`
            w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl
            text-[11px] font-semibold uppercase tracking-wider
            transition-all duration-300 ease-out
            ${
              isQuerying
                ? "bg-white/5 text-slate-500 cursor-not-allowed border border-white/5"
                : "bg-gradient-to-r from-nexora-technology/20 to-nexora-geopolitics/20 hover:from-nexora-technology/30 hover:to-nexora-geopolitics/30 text-white border border-nexora-technology/30 hover:border-nexora-technology/50 hover:shadow-lg hover:shadow-nexora-technology/10"
            }
          `}
        >
          {isQuerying ? (
            <>
              <RotateCcw className="w-3.5 h-3.5 animate-spin" />
              Processing Query...
            </>
          ) : queryResult ? (
            <>
              <RotateCcw className="w-3.5 h-3.5" />
              Re-run Analysis
            </>
          ) : (
            <>
              <Send className="w-3.5 h-3.5" />
              Run Demo Query: Impact of US Sanctions
            </>
          )}
        </button>
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06] opacity-60 cursor-not-allowed">
          <ShieldAlert className="w-3.5 h-3.5 text-slate-600" />
          <span className="text-[11px] text-slate-600">Type a strategic intelligence query...</span>
          <TrendingUp className="w-3.5 h-3.5 text-slate-600 ml-auto" />
        </div>
      </div>
    </div>
  );
}

export default function IntelligencePanel({
  selectedNode,
  queryResult,
  isQuerying,
  onRunQuery,
  onClearSelection,
}: IntelligencePanelProps) {
  return (
    <div className="flex flex-col h-full bg-[#0a1628]/40 backdrop-blur-sm">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] flex-shrink-0">
        <AlertTriangle className="w-4 h-4 text-nexora-climate" />
        <span className="text-[11px] uppercase tracking-[0.2em] text-slate-400 font-bold">
          Intelligence Briefing
        </span>
        <ChevronRight className="w-3 h-3 text-slate-600 ml-auto" />
      </div>
      <div className="px-4 py-3 border-b border-white/[0.06] flex-shrink-0 max-h-[45%] overflow-y-auto">
        <EntityDetail node={selectedNode} onClear={onClearSelection} />
      </div>
      <div className="px-4 py-3 border-b border-white/[0.06] flex-shrink-0">
        <AlertMarquee />
      </div>
      <div className="flex-1 min-h-0 overflow-hidden">
        <QueryPanel queryResult={queryResult} isQuerying={isQuerying} onRunQuery={onRunQuery} />
      </div>
    </div>
  );
}
