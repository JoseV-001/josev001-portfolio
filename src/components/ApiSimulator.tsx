'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Sparkles } from 'lucide-react';
import { API_ENDPOINTS, type ApiEndpointConfig } from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';

function highlightJson(payload: Record<string, unknown>): React.ReactNode[] {
  const json = JSON.stringify(payload, null, 2);
  return json.split('\n').map((line, i) => {
    const formatted = line.replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d+)?)/g,
      (match) => {
        if (/^"/.test(match)) {
          if (/:$/.test(match)) {
            return `<span class="text-purple-300">${match}</span>`;
          }
          return `<span class="text-emerald-300">${match}</span>`;
        }
        if (/true|false/.test(match)) {
          return `<span class="text-amber-300">${match}</span>`;
        }
        return `<span class="text-sky-300">${match}</span>`;
      }
    );
    return (
      <div
        key={i}
        className="leading-relaxed"
        dangerouslySetInnerHTML={{ __html: formatted }}
      />
    );
  });
}

export function ApiSimulator() {
  const { lang, t } = useLanguage();
  const [selectedId, setSelectedId] = useState<ApiEndpointConfig['id']>('invest');
  const [activeNodeIndex, setActiveNodeIndex] = useState<number>(3);
  const [isExecuting, setIsExecuting] = useState(false);
  const [latencyJitter, setLatencyJitter] = useState(0);

  const current = API_ENDPOINTS.find((e) => e.id === selectedId) || API_ENDPOINTS[0];
  const displayLatency = Math.max(8, current.latencyBase + latencyJitter);

  const triggerSimulation = (targetId: ApiEndpointConfig['id']) => {
    setSelectedId(targetId);
    setIsExecuting(true);
    setActiveNodeIndex(0);

    setTimeout(() => setActiveNodeIndex(1), 130);
    setTimeout(() => setActiveNodeIndex(2), 260);
    setTimeout(() => {
      setActiveNodeIndex(3);
      setLatencyJitter(Math.floor(Math.random() * 9) - 4);
      setIsExecuting(false);
    }, 410);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-violet-500/30 bg-[#12121e]/85 shadow-[0_24px_65px_rgba(0,0,0,0.65),0_0_45px_rgba(124,58,237,0.18)] backdrop-blur-xl">
      {/* Window Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-violet-500/20 bg-black/50 px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <span className="truncate font-mono text-xs text-slate-400">
          {t.hero.simulatorTitle}
        </span>
        <button
          type="button"
          onClick={() => triggerSimulation(selectedId)}
          disabled={isExecuting}
          className="inline-flex items-center gap-1.5 rounded-lg border border-purple-400/40 bg-violet-600/25 px-2.5 py-1 font-mono text-xs font-medium text-purple-200 transition hover:bg-violet-600 hover:text-white disabled:opacity-60"
        >
          <Play className="h-3 w-3 fill-current" />
          <span>{isExecuting ? t.hero.runningRequest : t.hero.runRequest}</span>
        </button>
      </div>

      {/* Endpoint Tabs */}
      <div className="flex gap-1.5 overflow-x-auto border-b border-violet-500/15 bg-[#0d1017]/90 p-2">
        {API_ENDPOINTS.map((ep) => {
          const active = ep.id === selectedId;
          return (
            <button
              key={ep.id}
              type="button"
              onClick={() => triggerSimulation(ep.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3 py-1.5 font-mono text-xs transition ${
                active
                  ? 'border-purple-400/50 bg-violet-600/25 text-white shadow-[0_0_18px_rgba(124,58,237,0.28)]'
                  : 'border-transparent text-slate-400 hover:bg-white/5 hover:text-slate-200'
              }`}
            >
              <span
                className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                  ep.method === 'GET'
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-purple-500/25 text-purple-300'
                }`}
              >
                {ep.method}
              </span>
              <span>{ep.path}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Architecture Pipeline Nodes */}
      <div className="border-b border-violet-500/15 bg-black/35 px-4 py-3">
        <div className="mb-2 flex items-center justify-between font-mono text-[11px]">
          <span className="inline-flex items-center gap-1 text-purple-300">
            <Sparkles className="h-3 w-3" />
            {t.hero.pipelineTrace}: {current.service[lang]}
          </span>
          <span className="text-slate-400">{current.cacheBadge[lang]}</span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {current.nodes.map((node, index) => {
            const reached = index <= activeNodeIndex;
            const currentPulse = isExecuting && index === activeNodeIndex;
            return (
              <motion.div
                key={node.id}
                animate={{
                  scale: currentPulse ? 1.03 : 1,
                  borderColor: reached
                    ? 'rgba(168, 85, 247, 0.65)'
                    : 'rgba(139, 92, 246, 0.18)',
                }}
                className="relative overflow-hidden rounded-xl border bg-[#161625]/90 px-2.5 py-2"
              >
                {reached && (
                  <motion.div
                    layoutId="pipelineGlow"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-violet-600/15 to-purple-500/10"
                  />
                )}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold text-white">
                    {node.label}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      reached ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-slate-600'
                    }`}
                  />
                </div>
                <span className="relative z-10 block truncate font-mono text-[10px] text-slate-400">
                  {node.sub}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Status + Latency Strip */}
      <div className="flex items-center justify-between border-b border-violet-500/15 bg-[#11111c] px-4 py-2 font-mono text-xs">
        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
          {current.status}
        </span>
        <span className="text-purple-300">{displayLatency} ms</span>
      </div>

      {/* Syntax-Highlighted JSON Output */}
      <div
        className={`max-h-[270px] overflow-auto bg-[#07080c]/95 p-4 font-mono text-xs transition-opacity duration-200 ${
          isExecuting ? 'opacity-50' : 'opacity-100'
        }`}
      >
        {highlightJson(current.payload)}
      </div>
    </div>
  );
}
