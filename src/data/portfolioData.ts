export type Locale = 'pt' | 'en';

export type ProjectCategory = 'all' | 'fullstack-ai' | 'backend-cloud' | 'performance-cache';

export interface ApiNode {
  id: string;
  label: string;
  sub: string;
}

export interface ApiEndpointConfig {
  id: 'invest' | 'tradingagents' | 'studysync';
  method: 'GET' | 'POST';
  path: string;
  service: Record<Locale, string>;
  status: string;
  latencyBase: number;
  cacheBadge: Record<Locale, string>;
  nodes: ApiNode[];
  payload: Record<string, unknown>;
}

export interface ArchitectureNode {
  title: string;
  sub: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  featured: boolean;
  categories: Exclude<ProjectCategory, 'all'>[];
  repoUrl: string;
  tags: string[];
  categoryLabel: Record<Locale, string>;
  highlight: Record<Locale, string>;
  summary: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  problem: Record<Locale, string>;
  decisions: Record<Locale, string[]>;
  diagram: ArchitectureNode[];
  metrics: Record<Locale, ProjectMetric[]>;
}

export const API_ENDPOINTS: ApiEndpointConfig[] = [
  {
    id: 'invest',
    method: 'GET',
    path: '/api/v1/portfolios/summary',
    service: {
      pt: 'InvestPortfolio • Spring Boot + Redis + PostgreSQL',
      en: 'InvestPortfolio • Spring Boot + Redis + PostgreSQL',
    },
    status: '200 OK',
    latencyBase: 18,
    cacheBadge: {
      pt: 'Redis HIT • FX USD/BRL em cache',
      en: 'Redis HIT • Cached USD/BRL FX',
    },
    nodes: [
      { id: 'n1', label: 'Next.js UI', sub: 'Dashboard' },
      { id: 'n2', label: 'Spring Boot', sub: 'BigDecimal 19,8' },
      { id: 'n3', label: 'Redis + PG', sub: 'Cache & Ledger' },
      { id: 'n4', label: 'Quote Engine', sub: 'Brapi/Finnhub/Yahoo' },
    ],
    payload: {
      portfolioId: 1,
      baseCurrency: 'BRL',
      usdBrlRate: 5.7412,
      totalEquityBrl: 124850.4,
      assetClassesSupported: 8,
      markets: ['B3', 'NYSE', 'NASDAQ', 'CRYPTO'],
      noSellRebalanceSuggestion: [
        { assetClass: 'FIIS', currentPct: 18.4, targetPct: 25.0, buyAmountBrl: 1320.0 },
        { assetClass: 'ETFS_US', currentPct: 22.1, targetPct: 30.0, buyAmountBrl: 1680.0 },
      ],
      quoteCascade: 'Brapi -> Finnhub -> YahooFinance -> QuoteHistory',
    },
  },
  {
    id: 'tradingagents',
    method: 'POST',
    path: '/api/analyze',
    service: {
      pt: 'TradingAgents Homelab • Python FastAPI Multi-Agent',
      en: 'TradingAgents Homelab • Python FastAPI Multi-Agent',
    },
    status: '200 OK',
    latencyBase: 412,
    cacheBadge: {
      pt: 'Guardrails OK • 0 alucinações',
      en: 'Guardrails OK • Verified Tool Audit',
    },
    nodes: [
      { id: 'n1', label: 'FastAPI', sub: 'POST /api/analyze' },
      { id: 'n2', label: '4 Analysts', sub: 'Brapi / EDGAR / FRED' },
      { id: 'n3', label: 'Audit Gate', sub: 'Verified Snapshot' },
      { id: 'n4', label: 'Bull vs Bear', sub: 'Portfolio Manager' },
    ],
    payload: {
      ticker: 'WEGE3.SA',
      marketMode: 'B3_EQUITY',
      benchmark: '^BVSP',
      verifiedSnapshot: {
        lastCloseBrl: 52.84,
        priceSource: 'brapi.dev',
        antiHallucinationAudit: 'PASSED',
      },
      analystsExecuted: ['market', 'fundamentals', 'news_macro', 'social'],
      debateStage: {
        bullVsBearRounds: 2,
        riskCommittee: ['aggressive', 'conservative', 'neutral'],
      },
      finalDecision: 'Overweight',
    },
  },
  {
    id: 'studysync',
    method: 'POST',
    path: '/api/sync/clockify',
    service: {
      pt: 'Study Sync • Spring Boot Sync Pipeline + Notion',
      en: 'Study Sync • Spring Boot Sync Pipeline + Notion',
    },
    status: '200 OK',
    latencyBase: 146,
    cacheBadge: {
      pt: 'Flyway V1..V9 • Metadados em cache',
      en: 'Flyway V1..V9 • Cached metadata',
    },
    nodes: [
      { id: 'n1', label: 'Clockify API', sub: 'Time Entries' },
      { id: 'n2', label: 'Spring Boot', sub: 'Metadata Cache' },
      { id: 'n3', label: 'PostgreSQL', sub: 'Flyway Migrations' },
      { id: 'n4', label: 'Notion Sync', sub: 'Retry & Fallback' },
    ],
    payload: {
      syncStatus: 'COMPLETED',
      window: 'CURRENT_WEEK',
      storageProfile: 'postgresql',
      clockifyEntriesProcessed: 24,
      deduplicatedByExternalId: true,
      notionPagesUpdated: 6,
      rateLimitFallback: {
        strategy: 'exponential_backoff',
        cachedSubjectsHit: 18,
        retries: 0,
      },
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'invest-portfolio',
    title: 'InvestPortfolio',
    featured: true,
    categories: ['fullstack-ai', 'backend-cloud', 'performance-cache'],
    repoUrl: 'https://github.com/JoseV-001/invest-portfolio',
    tags: ['Java', 'Spring Boot', 'Next.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker'],
    categoryLabel: {
      pt: 'Full-Stack & FinTech IA',
      en: 'Full-Stack & FinTech AI',
    },
    highlight: {
      pt: '8 classes de ativos • 4 mercados (B3, NYSE, NASDAQ, Cripto) • BigDecimal 19,8',
      en: '8 asset classes • 4 markets (B3, NYSE, NASDAQ, Crypto) • BigDecimal 19,8 precision',
    },
    summary: {
      pt: 'Plataforma de consolidação patrimonial multi-ativo e multi-moeda (B3, NYSE/NASDAQ, FIIs, REITs, ETFs, Cripto & Caixa) com rebalanceamento sem vendas, Yield on Cost de proventos, importação/exportação CSV e Copiloto Financeiro IA.',
      en: 'Multi-asset and multi-currency wealth consolidation platform (B3, NYSE/NASDAQ, FIIs, REITs, ETFs, Crypto & Cash) featuring no-sell rebalancing, Yield on Cost analytics, batch CSV import/tax export, and an AI Financial Copilot.',
    },
    subtitle: {
      pt: 'Consolidador Patrimonial Multi-Ativo & Multi-Moeda com Copiloto Financeiro IA',
      en: 'Multi-Asset & Multi-Currency Wealth Platform with AI Financial Copilot',
    },
    problem: {
      pt: 'Investidores com patrimônio distribuído entre B3 (BRL), corretoras internacionais nos EUA (USD) e criptoativos enfrentam fragmentação de dados, falta de consolidação cambial em tempo real e ausência de orientação quantitativa para novos aportes sem gerar vendas tributáveis.',
      en: 'Investors holding assets across Brazilian B3 (BRL), US brokerages (USD), and cryptocurrencies face fragmented custody views, lack real-time FX exposure metrics, and have no quantitative guidance for new deposits without triggering taxable sales.',
    },
    decisions: {
      pt: [
        'Motor matemático contábil estrito em BigDecimal (HALF_EVEN) com precisão de 8 casas decimais para ações fracionárias e criptomoedas (NUMERIC 19,8).',
        'Cadeia de resiliência de cotações em cascata: Brapi (com rate limiter de 400ms e backoff HTTP 429) → Finnhub → Yahoo Finance v8 → QuoteHistory local + AwesomeAPI para USD/BRL.',
        'Cache distribuído com Redis e job agendado durante o horário de pregão + suporte dual a PostgreSQL e SQLite em modo WAL.',
        'Simulador No-Sell Rebalancing que direciona novos aportes proporcionalmente ao déficit das classes abaixo da meta, aliado a painel completo de proventos (DIVIDEND, JCP, AMORTIZATION).',
      ],
      en: [
        'Strict BigDecimal financial math engine (HALF_EVEN) supporting 8-decimal precision for fractional US stocks and cryptocurrencies (NUMERIC 19,8).',
        'Multi-provider quote resilience cascade: Brapi (deterministic 400ms rate limiter + 429 backoff) → Finnhub → Yahoo Finance v8 → local QuoteHistory fallback + AwesomeAPI FX.',
        'Distributed Redis caching paired with market-hours scheduled refreshes plus dual persistence profiles (PostgreSQL and embedded SQLite WAL).',
        'No-Sell Rebalancing simulator distributing new deposits across underweight classes alongside multi-currency Yield on Cost dividend analytics.',
      ],
    },
    diagram: [
      { title: 'Next.js UI', sub: 'SVG Charts & CSV' },
      { title: 'Spring Boot API', sub: 'BigDecimal Engine' },
      { title: 'Redis + PostgreSQL', sub: 'Flyway V1..V3' },
      { title: 'Quote Cascade', sub: 'Brapi / Finnhub / Yahoo' },
      { title: 'TradingAgents IA', sub: 'FastAPI Copilot' },
    ],
    metrics: {
      pt: [
        { value: '8 Classes', label: 'Ações, FIIs, REITs, ETFs, Cripto & Caixa' },
        { value: '4 Provedores', label: 'Fallback automático de preços & FX' },
        { value: '45 Pontos', label: 'Série histórica de evolução patrimonial' },
      ],
      en: [
        { value: '8 Asset Classes', label: 'Equities, FIIs, REITs, ETFs, Crypto & Cash' },
        { value: '4 Data Sources', label: 'Automated quote & FX fallback chain' },
        { value: '45 Checkpoints', label: 'Historical wealth vs cost replay' },
      ],
    },
  },
  {
    id: 'tradingagents-homelab',
    title: 'TradingAgents Homelab',
    featured: true,
    categories: ['fullstack-ai'],
    repoUrl: 'https://github.com/JoseV-001/tradingagents-homelab',
    tags: ['Python', 'FastAPI', 'Multi-Agent', 'Brapi', 'Docker'],
    categoryLabel: {
      pt: 'Microsserviço IA Multi-Agente',
      en: 'Multi-Agent AI Microservice',
    },
    highlight: {
      pt: 'B3 (.SA) + Global + Cripto + Macro FRED • Guardrails determinísticos anti-alucinação',
      en: 'B3 (.SA) + Global + Crypto + FRED Macro • Deterministic anti-hallucination guardrails',
    },
    summary: {
      pt: 'Microsserviço multi-agente de análise financeira e Copiloto IA self-hosted estendendo o TradingAgents, com conector determinístico Brapi para B3 (.SA), cobertura global/cripto/macro e travas rígidas contra alucinações.',
      en: 'Self-hosted multi-agent financial analysis and AI Copilot microservice extending TradingAgents with a deterministic Brapi connector for B3 (.SA), global/crypto/macro coverage, and strict anti-hallucination guardrails.',
    },
    subtitle: {
      pt: 'Motor Multi-Agente de Análise Financeira com Guardrails Determinísticos',
      en: 'Self-Hosted Multi-Agent Financial Analysis Engine with Strict Guardrails',
    },
    problem: {
      pt: 'Agentes LLM financeiros frequentemente alucinam múltiplos fundamentalistas (P/L, ROE, dividendos), falham em ativos brasileiros (.SA) e violam fronteiras temporais em análises de mercado.',
      en: 'Financial LLM agents frequently hallucinate valuation multiples, struggle with Brazilian B3 (.SA) tickers, and violate point-in-time boundaries during market analysis.',
    },
    decisions: {
      pt: [
        'Conector determinístico Brapi (brapi.dev) para ações, Units, FIIs e ETFs da B3 com filtragem point-in-time de dividendos por data de pagamento.',
        'Roteamento inteligente multi-mercado para 17+ bolsas globais (com inferência automática de benchmark regional), Cripto 24/7, Forex (=X), Commodities (=F), FRED Macro e Polymarket.',
        'Auditoria pré-resposta (_audit_tool_results) + âncora VERIFIED MARKET SNAPSHOT que interrompe o pipeline com Insufficient Data quando APIs não retornam evidências.',
        'Exposição via servidor FastAPI assíncrono (/api/chat e /api/analyze) integrado ao InvestPortfolio em ambiente containerizado Docker.',
      ],
      en: [
        'Deterministic Brapi vendor connector for Brazilian B3 stocks, FIIs, and ETFs featuring point-in-time dividend filtering prior to trade_date.',
        'Multi-market vendor routing covering US equities, 17+ global exchanges with automatic benchmark alpha mapping, 24/7 Crypto tokenomics, Forex, Commodities, FRED Macro, and Polymarket.',
        'Deterministic _audit_tool_results gate and VERIFIED MARKET SNAPSHOT price anchor that short-circuit missing tool payloads instead of allowing model fabrication.',
        'Exposed as a containerized FastAPI microservice (/api/chat & /api/analyze) powering InvestPortfolio\'s AI Copilot.',
      ],
    },
    diagram: [
      { title: 'FastAPI Gateway', sub: '/chat & /analyze' },
      { title: '4 Analyst Team', sub: 'Market/Fund/News/Social' },
      { title: 'Audit Gate', sub: 'Verified Snapshot' },
      { title: 'Bull vs Bear', sub: 'Research Manager' },
      { title: 'Risk & PM', sub: 'Final Verdict' },
    ],
    metrics: {
      pt: [
        { value: '4 Analistas', label: 'Execução paralela ancorada em ferramentas' },
        { value: '17+ Bolsas', label: 'B3, NYSE/NASDAQ, Europa, Ásia & Cripto' },
        { value: '0 Alucinações', label: 'Curto-circuito determinístico sem dados' },
      ],
      en: [
        { value: '4 Analysts', label: 'Tool-grounded parallel data extraction' },
        { value: '17+ Exchanges', label: 'US, B3 .SA, Europe, Asia & 24/7 Crypto' },
        { value: 'Audit Gate', label: 'Deterministic short-circuit on gaps' },
      ],
    },
  },
  {
    id: 'study-sync',
    title: 'Study Sync',
    featured: true,
    categories: ['backend-cloud', 'fullstack-ai'],
    repoUrl: 'https://github.com/JoseV-001/study-sync',
    tags: ['Java', 'Spring Boot', 'PostgreSQL', 'Flyway', 'Docker'],
    categoryLabel: {
      pt: 'Pipeline Backend & Integrações',
      en: 'Backend Pipeline & Integrations',
    },
    highlight: {
      pt: 'Clockify ↔ PostgreSQL ↔ Notion • Migrations Flyway V1..V9 • Exportação CSV/PDF',
      en: 'Clockify ↔ PostgreSQL ↔ Notion • Flyway V1..V9 migrations • CSV/PDF reporting',
    },
    summary: {
      pt: 'Serviço automatizado de sincronização de horas de estudo entre Clockify e Notion com persistência PostgreSQL, migrations Flyway, cache de metadados e reprocessamento resiliente contra rate-limit.',
      en: 'Automated study-hours synchronization service bridging Clockify and Notion with PostgreSQL persistence, Flyway migrations, metadata caching, weekly analytics, and rate-limit retry resilience.',
    },
    subtitle: {
      pt: 'Pipeline de Sincronização Clockify ↔ Notion com Persistência Relacional e Metas',
      en: 'Clockify ↔ Notion Sync Pipeline with Relational Storage & Goal Tracking',
    },
    problem: {
      pt: 'Consolidar apontamentos distribuídos no Clockify por matéria, projeto e tag sem duplicar registros, respeitando limites de requisições de APIs externas e mantendo histórico confiável para metas semanais.',
      en: 'Consolidating granular Clockify time entries by subject, task, and tag without creating duplicates while handling external API rate limits and tracking weekly study targets.',
    },
    decisions: {
      pt: [
        'Persistência idempotente por ID externo garantindo reimportações de períodos ou histórico completo sem duplicação de registros.',
        'Evolução controlada do banco de dados via 9 migrations Flyway dedicadas para PostgreSQL e SQLite local.',
        'Cache de metadados do workspace (projetos/tarefas/tags) reduzindo chamadas repetitivas à API do Clockify e protegendo contra rate-limit.',
        'Endpoints de relatórios comparativos semanais/mensais com exportação em CSV e assistente analítico integrado.',
      ],
      en: [
        'Idempotent upsert pipeline keyed by external Clockify entry ID so full history or custom-window re-syncs never duplicate records.',
        'Controlled schema evolution via 9 versioned Flyway migrations across PostgreSQL server deployments and local SQLite.',
        'Workspace metadata caching (projects, tasks, tags) paired with retry/backoff handling to prevent external API throttling.',
        'Weekly/monthly comparative analytics API with CSV reporting and goal progress tracking.',
      ],
    },
    diagram: [
      { title: 'Clockify REST', sub: 'Time Entries API' },
      { title: 'Sync Service', sub: 'Deduplication & Cache' },
      { title: 'PostgreSQL', sub: 'Flyway V1..V9' },
      { title: 'Analytics & CSV', sub: 'Goals & Reports' },
      { title: 'Notion API', sub: 'Optional Sync' },
    ],
    metrics: {
      pt: [
        { value: '9 Migrations', label: 'Versionamento Flyway PG & SQLite' },
        { value: 'Idempotente', label: 'Reprocessamento seguro sem duplicatas' },
        { value: 'Docker Host', label: 'Em operação contínua no servidor Linux' },
      ],
      en: [
        { value: '9 Migrations', label: 'Dual Flyway scripts (PG & SQLite)' },
        { value: 'Idempotent', label: 'Safe re-sync with zero duplicates' },
        { value: 'Self-Hosted', label: 'Dockerized service with Web UI' },
      ],
    },
  },
  {
    id: 'filepack-api-ecs',
    title: 'FilePack API ECS',
    featured: true,
    categories: ['backend-cloud', 'performance-cache'],
    repoUrl: 'https://github.com/JoseV-001/deploy-de-aplicacoes-na-aws-com-ecs-fargate',
    tags: ['Java', 'Spring Boot', 'AWS ECS Fargate', 'CloudFormation', 'k6'],
    categoryLabel: {
      pt: 'Cloud Architecture & AWS IaC',
      en: 'Cloud Architecture & AWS IaC',
    },
    highlight: {
      pt: 'ECS Fargate Multi-AZ • CloudFormation IaC • Step Scaling CPU • k6 Load Tests',
      en: 'Multi-AZ ECS Fargate • CloudFormation IaC • CPU Step Scaling • k6 Load Tests',
    },
    summary: {
      pt: 'API cloud-native de empacotamento ZIP com criptografia AES provisionada via AWS CloudFormation IaC, distribuição Multi-AZ, Step Scaling automático por CPU, CloudWatch e testes de carga com Grafana k6.',
      en: 'Cloud-native Spring Boot multipart API compressing files into AES-encrypted ZIP archives on AWS ECS Fargate, provisioned via CloudFormation IaC with Multi-AZ ALB, CPU Step Scaling, CloudWatch, and k6 load testing.',
    },
    subtitle: {
      pt: 'Deploy Cloud-Native na AWS ECS Fargate com Auto Scaling e CloudFormation IaC',
      en: 'Cloud-Native AWS ECS Fargate Deployment with IaC & Auto Scaling',
    },
    problem: {
      pt: 'Processar uploads simultâneos e criptografia AES intensiva em CPU na nuvem mantendo alta disponibilidade, elasticidade automática sob picos de carga e provisionamento 100% reprodutível.',
      en: 'Handling concurrent multipart uploads and CPU-bound AES ZIP encryption in the cloud with high availability, automated elasticity under traffic spikes, and reproducible infrastructure.',
    },
    decisions: {
      pt: [
        'Empacotamento em streaming com criptografia AES no endpoint multipart POST /api/filepack sem persistir senhas do usuário no servidor.',
        'Infraestrutura declarativa em AWS CloudFormation separando repositório ECR (1-ecr.yml) e cluster/serviço ECS Fargate Multi-AZ (2-ecs.yml).',
        'Application Load Balancer com health checks em /api/filepack/hello e políticas de Step Scaling baseadas em métricas de CPU do CloudWatch.',
        'Validação de capacidade, throughput e elasticidade das réplicas usando scripts de teste de carga em Grafana k6.',
      ],
      en: [
        'Stateless multipart compression and AES encryption via POST /api/filepack ensuring user passwords are never stored on disk.',
        'Declarative Infrastructure as Code via AWS CloudFormation templates split across ECR registry provisioning and Multi-AZ ECS Fargate orchestration.',
        'Application Load Balancer routing with health probes and CloudWatch-backed CPU Step Scaling policies.',
        'Load-tested elasticity and tail latency verification under concurrent upload bursts with Grafana k6.',
      ],
    },
    diagram: [
      { title: 'Grafana k6', sub: 'Load Generator' },
      { title: 'AWS ALB', sub: 'Multi-AZ Ingress' },
      { title: 'ECS Fargate', sub: 'Auto-Scaled Tasks' },
      { title: 'FilePack API', sub: 'ZIP + AES Crypto' },
      { title: 'CloudWatch', sub: 'Step Scaling CPU' },
    ],
    metrics: {
      pt: [
        { value: 'AWS IaC', label: 'Templates CloudFormation ECR + ECS' },
        { value: 'Multi-AZ', label: 'Alta disponibilidade com ALB' },
        { value: 'AES ZIP', label: 'Processamento stateless sem salvar senhas' },
      ],
      en: [
        { value: 'AWS IaC', label: 'Modular CloudFormation templates' },
        { value: 'Multi-AZ', label: 'Load-balanced Fargate tasks' },
        { value: 'AES Crypto', label: 'Stateless ZIP encryption' },
      ],
    },
  },
  {
    id: 'fipe-search',
    title: 'Fipe Search',
    featured: false,
    categories: ['performance-cache'],
    repoUrl: 'https://github.com/JoseV-001/Fipe-Search',
    tags: ['Java', 'Spring Boot', 'Redis', 'PostgreSQL', 'Docker'],
    categoryLabel: {
      pt: 'Performance, Cache & Benchmark',
      en: 'Performance, Cache & Benchmarking',
    },
    highlight: {
      pt: '7.635 RPS & 0 erros (vs 1.038 falhas em Stampede) • Grafana k6 200 VUs',
      en: '7,635 RPS & 0 errors (vs 1,038 Stampede fails) • Grafana k6 200 VUs',
    },
    summary: {
      pt: 'Prova de conceito de consulta FIPE de alta performance testando estratégias contra Cache Stampede e Cache Warming com @Cacheable(sync=true) no Redis sob carga de 200 VUs com Grafana k6.',
      en: 'High-concurrency FIPE pricing PoC benchmarking TTL-induced Cache Stampede vs. Cache Warming and synchronized Redis lookups (@Cacheable sync=true) under 200 concurrent VUs in Grafana k6.',
    },
    subtitle: {
      pt: 'Benchmark de Cache Stampede vs. Cache Warming com Redis e Grafana k6',
      en: 'Benchmarking Cache Stampede vs. Cache Warming with Redis & Grafana k6',
    },
    problem: {
      pt: 'Demonstrar empiricamente como o vencimento simultâneo de chaves quentes em cache (Cache Stampede / Thundering Herd) sobrecarrega o PostgreSQL e derruba a disponibilidade de APIs sob alto tráfego.',
      en: 'Empirically demonstrating how simultaneous TTL expiration on hot cache keys (Cache Stampede) floods PostgreSQL with redundant queries and degrades API availability under high concurrency.',
    },
    decisions: {
      pt: [
        'Comparativo automatizado via script (run_poc.sh) em 3 cenários idênticos com 200 usuários virtuais por 20s no Grafana k6.',
        'Uso de @Cacheable(sync = true) no Spring Cache + RedisCacheConfiguration para serializar reconstruções concorrentes de chave expirada.',
        'Estratégia de Cache Warming pré-carregando o catálogo FIPE no Redis e eliminando rajadas de Cache MISS (queda de 1.191 misses e 1.038 erros para 0 erros e 152.810 requisições em 20s).',
      ],
      en: [
        'Automated 3-scenario benchmark harness (run_poc.sh) running 200 virtual users for 20 seconds in Grafana k6.',
        'Leveraged Spring Cache @Cacheable(sync = true) and custom RedisCacheConfiguration to prevent concurrent stampede threads from hitting PostgreSQL.',
        'Implemented Cache Warming strategy raising throughput from 5,313 RPS (1,038 errors) to 7,635 RPS (152,810 requests, 0 errors).',
      ],
    },
    diagram: [
      { title: 'k6 (200 VUs)', sub: 'Load Stress Test' },
      { title: 'FipeController', sub: '/fipe/{modelo}/{ano}' },
      { title: 'Redis Cache', sub: 'sync=true + Warming' },
      { title: 'PostgreSQL', sub: 'Shielded DB Layer' },
    ],
    metrics: {
      pt: [
        { value: '7.635 RPS', label: '+43% vazão no cenário Warming' },
        { value: '0 Erros', label: 'Contra 1.038 timeouts em Stampede' },
        { value: '57,09 ms', label: 'Latência p95 sob 200 VUs simultâneos' },
      ],
      en: [
        { value: '7,635 RPS', label: '152,810 requests in 20s window' },
        { value: '0 Errors', label: 'Down from 1,038 Stampede failures' },
        { value: '57.09 ms', label: 'p95 latency under 200 concurrent VUs' },
      ],
    },
  },
  {
    id: 'dscommerce',
    title: 'DSCommerce',
    featured: false,
    categories: ['backend-cloud'],
    repoUrl: 'https://github.com/JoseV-001/dscommerce',
    tags: ['Java', 'Spring Boot', 'Spring Security', 'OAuth2/JWT'],
    categoryLabel: {
      pt: 'Backend REST & Segurança',
      en: 'Backend REST & Security',
    },
    highlight: {
      pt: 'RBAC (Client vs Admin) • Custom OAuth2 Password Grant + JWT • JUnit & Mockito',
      en: 'RBAC (Client vs Admin) • Custom OAuth2 Password Grant + JWT • JUnit & Mockito',
    },
    summary: {
      pt: 'API RESTful de e-commerce em camadas cobrindo catálogo paginado, ciclo de vida de pedidos com validação de propriedade, Bean Validation, tratamento global de exceções e Authorization Server OAuth2/JWT.',
      en: 'Layered RESTful e-commerce API featuring paginated product catalog search, ownership-validated orders, Bean Validation, global exception handlers, and a custom OAuth2/JWT Authorization Server.',
    },
    subtitle: {
      pt: 'API RESTful de E-Commerce com Arquitetura em Camadas e Segurança OAuth2/JWT',
      en: 'Layered RESTful E-Commerce API with OAuth2/JWT Authorization',
    },
    problem: {
      pt: 'Estruturar um backend transacional de comércio eletrônico com controle rígido de acesso por perfil (ROLE_CLIENT vs ROLE_ADMIN), isolamento de DTOs e respostas padronizadas de erro.',
      en: 'Structuring a transactional e-commerce backend enforcing strict role-based access control (ROLE_CLIENT vs ROLE_ADMIN), DTO isolation, and consistent validation error contracts.',
    },
    decisions: {
      pt: [
        'Separação estrita entre Entities JPA e DTOs com Bean Validation e mapeamento global via @ControllerAdvice (403/404/422).',
        'Resource Server e Authorization Server Spring Security OAuth2 com emissão de tokens JWT e validação de propriedade em pedidos (AuthService.validateSelfOrAdmin).',
        'Cobertura de testes automatizados com JUnit, Mockito, Spring Security Test e banco em memória H2.',
      ],
      en: [
        'Strict separation between JPA entities and validated DTOs paired with @ControllerAdvice global error handlers (403/404/422).',
        'Spring Security OAuth2 Authorization & Resource Server generating JWT tokens with resource-ownership guards on customer orders.',
        'Unit and security integration test coverage using JUnit, Mockito, and H2.',
      ],
    },
    diagram: [
      { title: 'REST Controllers', sub: 'Products & Orders' },
      { title: 'OAuth2 / JWT', sub: 'RBAC Security' },
      { title: 'Services', sub: 'Ownership & Rules' },
      { title: 'JPA / PostgreSQL', sub: 'JPQL & Projections' },
    ],
    metrics: {
      pt: [
        { value: 'OAuth2 + JWT', label: 'Autenticação stateless e RBAC' },
        { value: 'N-Tier', label: 'Controllers, Services, Repos & DTOs' },
      ],
      en: [
        { value: 'OAuth2 + JWT', label: 'Stateless token auth & RBAC' },
        { value: 'N-Tier', label: 'Clean separation of domain & DTOs' },
      ],
    },
  },
  {
    id: 'workshop',
    title: 'Workshop',
    featured: false,
    categories: ['backend-cloud'],
    repoUrl: 'https://github.com/JoseV-001/workshop',
    tags: ['Java', 'Spring Boot', 'JPA/Hibernate', 'PostgreSQL'],
    categoryLabel: {
      pt: 'Domínio Relacional & Spring',
      en: 'Relational Domain & Spring',
    },
    highlight: {
      pt: 'Modelo relacional completo • Perfis Test (H2) & Prod (PostgreSQL)',
      en: 'Rich relational domain • Test (H2) & Prod (PostgreSQL) profiles',
    },
    summary: {
      pt: 'Aplicação de serviços web REST em camadas com JPA/Hibernate modelando usuários, pedidos, itens com chave composta, categorias e pagamentos com PostgreSQL e perfis de teste.',
      en: 'Spring Boot REST web services application modeling users, orders, composite-key order items, categories, and payments with JPA/Hibernate, custom exception handling, and multi-environment profiles.',
    },
    subtitle: {
      pt: 'Serviços Web REST com Modelagem Relacional Avançada em JPA/Hibernate',
      en: 'REST Web Services with Rich Relational JPA/Hibernate Modeling',
    },
    problem: {
      pt: 'Traduzir um modelo conceitual complexo (relacionamentos 1:1, 1:N, N:N e entidades associativas com chave composta) em uma API REST limpa, portável entre ambiente de testes e PostgreSQL.',
      en: 'Translating a rich relational domain model (1:1, 1:N, N:N, and composite-key join entities) into a clean REST API portable across in-memory test and PostgreSQL environments.',
    },
    decisions: {
      pt: [
        'Mapeamento ORM completo com chaves compostas (@EmbeddedId) em OrderItem e controle de serialização JSON sem recursão infinita.',
        'Camada dedicada de tratamento de exceções (ResourceNotFoundException / DatabaseException) mapeada para códigos HTTP semânticos.',
        'Configuração por perfis Spring (test com seeding automático em H2 e dev/prod apontando para PostgreSQL).',
      ],
      en: [
        'Complete ORM mapping including composite keys (@EmbeddedId) for order items and cycle-free JSON serialization.',
        'Dedicated exception hierarchy mapping domain/integrity errors cleanly to semantic HTTP status codes.',
        'Environment-driven Spring profiles separating H2 test seeding from PostgreSQL persistence.',
      ],
    },
    diagram: [
      { title: 'REST Resources', sub: 'Users / Orders / Products' },
      { title: 'Service Layer', sub: 'Business & Exceptions' },
      { title: 'JPA / Hibernate', sub: 'ORM & Associations' },
      { title: 'H2 / PostgreSQL', sub: 'Spring Profiles' },
    ],
    metrics: {
      pt: [
        { value: 'ORM Completo', label: 'Associações 1:1, 1:N e N:N' },
        { value: 'Multi-Perfil', label: 'H2 em testes & PostgreSQL em prod' },
      ],
      en: [
        { value: 'Full ORM', label: '1:1, 1:N and composite N:N mappings' },
        { value: 'Multi-Profile', label: 'H2 testing & PostgreSQL runtime' },
      ],
    },
  },
];

export const STACK_CATEGORIES = [
  {
    id: 'backend',
    title: { pt: 'Backend & APIs', en: 'Backend & APIs' },
    items: [
      'Java & Spring Boot',
      'Spring Security, OAuth2 & JWT',
      'Spring Data JPA / Hibernate',
      'Spring Batch & Scheduling',
      'Python & FastAPI',
      'APIs RESTful & OpenAPI',
    ],
  },
  {
    id: 'data',
    title: { pt: 'Bancos & Cache', en: 'Databases & Cache' },
    items: [
      'PostgreSQL & MySQL',
      'Redis (Cache Warming & Stampede)',
      'Flyway Migrations',
      'SQLite (Standalone / WAL)',
      'MongoDB',
      'Modelagem Relacional & JPQL',
    ],
  },
  {
    id: 'frontend',
    title: { pt: 'Frontend', en: 'Frontend' },
    items: [
      'Next.js & React',
      'TypeScript & JavaScript',
      'Tailwind CSS & Framer Motion',
      'HTML5 Semântico & CSS3',
      'Visualização de Dados SVG',
      'Integração REST & Consumo Assíncrono',
    ],
  },
  {
    id: 'devops',
    title: { pt: 'Containers, Cloud & Testes', en: 'Containers, Cloud & Testing' },
    items: [
      'Docker, Compose & Linux Server',
      'AWS ECS Fargate, ALB & CloudWatch',
      'IaC com AWS CloudFormation',
      'Testes de Carga com Grafana k6',
      'JUnit, Mockito & Pytest',
      'Git, GitHub Actions CI & Ruff',
    ],
  },
];
