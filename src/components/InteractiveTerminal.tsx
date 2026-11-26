'use client';

import React, { useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Terminal as TerminalIcon } from 'lucide-react';
import { PROJECTS, STACK_CATEGORIES } from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';

interface HistoryEntry {
  id: number;
  command: string;
  output: React.ReactNode;
}

const AVAILABLE_COMMANDS = [
  'help',
  'whoami',
  'ls projects',
  'cat invest-portfolio',
  'cat tradingagents-homelab',
  'cat study-sync',
  'cat filepack-api-ecs',
  'cat fipe-search',
  'cat dscommerce',
  'cat workshop',
  'stack',
  'contact',
  'clear',
];

interface InteractiveTerminalProps {
  expanded: boolean;
  onToggle: () => void;
}

export function InteractiveTerminal({ expanded, onToggle }: InteractiveTerminalProps) {
  const { lang, t } = useLanguage();
  const [input, setInput] = useState('');
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyCursor, setHistoryCursor] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  const executeCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    setCmdHistory((prev) => [...prev, trimmed]);
    setHistoryCursor(-1);

    if (lower === 'clear') {
      setEntries([]);
      setInput('');
      return;
    }

    let output: React.ReactNode;

    if (lower === 'help') {
      output = (
        <div className="space-y-1 text-slate-300">
          <p className="text-purple-300">
            {lang === 'pt' ? 'Comandos disponíveis:' : 'Available commands:'}
          </p>
          <p>
            <span className="text-emerald-300">whoami</span> —{' '}
            {lang === 'pt' ? 'Resumo profissional e foco técnico' : 'Developer profile & focus'}
          </p>
          <p>
            <span className="text-emerald-300">ls projects</span> —{' '}
            {lang === 'pt' ? 'Lista todos os 7 projetos do portfólio' : 'List all 7 portfolio projects'}
          </p>
          <p>
            <span className="text-emerald-300">cat &lt;project-id&gt;</span> —{' '}
            {lang === 'pt'
              ? 'Exibe arquitetura e link (ex: cat invest-portfolio)'
              : 'Inspect project architecture (e.g. cat invest-portfolio)'}
          </p>
          <p>
            <span className="text-emerald-300">stack</span> —{' '}
            {lang === 'pt' ? 'Lista a stack tecnológica por domínio' : 'List tech stack by domain'}
          </p>
          <p>
            <span className="text-emerald-300">contact</span> —{' '}
            {lang === 'pt' ? 'Exibe e-mail, GitHub e LinkedIn' : 'Show email, GitHub & LinkedIn'}
          </p>
          <p>
            <span className="text-emerald-300">clear</span> —{' '}
            {lang === 'pt' ? 'Limpa o terminal' : 'Clear terminal output'}
          </p>
        </div>
      );
    } else if (lower === 'whoami') {
      output = (
        <div className="text-slate-300">
          <p className="font-semibold text-white">José Victor (@JoseV-001)</p>
          <p>{t.hero.description}</p>
        </div>
      );
    } else if (lower === 'ls' || lower === 'ls projects') {
      output = (
        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
          {PROJECTS.map((p) => (
            <div key={p.id} className="text-slate-300">
              <span className="text-purple-300">{p.id}</span> — {p.categoryLabel[lang]} (
              <span className="text-emerald-300">{p.tags.slice(0, 3).join(', ')}</span>)
            </div>
          ))}
        </div>
      );
    } else if (lower.startsWith('cat ')) {
      const target = lower.replace(/^cat\s+/, '').trim();
      const proj = PROJECTS.find(
        (p) => p.id.toLowerCase() === target || p.title.toLowerCase() === target
      );
      if (proj) {
        output = (
          <div className="space-y-1.5 border-l-2 border-purple-400 pl-3 text-slate-300">
            <p className="font-bold text-white">
              {proj.title} ({proj.categoryLabel[lang]})
            </p>
            <p>{proj.summary[lang]}</p>
            <p className="text-purple-300">
              Flow: {proj.diagram.map((d) => d.title).join(' -> ')}
            </p>
            <p className="text-emerald-300">Repo: {proj.repoUrl}</p>
          </div>
        );
      } else {
        output = (
          <p className="text-rose-400">
            cat: {target}: {lang === 'pt' ? 'Projeto não encontrado. Use "ls projects".' : 'Project not found. Run "ls projects".'}
          </p>
        );
      }
    } else if (lower === 'stack') {
      output = (
        <div className="space-y-1 text-slate-300">
          {STACK_CATEGORIES.map((c) => (
            <p key={c.id}>
              <span className="text-purple-300">{c.title[lang]}:</span> {c.items.join(' • ')}
            </p>
          ))}
        </div>
      );
    } else if (lower === 'contact') {
      output = (
        <div className="space-y-1 text-slate-300">
          <p>
            Email: <span className="text-emerald-300">victojose46@gmail.com</span>
          </p>
          <p>
            GitHub: <span className="text-purple-300">https://github.com/JoseV-001</span>
          </p>
          <p>
            LinkedIn:{' '}
            <span className="text-sky-300">
              https://www.linkedin.com/in/jos%C3%A9-victor-460175269/
            </span>
          </p>
        </div>
      );
    } else {
      output = (
        <p className="text-rose-400">
          {lang === 'pt'
            ? `Comando não reconhecido: "${trimmed}". Digite "help".`
            : `Command not found: "${trimmed}". Type "help".`}
        </p>
      );
    }

    setEntries((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        command: trimmed,
        output,
      },
    ]);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(input);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const q = input.trim().toLowerCase();
      if (!q) return;
      const match = AVAILABLE_COMMANDS.find((cmd) => cmd.startsWith(q));
      if (match) setInput(match);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!cmdHistory.length) return;
      const nextIndex =
        historyCursor === -1 ? cmdHistory.length - 1 : Math.max(0, historyCursor - 1);
      setHistoryCursor(nextIndex);
      setInput(cmdHistory[nextIndex]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyCursor === -1) return;
      const nextIndex = historyCursor + 1;
      if (nextIndex >= cmdHistory.length) {
        setHistoryCursor(-1);
        setInput('');
      } else {
        setHistoryCursor(nextIndex);
        setInput(cmdHistory[nextIndex]);
      }
    }
  };

  return (
    <section id="terminal" className="relative z-10 py-12">
      <div className="mx-auto max-w-6xl px-4">
        <div className="overflow-hidden rounded-2xl border border-violet-500/30 bg-[#11111c]/90 shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-violet-500/20 bg-black/50 px-5 py-3.5">
            <div className="flex items-center gap-2.5">
              <TerminalIcon className="h-4 w-4 text-purple-400" />
              <span className="font-mono text-xs font-semibold text-white">
                josev001@homelab:~ (Interactive Shell)
              </span>
            </div>

            <div className="flex items-center gap-2">
              {['help', 'whoami', 'ls projects', 'cat invest-portfolio', 'stack'].map((quick) => (
                <button
                  key={quick}
                  type="button"
                  onClick={() => {
                    if (!expanded) onToggle();
                    executeCommand(quick);
                  }}
                  className="hidden rounded-lg border border-violet-500/25 bg-violet-500/10 px-2 py-0.5 font-mono text-[11px] text-purple-300 transition hover:bg-violet-600/30 hover:text-white sm:inline-block"
                >
                  {quick}
                </button>
              ))}

              <button
                type="button"
                onClick={onToggle}
                className="inline-flex items-center gap-1 rounded-lg border border-violet-500/30 bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-300 hover:text-white"
              >
                <span>{expanded ? t.terminal.toggleClose : t.terminal.toggleOpen}</span>
                {expanded ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>

          {expanded && (
            <div
              onClick={() => inputRef.current?.focus()}
              className="p-5 font-mono text-xs leading-relaxed"
            >
              <p className="mb-3 text-slate-400">{t.terminal.welcome}</p>

              <div className="mb-3 flex flex-wrap gap-1.5 sm:hidden">
                {['help', 'whoami', 'ls projects', 'cat invest-portfolio', 'stack', 'clear'].map(
                  (quick) => (
                    <button
                      key={quick}
                      type="button"
                      onClick={() => executeCommand(quick)}
                      className="rounded-md border border-violet-500/25 bg-violet-500/10 px-2 py-0.5 text-[11px] text-purple-300"
                    >
                      {quick}
                    </button>
                  )
                )}
              </div>

              <div className="max-h-64 space-y-3 overflow-y-auto pr-1">
                {entries.map((item) => (
                  <div key={item.id} className="space-y-1">
                    <div className="flex items-center gap-2 text-purple-300">
                      <span>josev001@homelab:~$</span>
                      <span className="text-white">{item.command}</span>
                    </div>
                    <div className="pl-2">{item.output}</div>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex items-center gap-2 border-t border-violet-500/15 pt-3">
                <span className="shrink-0 text-purple-400">josev001@homelab:~$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={t.terminal.placeholder}
                  className="w-full bg-transparent text-white placeholder-slate-500 focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
