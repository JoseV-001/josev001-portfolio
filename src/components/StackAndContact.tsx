'use client';

import React from 'react';
import {
  ArrowUpRight,
  Check,
  Cloud,
  Code2,
  Copy,
  Database,
  Github,
  Linkedin,
  Mail,
  Server,
} from 'lucide-react';
import { STACK_CATEGORIES } from '@/data/portfolioData';
import { SpotlightCard } from '@/components/SpotlightCard';
import { ContactForm } from '@/components/ContactForm';
import { useLanguage } from '@/context/LanguageContext';

interface StackAndContactProps {
  copied: boolean;
  onCopyEmail: () => void;
}

export function StackAndContact({ copied, onCopyEmail }: StackAndContactProps) {
  const { lang, t } = useLanguage();

  const categoryIcons: Record<string, React.ReactNode> = {
    backend: <Server className="h-5 w-5" />,
    data: <Database className="h-5 w-5" />,
    frontend: <Code2 className="h-5 w-5" />,
    devops: <Cloud className="h-5 w-5" />,
  };

  return (
    <>
      {/* Tech Stack Section */}
      <section id="stack" className="relative z-10 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-10 max-w-2xl">
            <span className="mb-2 inline-block font-mono text-xs tracking-wider text-purple-300">
              {t.stack.kicker}
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.stack.title}
            </h2>
            <p className="mt-3 text-base text-slate-400">{t.stack.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STACK_CATEGORIES.map((cat) => (
              <SpotlightCard key={cat.id} className="p-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-purple-400/30 bg-violet-600/20 text-purple-300">
                    {categoryIcons[cat.id]}
                  </span>
                  <h3 className="font-display text-base font-bold text-white">
                    {cat.title[lang]}
                  </h3>
                </div>

                <ul className="space-y-2.5">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-slate-300">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative z-10 pb-20 pt-10">
        <div className="mx-auto max-w-6xl px-4">
          <SpotlightCard className="p-8 sm:p-10">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-5">
                <div>
                  <span className="mb-2 inline-block font-mono text-xs tracking-wider text-purple-300">
                    {t.contact.kicker}
                  </span>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {t.contact.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {t.contact.subtitle}
                  </p>
                </div>

                <div className="rounded-2xl border border-violet-500/30 bg-black/60 p-4">
                  <div className="mb-1.5 flex items-center gap-1.5 font-mono text-xs text-slate-400">
                    <Mail className="h-3.5 w-3.5 text-purple-400" />
                    <span>{t.contact.emailLabel}</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <a
                      href="mailto:victojose46@gmail.com"
                      className="font-mono text-sm font-semibold text-purple-300 hover:text-white"
                    >
                      victojose46@gmail.com
                    </a>
                    <button
                      type="button"
                      onClick={onCopyEmail}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                        copied
                          ? 'border-emerald-500/40 bg-emerald-500/20 text-emerald-300'
                          : 'border-purple-400/40 bg-violet-600/25 text-white hover:bg-violet-600'
                      }`}
                    >
                      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copied ? t.contact.copiedBtn : t.contact.copyBtn}</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <a
                    href="https://www.linkedin.com/in/jos%C3%A9-victor-460175269/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-violet-500/25 bg-[#141424]/90 p-4 transition hover:-translate-y-0.5 hover:border-purple-400"
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-600/20 text-purple-300">
                        <Linkedin className="h-4 w-4" />
                      </span>
                      <div>
                        <strong className="block text-sm text-white">LinkedIn</strong>
                        <span className="font-mono text-xs text-slate-400">/in/josé-victor</span>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </a>

                  <a
                    href="https://github.com/JoseV-001"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-violet-500/25 bg-[#141424]/90 p-4 transition hover:-translate-y-0.5 hover:border-purple-400"
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-600/20 text-purple-300">
                        <Github className="h-4 w-4" />
                      </span>
                      <div>
                        <strong className="block text-sm text-white">GitHub</strong>
                        <span className="font-mono text-xs text-slate-400">@JoseV-001</span>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>
    </>
  );
}
