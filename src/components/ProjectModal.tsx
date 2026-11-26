'use client';

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ExternalLink, Sparkles, X } from 'lucide-react';
import type { ProjectItem } from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-violet-500/35 bg-[#131320]/95 p-6 shadow-[0_28px_90px_rgba(0,0,0,0.85),0_0_50px_rgba(124,58,237,0.28)] sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-5 top-5 rounded-xl border border-violet-500/25 bg-white/5 p-2 text-slate-300 transition hover:bg-violet-600/30 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-10">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-purple-400/35 bg-violet-500/15 px-3 py-0.5 font-mono text-xs text-purple-300">
                  {project.categoryLabel[lang]}
                </span>
                {project.featured && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-xs text-emerald-300">
                    <Sparkles className="h-3 w-3" />
                    {t.modal.featuredBadge}
                  </span>
                )}
              </div>

              <h2
                id="modal-project-title"
                className="font-display text-2xl font-extrabold text-white sm:text-3xl"
              >
                {project.title}
              </h2>
              <p className="mt-1 text-sm text-slate-300">{project.subtitle[lang]}</p>
            </div>

            <div className="mt-6 space-y-6">
              {/* Problem Solved */}
              <div>
                <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-purple-300">
                  {t.modal.problemHeading}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {project.problem[lang]}
                </p>
              </div>

              {/* Technical Decisions */}
              <div>
                <h3 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-purple-300">
                  {t.modal.decisionsHeading}
                </h3>
                <ul className="space-y-2">
                  {project.decisions[lang].map((decision, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Animated Architecture Flow Diagram */}
              <div>
                <h3 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-purple-300">
                  {t.modal.archHeading}
                </h3>
                <div className="flex flex-wrap items-center gap-2 rounded-xl border border-violet-500/25 bg-black/60 p-4">
                  {project.diagram.map((node, index) => (
                    <React.Fragment key={node.title}>
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.08 }}
                        className="min-w-[120px] rounded-xl border border-purple-400/35 bg-[#19192b] px-3 py-2 shadow-[0_0_20px_rgba(124,58,237,0.15)]"
                      >
                        <span className="block font-mono text-xs font-semibold text-white">
                          {node.title}
                        </span>
                        <span className="block font-mono text-[10px] text-slate-400">
                          {node.sub}
                        </span>
                      </motion.div>
                      {index < project.diagram.length - 1 && (
                        <ArrowRight className="h-4 w-4 shrink-0 text-purple-400" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Metrics */}
              {project.metrics[lang].length > 0 && (
                <div>
                  <h3 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-purple-300">
                    {t.modal.metricsHeading}
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {project.metrics[lang].map((m) => (
                      <div
                        key={m.value}
                        className="rounded-xl border border-violet-500/20 bg-black/50 p-3.5"
                      >
                        <span className="block font-display text-lg font-bold text-white">
                          {m.value}
                        </span>
                        <span className="text-xs text-slate-400">{m.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-violet-500/20 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-violet-500/25 bg-[#1e1e30] px-2.5 py-1 font-mono text-xs text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(124,58,237,0.4)] transition hover:brightness-110"
              >
                <span>{t.modal.githubBtn}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
