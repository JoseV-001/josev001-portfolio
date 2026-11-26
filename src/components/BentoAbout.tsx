'use client';

import React, { useEffect, useState } from 'react';
import { Activity, Bot, Cpu, Database, Layers, Server } from 'lucide-react';
import { SpotlightCard } from '@/components/SpotlightCard';
import { useLanguage } from '@/context/LanguageContext';

interface GithubStats {
  public_repos: number;
  followers: number;
}

export function BentoAbout() {
  const { t } = useLanguage();
  const [ghStats, setGhStats] = useState<GithubStats>({
    public_repos: 18,
    followers: 12,
  });

  useEffect(() => {
    let active = true;
    fetch('https://api.github.com/users/JoseV-001')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data.public_repos === 'number') {
          setGhStats({
            public_repos: data.public_repos,
            followers: typeof data.followers === 'number' ? data.followers : 12,
          });
        }
      })
      .catch(() => {
        // Resilient static fallback on rate-limit or offline
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="about" className="relative z-10 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-10 max-w-3xl">
          <span className="mb-2 inline-block font-mono text-xs tracking-wider text-purple-300">
            {t.about.kicker}
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.about.title}
          </h2>
          <p className="mt-3 text-base text-slate-400">{t.about.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Pillar 1: Backend Core (Span 7) */}
          <SpotlightCard className="md:col-span-7 p-6">
            <div className="flex h-full flex-col justify-between gap-4">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-purple-400/35 bg-violet-600/20 text-purple-300">
                    <Server className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-0.5 font-mono text-xs text-purple-300">
                    Core Stack
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  {t.about.bento1Title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {t.about.bento1Text}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-2 font-mono text-xs text-slate-300">
                {['Java', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'OAuth2 / JWT', 'BigDecimal'].map(
                  (pill) => (
                    <span
                      key={pill}
                      className="rounded-lg border border-slate-700/70 bg-black/50 px-2.5 py-1"
                    >
                      {pill}
                    </span>
                  )
                )}
              </div>
            </div>
          </SpotlightCard>

          {/* Pillar 2: Microservices & AI (Span 5) */}
          <SpotlightCard className="md:col-span-5 p-6">
            <div className="flex h-full flex-col justify-between gap-4">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-purple-400/35 bg-violet-600/20 text-purple-300">
                    <Bot className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-0.5 font-mono text-xs text-purple-300">
                    AI &amp; FastAPI
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  {t.about.bento2Title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {t.about.bento2Text}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-2 font-mono text-xs text-slate-300">
                {['Python', 'FastAPI', 'Multi-Agent', 'Brapi', 'Guardrails'].map((pill) => (
                  <span
                    key={pill}
                    className="rounded-lg border border-slate-700/70 bg-black/50 px-2.5 py-1"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* Pillar 3: Frontend Integration (Span 5) */}
          <SpotlightCard className="md:col-span-5 p-6">
            <div className="flex h-full flex-col justify-between gap-4">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-purple-400/35 bg-violet-600/20 text-purple-300">
                    <Layers className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-0.5 font-mono text-xs text-purple-300">
                    End-to-End UI
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  {t.about.bento3Title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {t.about.bento3Text}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-2 font-mono text-xs text-slate-300">
                {['Next.js', 'TypeScript', 'React', 'Tailwind CSS'].map((pill) => (
                  <span
                    key={pill}
                    className="rounded-lg border border-slate-700/70 bg-black/50 px-2.5 py-1"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* Pillar 4: Containers, Databases & Cloud (Span 7) */}
          <SpotlightCard className="md:col-span-7 p-6">
            <div className="flex h-full flex-col justify-between gap-4">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-purple-400/35 bg-violet-600/20 text-purple-300">
                    <Database className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-0.5 font-mono text-xs text-purple-300">
                    Data &amp; Cloud
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  {t.about.bento4Title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {t.about.bento4Text}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-2 font-mono text-xs text-slate-300">
                {[
                  'PostgreSQL',
                  'Redis Cache',
                  'Flyway',
                  'Docker & Linux',
                  'AWS ECS Fargate',
                  'CloudFormation',
                  'Grafana k6',
                ].map((pill) => (
                  <span
                    key={pill}
                    className="rounded-lg border border-slate-700/70 bg-black/50 px-2.5 py-1"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* Live GitHub Telemetry Strip (Span 12) */}
          <SpotlightCard className="md:col-span-12 px-6 py-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                  <Activity className="h-5 w-5" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-sm font-bold text-white">
                      {t.about.telemetryTitle}
                    </h3>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {t.about.liveBadge}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-slate-400">{t.about.telemetrySub}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 font-mono text-xs">
                <div>
                  <span className="block text-slate-400">{t.about.reposLabel}</span>
                  <strong className="text-base font-bold text-white">{ghStats.public_repos}</strong>
                </div>
                <div>
                  <span className="block text-slate-400">{t.about.focusLabel}</span>
                  <strong className="text-purple-300">Java • Spring Boot • FastAPI</strong>
                </div>
                <div className="flex items-center gap-1.5">
                  <Cpu className="h-4 w-4 text-purple-400" />
                  <div>
                    <span className="block text-slate-400">{t.about.infraLabel}</span>
                    <strong className="text-slate-200">Docker • Linux • AWS ECS</strong>
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
