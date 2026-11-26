'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Command, Github, Linkedin } from 'lucide-react';
import type { ProjectItem } from '@/data/portfolioData';
import { assetPath } from '@/lib/assets';
import { useLanguage } from '@/context/LanguageContext';
import { Navbar } from '@/components/Navbar';
import { ApiSimulator } from '@/components/ApiSimulator';
import { BentoAbout } from '@/components/BentoAbout';
import { ProjectsShowcase } from '@/components/ProjectsShowcase';
import { ProjectModal } from '@/components/ProjectModal';
import { InteractiveTerminal } from '@/components/InteractiveTerminal';
import { StackAndContact } from '@/components/StackAndContact';
import { CommandPalette } from '@/components/CommandPalette';

export default function PortfolioPage() {
  const { t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [terminalExpanded, setTerminalExpanded] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyEmail = () => {
    const email = 'victojose46@gmail.com';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2600);
  };

  const handleOpenTerminal = () => {
    setTerminalExpanded(true);
    const el = document.getElementById('terminal');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="top" className="relative min-h-screen">
      {/* Ambient Background Grid & Neon Glows */}
      <div className="bg-grid-pattern pointer-events-none fixed inset-0 z-0" aria-hidden="true" />
      <div
        className="pointer-events-none fixed -right-32 -top-40 z-0 h-[520px] w-[520px] rounded-full bg-violet-600/20 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed -left-40 bottom-16 z-0 h-[460px] w-[460px] rounded-full bg-purple-600/15 blur-[130px]"
        aria-hidden="true"
      />

      <Navbar
        onOpenCommandPalette={() => setCmdOpen(true)}
        onOpenTerminal={handleOpenTerminal}
      />

      <main>
        {/* Hero Section (2 Columns) */}
        <section className="relative z-10 pb-16 pt-12 sm:pt-16">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 lg:grid-cols-12">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6"
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                <span>{t.hero.status}</span>
              </div>

              <div className="mb-5 flex items-center gap-4">
                <div className="h-16 w-16 shrink-0 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-400 p-0.5 shadow-[0_0_28px_rgba(124,58,237,0.45)]">
                  <img
                    src={assetPath('/img/perfil.png')}
                    alt="José Victor"
                    width={64}
                    height={64}
                    className="h-full w-full rounded-[14px] object-cover"
                  />
                </div>
                <div>
                  <p className="font-mono text-xs font-medium text-purple-300">
                    {t.hero.roleTag}
                  </p>
                  <p className="text-xs text-slate-400">{t.hero.location}</p>
                </div>
              </div>

              <h1 className="font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl">
                {t.hero.headlinePre}{' '}
                <span className="bg-gradient-to-r from-white via-purple-300 to-purple-500 bg-clip-text text-transparent">
                  {t.hero.headlineAccent}
                </span>{' '}
                {t.hero.headlinePost}
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                {t.hero.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2 font-mono text-xs text-slate-300">
                {[
                  'Java & Spring Boot',
                  'PostgreSQL & Redis',
                  'Docker & Linux',
                  'AWS ECS Fargate',
                  'Python & FastAPI',
                  'Next.js & TypeScript',
                ].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-lg border border-violet-500/25 bg-[#181825]/85 px-3 py-1"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_26px_rgba(124,58,237,0.4)] transition hover:-translate-y-0.5 hover:brightness-110"
                >
                  <span>{t.hero.ctaProjects}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={() => setCmdOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl border border-violet-500/35 bg-[#181825]/85 px-4 py-3 font-mono text-xs font-semibold text-purple-200 transition hover:-translate-y-0.5 hover:border-purple-400 hover:bg-violet-600/20"
                >
                  <Command className="h-3.5 w-3.5 text-purple-400" />
                  <span>⌘K {t.hero.ctaCmd}</span>
                </button>

                <a
                  href="https://www.linkedin.com/in/jos%C3%A9-victor-460175269/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-black/40 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-purple-400 hover:text-white"
                >
                  <Linkedin className="h-4 w-4 text-purple-400" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href="https://github.com/JoseV-001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-black/40 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-purple-400 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </motion.div>

            {/* Right Column: Live API & Architecture Simulator */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <ApiSimulator />
            </motion.div>
          </div>
        </section>

        {/* Bento Grid: Engineering Pillars & Live GitHub Telemetry */}
        <BentoAbout />

        {/* Projects Showcase with Shared-Layout Filter Tabs */}
        <ProjectsShowcase onSelectProject={(p) => setSelectedProject(p)} />

        {/* Interactive Developer Terminal */}
        <InteractiveTerminal
          expanded={terminalExpanded}
          onToggle={() => setTerminalExpanded((prev) => !prev)}
        />

        {/* Stack & Contact */}
        <StackAndContact copied={copied} onCopyEmail={handleCopyEmail} />
      </main>

      <footer className="relative z-10 border-t border-violet-500/15 py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} José Victor • {t.footer.role}
          </p>
          <p className="font-mono">{t.footer.builtWith}</p>
        </div>
      </footer>

      {/* Architecture Deep-Dive Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Command Palette (Ctrl+K / Cmd+K) */}
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onSelectProject={(proj) => setSelectedProject(proj)}
        onOpenTerminal={handleOpenTerminal}
        onCopyEmail={handleCopyEmail}
      />

      {/* Animated Toast Notification when Email is Copied */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-2xl border border-emerald-500/40 bg-[#121820]/95 px-4 py-3 font-mono text-xs text-emerald-300 shadow-[0_14px_40px_rgba(0,0,0,0.7)] backdrop-blur-md"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span>{t.contact.toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
