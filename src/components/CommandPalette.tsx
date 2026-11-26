'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Copy,
  FolderGit2,
  Github,
  Globe,
  Linkedin,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenTerminal: () => void;
  onCopyEmail: () => void;
}

interface CommandOption {
  id: string;
  group: string;
  label: string;
  badge?: string;
  icon: React.ReactNode;
  action: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onOpenTerminal,
  onCopyEmail,
}: CommandPaletteProps) {
  const { lang, toggleLang, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const options = useMemo<CommandOption[]>(() => {
    const projectOptions: CommandOption[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: t.cmd.groupProjects,
      label: `${p.title} — ${p.categoryLabel[lang]}`,
      badge: p.tags.slice(0, 2).join(' • '),
      icon: <FolderGit2 className="h-4 w-4 text-purple-400" />,
      action: () => {
        onClose();
        onSelectProject(p);
      },
    }));

    const actionOptions: CommandOption[] = [
      {
        id: 'act-lang',
        group: t.cmd.groupActions,
        label: t.cmd.toggleLang,
        badge: lang.toUpperCase(),
        icon: <Globe className="h-4 w-4 text-emerald-400" />,
        action: () => {
          toggleLang();
          onClose();
        },
      },
      {
        id: 'act-term',
        group: t.cmd.groupActions,
        label: t.cmd.openTerminal,
        badge: '>_',
        icon: <Terminal className="h-4 w-4 text-purple-400" />,
        action: () => {
          onClose();
          onOpenTerminal();
        },
      },
      {
        id: 'act-email',
        group: t.cmd.groupActions,
        label: t.cmd.copyEmail,
        badge: 'Clipboard',
        icon: <Copy className="h-4 w-4 text-sky-400" />,
        action: () => {
          onCopyEmail();
          onClose();
        },
      },
    ];

    const linkOptions: CommandOption[] = [
      {
        id: 'lnk-github',
        group: t.cmd.groupLinks,
        label: t.cmd.openGithub,
        badge: 'github.com',
        icon: <Github className="h-4 w-4 text-slate-300" />,
        action: () => {
          window.open('https://github.com/JoseV-001', '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'lnk-linkedin',
        group: t.cmd.groupLinks,
        label: t.cmd.openLinkedin,
        badge: 'linkedin.com',
        icon: <Linkedin className="h-4 w-4 text-sky-400" />,
        action: () => {
          window.open(
            'https://www.linkedin.com/in/jos%C3%A9-victor-460175269/',
            '_blank',
            'noopener,noreferrer'
          );
          onClose();
        },
      },
    ];

    return [...projectOptions, ...actionOptions, ...linkOptions];
  }, [lang, onClose, onCopyEmail, onOpenTerminal, onSelectProject, t.cmd, toggleLang]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (o) =>
        o.label.toLowerCase().includes(q) ||
        (o.badge && o.badge.toLowerCase().includes(q)) ||
        o.group.toLowerCase().includes(q)
    );
  }, [options, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, filtered, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-violet-500/35 bg-[#12121e]/95 shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_40px_rgba(124,58,237,0.28)]"
          >
            <div className="flex items-center gap-3 border-b border-violet-500/20 px-4 py-3.5">
              <Search className="h-4 w-4 text-purple-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.cmd.placeholder}
                className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-violet-500/20 p-1 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center font-mono text-xs text-slate-400">{t.cmd.noResults}</p>
              ) : (
                filtered.map((item, idx) => {
                  const showHeader = idx === 0 || filtered[idx - 1].group !== item.group;
                  const active = idx === activeIndex;
                  return (
                    <React.Fragment key={item.id}>
                      {showHeader && (
                        <div className="px-3 pb-1 pt-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-purple-300/80">
                          {item.group}
                        </div>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.action}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                          active
                            ? 'bg-violet-600/25 text-white shadow-[inset_0_0_0_1px_rgba(168,85,247,0.45)]'
                            : 'text-slate-300 hover:bg-white/5'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 truncate">
                          {item.icon}
                          <span className="truncate font-medium">{item.label}</span>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          {item.badge && (
                            <span className="rounded-md border border-violet-500/25 bg-black/40 px-2 py-0.5 font-mono text-[11px] text-purple-300">
                              {item.badge}
                            </span>
                          )}
                          <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" />
                        </div>
                      </button>
                    </React.Fragment>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-violet-500/15 bg-black/40 px-4 py-2 font-mono text-[11px] text-slate-400">
              <span>↑↓ navigate • ↵ select</span>
              <span>ESC close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
