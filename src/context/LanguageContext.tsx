'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Locale } from '@/data/portfolioData';

export const UI_TRANSLATIONS = {
  pt: {
    nav: {
      about: 'Sobre',
      projects: 'Projetos',
      stack: 'Stack & Arquitetura',
      contact: 'Contato',
      cmdHint: 'Comandos',
      terminalHint: 'Terminal',
    },
    hero: {
      status: 'Engenharia de Software • Backend & APIs',
      roleTag: '// Backend Developer • Java & Spring Boot',
      location: 'Rio de Janeiro, Brasil • Linux Server & AWS',
      headlinePre: 'Construo APIs',
      headlineAccent: 'resilientes & sistemas',
      headlinePost: 'orientados a dados.',
      description:
        'Desenvolvedor Backend focado em Java e Spring Boot, projetando APIs REST escaláveis, pipelines batch, cache distribuído com Redis e microsserviços de IA em Python e FastAPI — com autonomia em Next.js e TypeScript para integrar interfaces funcionais de ponta a ponta.',
      ctaProjects: 'Explorar Projetos',
      ctaCmd: 'Comandos',
      simulatorTitle: 'Live API & Architecture Simulator',
      runRequest: 'Executar Request',
      runningRequest: 'Executando...',
      pipelineTrace: 'Pipeline Ativo',
    },
    about: {
      kicker: '01 // Sobre & Pilares de Engenharia',
      title: 'Engenharia backend orientada à confiabilidade, dados e produção',
      subtitle:
        'Estudante de Engenharia de Software com prática real operando serviços containerizados com Docker, Linux, PostgreSQL e Redis em servidor próprio e implantando APIs cloud-native na AWS.',
      bento1Title: 'Backend Core — Java & Spring Boot',
      bento1Text:
        'APIs REST em camadas, contratos com DTOs imutáveis, tratamento global de exceções, autenticação OAuth2/JWT, processamento batch e regras financeiras em BigDecimal com precisão contábil e testes automatizados.',
      bento2Title: 'Microsserviços & IA — Python & FastAPI',
      bento2Text:
        'Gateways FastAPI assíncronos conectando grafos multi-agente, provedores de mercado (Brapi, SEC EDGAR, Yahoo Finance) e travas determinísticas de auditoria para eliminar alucinações.',
      bento3Title: 'Integração Frontend — Next.js & TypeScript',
      bento3Text:
        'Autonomia para consumir minhas próprias APIs em interfaces funcionais, dashboards analíticos com gráficos SVG, simuladores de rebalanceamento e fluxos de importação/exportação CSV.',
      bento4Title: 'Containers, Bancos & Cloud — Docker, PostgreSQL, Redis & AWS',
      bento4Text:
        'Versionamento de schema com Flyway, mitigação de Cache Stampede com Redis, operação diária com Docker Compose em servidor Linux próprio e infraestrutura como código na AWS (ECS Fargate, ALB, CloudFormation) validada com Grafana k6.',
      telemetryTitle: 'Telemetria GitHub Ao Vivo',
      telemetrySub: 'Sincronizado via api.github.com/users/JoseV-001',
      reposLabel: 'Repositórios Públicos',
      focusLabel: 'Foco Principal',
      infraLabel: 'Infraestrutura',
      liveBadge: 'ONLINE',
    },
    projects: {
      kicker: '02 // Vitrine de Projetos',
      title: 'Sistemas construídos para resolver problemas reais',
      subtitle:
        'Clique em "Detalhes & Arquitetura" em qualquer projeto para inspecionar o problema resolvido, decisões técnicas de banco/cache e o diagrama de fluxo animado.',
      filterAll: 'Todos (7)',
      filterFullstack: 'Full-Stack & IA',
      filterBackend: 'Backend & Cloud',
      filterPerformance: 'Performance & Cache',
      featuredGroup: 'Projetos em Destaque',
      secondaryGroup: 'Outros Projetos & Provas de Conceito',
      featuredBadge: 'Destaque',
      detailsBtn: 'Detalhes & Arquitetura',
      codeBtn: 'Código',
    },
    modal: {
      problemHeading: '01 // Problema Resolvido',
      decisionsHeading: '02 // Decisões Técnicas de Backend, Banco & Cache',
      archHeading: '03 // Fluxo Arquitetural Animado',
      metricsHeading: '04 // Indicadores & Escopo',
      githubBtn: 'Abrir Repositório no GitHub',
      featuredBadge: 'Projeto em Destaque',
    },
    terminal: {
      kicker: '03 // Terminal Interativo do Desenvolvedor',
      title: 'Explore meu portfólio via linha de comando',
      subtitle:
        'Digite comandos reais como help, whoami, ls projects, cat invest-portfolio, stack, contact ou clear (suporta histórico ↑/↓ e autocomplete com Tab).',
      toggleOpen: 'Abrir Terminal',
      toggleClose: 'Minimizar',
      placeholder: 'Digite um comando (ex: help, ls projects, cat fipe-search)...',
      welcome: 'Bem-vindo ao JoseV-001 Interactive Shell v2.0. Digite "help" para listar os comandos disponíveis.',
    },
    stack: {
      kicker: '04 // Stack Tecnológica & Ferramentas',
      title: 'Ecossistema técnico organizado por domínio',
      subtitle:
        'Tecnologias aplicadas diretamente nos repositórios publicados, servidor Linux próprio com Docker e ambientes AWS.',
    },
    contact: {
      kicker: '05 // Contato & Conexões',
      title: 'Vamos conversar sobre Backend, Cloud & Arquitetura?',
      subtitle:
        'Atuando em Engenharia de Software no dia a dia — sempre aberto a trocar experiências sobre arquitetura backend em Java & Spring Boot, bancos de dados, Docker e infraestrutura cloud.',
      emailLabel: 'E-mail Direto',
      copyBtn: 'Copiar e-mail',
      copiedBtn: '✓ E-mail copiado!',
      toastMessage: 'E-mail victojose46@gmail.com copiado para a área de transferência!',
      formTitle: 'Enviar mensagem direta',
      formSubtitle: 'Preencha os campos abaixo e responderei o quanto antes.',
      nameLabel: 'Nome',
      namePlaceholder: 'Seu nome completo',
      emailInputLabel: 'E-mail',
      emailPlaceholder: 'voce@empresa.com',
      subjectLabel: 'Assunto',
      subjectPlaceholder: 'Ex: Arquitetura Backend, Projeto ou Networking',
      messageLabel: 'Mensagem',
      messagePlaceholder: 'Escreva os detalhes da sua mensagem...',
      submitBtn: 'Enviar mensagem',
      submittingBtn: 'Enviando...',
      successTitle: 'Mensagem enviada com sucesso!',
      successBody: 'Obrigado pelo contato. Responderei em breve no seu e-mail.',
      errorGeneric: 'Não foi possível enviar sua mensagem agora. Tente novamente ou envie direto para victojose46@gmail.com.',
      errorNetwork: 'Erro de conexão ao enviar o formulário. Verifique sua internet e tente novamente.',
      errorUnconfigured: 'Formulário aguardando configuração da variável NEXT_PUBLIC_FORMSPREE_ID. Utilize o e-mail direto ao lado.',
      validation: {
        nameRequired: 'Informe seu nome com pelo menos 2 caracteres.',
        emailInvalid: 'Informe um endereço de e-mail válido.',
        subjectRequired: 'Informe um assunto com pelo menos 3 caracteres.',
        messageRequired: 'A mensagem precisa ter pelo menos 10 caracteres.',
      },
    },
    cmd: {
      placeholder: 'Buscar projetos, abrir terminal, trocar idioma ou copiar contato...',
      noResults: 'Nenhum comando encontrado.',
      groupProjects: 'Projetos (Abrir Arquitetura)',
      groupActions: 'Ações Rápidas',
      groupLinks: 'Links Externos',
      toggleLang: 'Alternar idioma (PT-BR / EN)',
      openTerminal: 'Ir para o Terminal Interativo (>_)',
      copyEmail: 'Copiar e-mail (victojose46@gmail.com)',
      openGithub: 'Abrir GitHub (@JoseV-001)',
      openLinkedin: 'Abrir LinkedIn (José Victor)',
    },
    footer: {
      role: 'Desenvolvedor Backend (Java & Spring Boot)',
      builtWith: 'Next.js • TypeScript • Tailwind CSS • Framer Motion • GitHub Pages',
    },
  },
  en: {
    nav: {
      about: 'About',
      projects: 'Projects',
      stack: 'Stack & Architecture',
      contact: 'Contact',
      cmdHint: 'Commands',
      terminalHint: 'Terminal',
    },
    hero: {
      status: 'Software Engineering • Backend & APIs',
      roleTag: '// Backend Developer • Java & Spring Boot',
      location: 'Rio de Janeiro, Brazil • Linux Server & AWS',
      headlinePre: 'Building resilient',
      headlineAccent: 'APIs & data-driven',
      headlinePost: 'backend systems.',
      description:
        'Backend Developer focused on Java and Spring Boot, designing scalable REST APIs, batch pipelines, Redis caching strategies, and Python/FastAPI AI microservices — with full ownership in Next.js and TypeScript to integrate functional web interfaces end-to-end.',
      ctaProjects: 'Explore Projects',
      ctaCmd: 'Commands',
      simulatorTitle: 'Live API & Architecture Simulator',
      runRequest: 'Execute Request',
      runningRequest: 'Executing...',
      pipelineTrace: 'Active Pipeline',
    },
    about: {
      kicker: '01 // About & Engineering Pillars',
      title: 'Backend engineering driven by reliability, data & production craft',
      subtitle:
        'Software Engineering undergraduate with hands-on practice operating containerized services with Docker, Linux, PostgreSQL, and Redis on a self-hosted server and deploying cloud-native APIs on AWS.',
      bento1Title: 'Backend Core — Java & Spring Boot',
      bento1Text:
        'Layered REST APIs with immutable DTO contracts, global exception handling, OAuth2/JWT security, batch processing, BigDecimal accounting precision, and automated unit/integration tests.',
      bento2Title: 'Microservices & AI — Python & FastAPI',
      bento2Text:
        'Asynchronous FastAPI gateways orchestrating multi-agent graphs, market data routing (Brapi, SEC EDGAR, Yahoo Finance), and deterministic tool-output audits to prevent LLM hallucinations.',
      bento3Title: 'Frontend Integration — Next.js & TypeScript',
      bento3Text:
        'End-to-end autonomy to connect REST APIs into responsive interfaces featuring SVG analytics charts, portfolio rebalancing simulators, and full CSV import/export workflows.',
      bento4Title: 'Containers, Databases & Cloud — Docker, PostgreSQL, Redis & AWS',
      bento4Text:
        'Schema migrations with Flyway, Redis Cache Stampede mitigation, daily Docker Compose operations on a self-hosted Linux server, and AWS Infrastructure as Code (ECS Fargate, ALB, CloudFormation) validated with Grafana k6.',
      telemetryTitle: 'Live GitHub Telemetry',
      telemetrySub: 'Synced via api.github.com/users/JoseV-001',
      reposLabel: 'Public Repositories',
      focusLabel: 'Primary Focus',
      infraLabel: 'Infrastructure',
      liveBadge: 'ONLINE',
    },
    projects: {
      kicker: '02 // Project Showcase',
      title: 'Systems engineered to solve real-world problems',
      subtitle:
        'Click "Details & Architecture" on any project to inspect the problem solved, database/caching engineering decisions, and animated architecture flow.',
      filterAll: 'All (7)',
      filterFullstack: 'Full-Stack & AI',
      filterBackend: 'Backend & Cloud',
      filterPerformance: 'Performance & Cache',
      featuredGroup: 'Featured Systems',
      secondaryGroup: 'Additional Projects & Proofs of Concept',
      featuredBadge: 'Featured',
      detailsBtn: 'Details & Architecture',
      codeBtn: 'Source',
    },
    modal: {
      problemHeading: '01 // Problem Solved',
      decisionsHeading: '02 // Backend, Database & Cache Decisions',
      archHeading: '03 // Animated Architecture Flow',
      metricsHeading: '04 // Key Metrics & Scope',
      githubBtn: 'Open Repository on GitHub',
      featuredBadge: 'Featured Project',
    },
    terminal: {
      kicker: '03 // Interactive Developer Terminal',
      title: 'Explore my portfolio via command line',
      subtitle:
        'Type real commands like help, whoami, ls projects, cat invest-portfolio, stack, contact, or clear (supports ↑/↓ history and Tab autocomplete).',
      toggleOpen: 'Open Terminal',
      toggleClose: 'Minimize',
      placeholder: 'Type a command (e.g. help, ls projects, cat fipe-search)...',
      welcome: 'Welcome to JoseV-001 Interactive Shell v2.0. Type "help" to list available commands.',
    },
    stack: {
      kicker: '04 // Tech Stack & Tooling',
      title: 'Technical ecosystem organized by domain',
      subtitle:
        'Technologies actively applied across published repositories, self-hosted Linux/Docker server, and AWS deployments.',
    },
    contact: {
      kicker: '05 // Contact & Links',
      title: "Let's talk about Backend, Cloud & Architecture?",
      subtitle:
        'Working daily in Software Engineering — always open to exchanging ideas on Java & Spring Boot backend architecture, relational databases, Docker, and cloud infrastructure.',
      emailLabel: 'Direct Email',
      copyBtn: 'Copy email',
      copiedBtn: '✓ Email copied!',
      toastMessage: 'Email victojose46@gmail.com copied to clipboard!',
      formTitle: 'Send a direct message',
      formSubtitle: 'Fill out the fields below and I will get back to you shortly.',
      nameLabel: 'Name',
      namePlaceholder: 'Your full name',
      emailInputLabel: 'Email',
      emailPlaceholder: 'you@company.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'e.g., Backend Architecture, Project or Networking',
      messageLabel: 'Message',
      messagePlaceholder: 'Write your message details...',
      submitBtn: 'Send message',
      submittingBtn: 'Sending...',
      successTitle: 'Message sent successfully!',
      successBody: 'Thanks for reaching out. I will reply to your email soon.',
      errorGeneric: 'Could not send your message right now. Please try again or email victojose46@gmail.com directly.',
      errorNetwork: 'Network error while sending form. Check your connection and try again.',
      errorUnconfigured: 'Contact form is missing NEXT_PUBLIC_FORMSPREE_ID. Please use the direct email beside.',
      validation: {
        nameRequired: 'Please enter your name (at least 2 characters).',
        emailInvalid: 'Please enter a valid email address.',
        subjectRequired: 'Please enter a subject (at least 3 characters).',
        messageRequired: 'Message must be at least 10 characters long.',
      },
    },
    cmd: {
      placeholder: 'Search projects, open terminal, switch language, or copy email...',
      noResults: 'No matching commands found.',
      groupProjects: 'Projects (Inspect Architecture)',
      groupActions: 'Quick Actions',
      groupLinks: 'External Links',
      toggleLang: 'Switch language (PT-BR / EN)',
      openTerminal: 'Jump to Interactive Terminal (>_)',
      copyEmail: 'Copy email (victojose46@gmail.com)',
      openGithub: 'Open GitHub (@JoseV-001)',
      openLinkedin: 'Open LinkedIn (José Victor)',
    },
    footer: {
      role: 'Backend Developer (Java & Spring Boot)',
      builtWith: 'Next.js • TypeScript • Tailwind CSS • Framer Motion • GitHub Pages',
    },
  },
};

interface LanguageContextValue {
  lang: Locale;
  setLang: (lang: Locale) => void;
  toggleLang: () => void;
  t: (typeof UI_TRANSLATIONS)['pt'];
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Locale>('pt');

  useEffect(() => {
    const saved = window.localStorage.getItem('portfolio_lang');
    if (saved === 'en' || saved === 'pt') {
      setLangState(saved);
      document.documentElement.lang = saved === 'en' ? 'en' : 'pt-BR';
    }
  }, []);

  const setLang = (next: Locale) => {
    setLangState(next);
    window.localStorage.setItem('portfolio_lang', next);
    document.documentElement.lang = next === 'en' ? 'en' : 'pt-BR';
  };

  const toggleLang = () => {
    setLang(lang === 'pt' ? 'en' : 'pt');
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t: UI_TRANSLATIONS[lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return ctx;
}
