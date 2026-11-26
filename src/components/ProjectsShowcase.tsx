'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Sparkles } from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '@/data/portfolioData';
import { SpotlightCard } from '@/components/SpotlightCard';
import { useLanguage } from '@/context/LanguageContext';

interface ProjectsShowcaseProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsShowcase({ onSelectProject }: ProjectsShowcaseProps) {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const filterTabs: { id: ProjectCategory; label: string }[] = [
    { id: 'all', label: t.projects.filterAll },
    { id: 'fullstack-ai', label: t.projects.filterFullstack },
    { id: 'backend-cloud', label: t.projects.filterBackend },
    { id: 'performance-cache', label: t.projects.filterPerformance },
  ];

  const filtered = PROJECTS.filter(
    (p) => filter === 'all' || p.categories.includes(filter)
  );
  const featured = filtered.filter((p) => p.featured);
  const secondary = filtered.filter((p) => !p.featured);

  const renderCard = (project: ProjectItem) => (
    <motion.div
      key={project.id}
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25 }}
    >
      <SpotlightCard className="h-full p-6">
        {project.featured && (
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-85" />
        )}
        <div className="flex h-full flex-col justify-between gap-4">
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="rounded-full border border-purple-400/30 bg-violet-500/15 px-3 py-0.5 font-mono text-xs text-purple-300">
                {project.categoryLabel[lang]}
              </span>
              {project.featured && (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                  <Sparkles className="h-3 w-3" />
                  {t.projects.featuredBadge}
                </span>
              )}
            </div>

            <h3 className="font-display text-xl font-bold tracking-tight text-white">
              {project.title}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              {project.summary[lang]}
            </p>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl border-l-2 border-purple-400 bg-black/55 px-3 py-2 font-mono text-xs text-slate-300">
              {project.highlight[lang]}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-violet-500/20 bg-[#1e1e30]/85 px-2.5 py-0.5 font-mono text-[11px] text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-violet-500/15 pt-3">
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-purple-400/40 bg-violet-600/20 px-3.5 py-2 text-xs font-semibold text-purple-200 transition hover:bg-violet-600 hover:text-white"
              >
                <span>{t.projects.detailsBtn}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-slate-400 transition hover:text-purple-300"
              >
                <span>{t.projects.codeBtn}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );

  return (
    <section id="projects" className="relative z-10 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="mb-2 inline-block font-mono text-xs tracking-wider text-purple-300">
              {t.projects.kicker}
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.projects.title}
            </h2>
            <p className="mt-3 text-base text-slate-400">{t.projects.subtitle}</p>
          </div>

          {/* Animated Shared-Layout Filter Tabs */}
          <div
            role="tablist"
            aria-label="Project category filters"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-violet-500/25 bg-[#131320]/90 p-1.5"
          >
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`relative rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                    active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-600 to-purple-500 shadow-[0_4px_18px_rgba(124,58,237,0.45)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          {featured.length > 0 && (
            <div className="mb-10">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
                <span className="h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_10px_#c084fc]" />
                <span>{t.projects.featuredGroup}</span>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {featured.map(renderCard)}
              </div>
            </div>
          )}

          {secondary.length > 0 && (
            <div>
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
                <span className="h-2 w-2 rounded-full bg-slate-500" />
                <span>{t.projects.secondaryGroup}</span>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {secondary.map(renderCard)}
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
