# ⚡ José Victor — Backend & Architecture Portfolio (`Next.js` + `TypeScript` + `Framer Motion`)

🔗 **Live Production (GitHub Pages):** [https://josev-001.github.io/josev001-portfolio/](https://josev-001.github.io/josev001-portfolio/)

![Next.js](https://img.shields.io/badge/Next.js-App_Router-000000?logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animations-7C3AED)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Actions-2088FF?logo=github-actions&logoColor=white)

Portfólio interativo de **José Victor** (`@JoseV-001`), desenvolvido com **Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion e Lucide React**, pré-compilado em **Static Export (`output: 'export'`)** com deploy automatizado no **GitHub Pages** via GitHub Actions.

O portfólio apresenta minha trajetória e meus projetos reais como **Backend Developer (Java & Spring Boot)**, integrando **microsserviços de IA em Python & FastAPI**, **bancos relacionais e cache distribuído (PostgreSQL & Redis)**, operação real com **Docker & Linux** e infraestrutura como código na **AWS**.

---

## ✨ Diferenciais Técnicos & Interatividade

1. **Command Palette Nativa (`Ctrl+K` / `Cmd+K`):**
   - Atalho global estilo Raycast/Linear para buscar e inspecionar qualquer um dos 7 projetos diretamente no modal arquitetural, alternar idioma (`PT-BR / EN`), pular para o terminal interativo ou copiar o e-mail de contato.
2. **Live API & Architecture Simulator (Hero):**
   - Simulador HTTP com 3 endpoints reais dos meus projetos (`GET /api/v1/portfolios/summary`, `POST /api/analyze` e `POST /api/sync/clockify`), pipeline animado de nós (`Next.js → Spring Boot → Redis/PostgreSQL → FastAPI`), status `200 OK`, latência dinâmica e payload JSON com *syntax highlighting*.
3. **Bento Grid com Mouse-Tracking Spotlight & Telemetria GitHub:**
   - Cards com efeito *spotlight glow* violeta reativo ao cursor (`onMouseMove`), destacando os 4 pilares de engenharia (**Backend Core**, **Microsserviços & IA**, **Integração Frontend** e **Containers, Bancos & Cloud**), além de telemetria ao vivo sincronizada com `api.github.com/users/JoseV-001` com fallback resiliente.
4. **Vitrine Completa de Projetos + Modal Deep-Dive (`AnimatePresence`):**
   - Filtros com transição compartilhada (`layoutId`): `Todos (7)`, `Full-Stack & IA`, `Backend & Cloud` e `Performance & Cache`.
   - **Projetos em Destaque:**
     - [**InvestPortfolio**](https://github.com/JoseV-001/invest-portfolio) — Consolidação patrimonial multi-ativo e multi-moeda (`B3`, `NYSE/NASDAQ`, `FIIs`, `REITs`, `ETFs`, `Cripto` & `Caixa`) com rebalanceamento sem vendas e Copiloto IA.
     - [**TradingAgents Homelab**](https://github.com/JoseV-001/tradingagents-homelab) — Microsserviço multi-agente em Python/FastAPI com conector determinístico Brapi (`.SA`) e guardrails anti-alucinação.
     - [**Study Sync**](https://github.com/JoseV-001/study-sync) — Pipeline de sincronização Clockify ↔ PostgreSQL/Flyway ↔ Notion com cache de metadados e resiliência contra rate-limit.
     - [**FilePack API ECS**](https://github.com/JoseV-001/deploy-de-aplicacoes-na-aws-com-ecs-fargate) — API cloud-native de empacotamento ZIP com criptografia AES na AWS ECS Fargate (Multi-AZ, CloudFormation IaC, Step Scaling e testes k6).
   - **Outros Projetos & Benchmarks:**
     - [**Fipe Search**](https://github.com/JoseV-001/Fipe-Search) — Benchmark de alta concorrência (*Cache Stampede* vs. *Cache Warming* com Redis `@Cacheable(sync=true)` e Grafana k6 a 200 VUs → `7.635 RPS` e `0 erros`).
     - [**DSCommerce**](https://github.com/JoseV-001/dscommerce) — API RESTful de e-commerce em camadas com Spring Security, OAuth2 e JWT.
     - [**Workshop**](https://github.com/JoseV-001/workshop) — Serviços web REST em camadas com modelagem relacional JPA/Hibernate e PostgreSQL.
5. **Terminal Interativo do Desenvolvedor (`>_`):**
   - Shell interativo integrado suportando comandos como `help`, `whoami`, `ls projects`, `cat invest-portfolio`, `stack`, `contact` e `clear`, com navegação de histórico (`↑/↓`) e autocomplete (`Tab`).
6. **Internacionalização Instantânea (`PT-BR` / `EN`):**
   - `LanguageProvider` com persistência em `localStorage` traduzindo 100% da interface sem recarregar a página.

---

## 📂 Estrutura do Projeto

```text
josev001-portfolio/
├── .github/workflows/
│   └── deploy.yml                  # CI/CD oficial para build estático e deploy no GitHub Pages
├── public/
│   ├── .nojekyll                   # Garante entrega de _next/ sem processamento Jekyll
│   └── img/
│       ├── logo.png                # Favicon / Marca
│       └── perfil.png              # Foto de perfil
├── src/
│   ├── app/
│   │   ├── globals.css             # Tokens Dark Violet, malha de grid radial e Tailwind layers
│   │   ├── layout.tsx              # Fontes Google (Plus Jakarta Sans, Inter, JetBrains Mono) + LanguageProvider
│   │   └── page.tsx                # Página principal orquestrando Hero, Bento, Projetos, Terminal, Stack & Modais
│   ├── components/
│   │   ├── ApiSimulator.tsx        # Simulador HTTP e pipeline de nós animado
│   │   ├── BentoAbout.tsx          # Bento Grid com Spotlight e Telemetria GitHub
│   │   ├── CommandPalette.tsx      # Paleta de comandos Ctrl+K / Cmd+K
│   │   ├── InteractiveTerminal.tsx # Terminal interativo com histórico e autocomplete
│   │   ├── Navbar.tsx              # Navbar flutuante com atalhos >_, ⌘K e toggle PT/EN
│   │   ├── ProjectModal.tsx        # Modal arquitetural com fluxo animado
│   │   ├── ProjectsShowcase.tsx    # Grid de projetos com filtros animados
│   │   ├── SpotlightCard.tsx       # Card glassmorphism com luz radial reativa ao mouse
│   │   └── StackAndContact.tsx     # Stack por domínio e contato com cópia de e-mail + toast
│   ├── context/
│   │   └── LanguageContext.tsx     # Dicionário PT-BR / EN e contexto reativo
│   ├── data/
│   │   └── portfolioData.ts        # Contratos da API Simulator, 7 projetos e stack
│   └── lib/
│       └── assets.ts               # Helper assetPath() compatível com basePath do GitHub Pages
├── next.config.ts                  # Configuração Static Export (output: 'export' + basePath)
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🚀 Como Executar Localmente

```bash
# 1. Instalar dependências
npm install

# 2. Subir servidor de desenvolvimento (http://localhost:3000)
npm run dev

# 3. Validar tipos TypeScript e gerar build estático (./out)
npx tsc --noEmit
npm run build
```
