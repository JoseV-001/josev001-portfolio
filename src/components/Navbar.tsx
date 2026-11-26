'use client';

import React, { useState } from 'react';
import { Code2, Command, Github, Menu, Terminal, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface NavbarProps {
  onOpenCommandPalette: () => void;
  onOpenTerminal: () => void;
}

export function Navbar({ onOpenCommandPalette, onOpenTerminal }: NavbarProps) {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-4 z-40 px-4">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border border-violet-500/25 bg-[#141422]/80 px-4 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl"
      >
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-purple-500 text-white shadow-[0_0_20px_rgba(124,58,237,0.45)]">
            <Code2 className="h-5 w-5" />
          </span>
          <span className="font-display text-base font-bold tracking-tight text-white">
            José Victor<span className="text-purple-400">.</span>
          </span>
          <span className="hidden rounded-full border border-purple-400/30 bg-violet-500/15 px-2.5 py-0.5 font-mono text-[11px] text-purple-300 sm:inline-block">
            backend
          </span>
        </a>

        <ul className="hidden items-center gap-6 md:flex">
          <li>
            <a href="#about" className="text-sm font-medium text-slate-300 transition hover:text-white">
              {t.nav.about}
            </a>
          </li>
          <li>
            <a href="#projects" className="text-sm font-medium text-slate-300 transition hover:text-white">
              {t.nav.projects}
            </a>
          </li>
          <li>
            <a href="#stack" className="text-sm font-medium text-slate-300 transition hover:text-white">
              {t.nav.stack}
            </a>
          </li>
          <li>
            <a href="#contact" className="text-sm font-medium text-slate-300 transition hover:text-white">
              {t.nav.contact}
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenTerminal}
            title={t.nav.terminalHint}
            className="inline-flex items-center gap-1.5 rounded-xl border border-violet-500/25 bg-black/40 px-2.5 py-1.5 font-mono text-xs text-purple-300 transition hover:border-purple-400/60 hover:bg-violet-500/20 hover:text-white"
          >
            <Terminal className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">&gt;_</span>
          </button>

          <button
            type="button"
            onClick={onOpenCommandPalette}
            title={t.nav.cmdHint}
            className="inline-flex items-center gap-1.5 rounded-xl border border-violet-500/25 bg-black/40 px-2.5 py-1.5 font-mono text-xs text-slate-300 transition hover:border-purple-400/60 hover:bg-violet-500/20 hover:text-white"
          >
            <Command className="h-3.5 w-3.5 text-purple-400" />
            <span>⌘K</span>
          </button>

          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex rounded-full border border-violet-500/25 bg-black/60 p-0.5"
          >
            <button
              type="button"
              onClick={() => setLang('pt')}
              className={`rounded-full px-2.5 py-1 font-mono text-xs font-semibold transition ${
                lang === 'pt'
                  ? 'bg-gradient-to-r from-violet-600 to-purple-500 text-white shadow-[0_2px_10px_rgba(124,58,237,0.45)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              PT
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-full px-2.5 py-1 font-mono text-xs font-semibold transition ${
                lang === 'en'
                  ? 'bg-gradient-to-r from-violet-600 to-purple-500 text-white shadow-[0_2px_10px_rgba(124,58,237,0.45)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="https://github.com/JoseV-001"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-xl border border-violet-500/35 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-purple-400 hover:bg-violet-600/25 lg:inline-flex"
          >
            <Github className="h-3.5 w-3.5" />
            <span>JoseV-001</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/25 text-slate-200 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-2xl border border-violet-500/25 bg-[#141422]/95 p-3 backdrop-blur-xl md:hidden">
          <a
            href="#about"
            onClick={() => setMobileOpen(false)}
            className="rounded-xl px-3 py-2 text-sm font-medium text-slate-200 hover:bg-violet-500/15"
          >
            {t.nav.about}
          </a>
          <a
            href="#projects"
            onClick={() => setMobileOpen(false)}
            className="rounded-xl px-3 py-2 text-sm font-medium text-slate-200 hover:bg-violet-500/15"
          >
            {t.nav.projects}
          </a>
          <a
            href="#stack"
            onClick={() => setMobileOpen(false)}
            className="rounded-xl px-3 py-2 text-sm font-medium text-slate-200 hover:bg-violet-500/15"
          >
            {t.nav.stack}
          </a>
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="rounded-xl px-3 py-2 text-sm font-medium text-slate-200 hover:bg-violet-500/15"
          >
            {t.nav.contact}
          </a>
          <a
            href="https://github.com/JoseV-001"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl px-3 py-2 font-mono text-xs text-purple-300 hover:bg-violet-500/15"
          >
            GitHub • JoseV-001 ↗
          </a>
        </div>
      )}
    </header>
  );
}
