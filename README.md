# José Victor — Backend Developer Portfolio

🔗 **GitHub Pages (Live):** [https://josev-001.github.io/josev001-portfolio/](https://josev-001.github.io/josev001-portfolio/)

Portfólio pessoal de **José Victor**, desenvolvido em **HTML5, CSS3 e JavaScript puro (Vanilla JS)** para deploy direto no **GitHub Pages**, sem etapa de build ou dependências externas pesadas.

O foco do portfólio é apresentar projetos reais de **engenharia backend com Java & Spring Boot**, integração com **microsserviços de IA (Python / FastAPI)**, **bancos relacionais e cache distribuído (PostgreSQL & Redis)**, operação self-hosted com **Docker & Linux** e infraestrutura cloud na **AWS**.

---

## ✨ Destaques Técnicos da Interface

- **Identidade Visual Dark Violet / Neon Purple:** Superfícies em *glassmorphism* (`backdrop-filter: blur`), grade sutil e tipografia técnica (`Plus Jakarta Sans`, `Inter` e `JetBrains Mono`).
- **Seletor Instantâneo de Idioma (`PT-BR` / `EN`):** Tradução dinâmica completa da página, inspetor de APIs, cards de projetos e modais sem recarregamento.
- **Interactive API & Architecture Preview:** Simulador HTTP no Hero exibindo contratos reais dos projetos (`InvestPortfolio`, `TradingAgents Homelab` e `Study Sync`) com fluxo arquitetural passo a passo.
- **Vitrine com Filtros + Modal de Arquitetura:** Classificação por domínio (`Full-Stack & IA`, `Backend & Cloud`, `Performance & Cache`) e modal detalhando o problema resolvido, decisões de engenharia e diagrama de fluxo para cada sistema:
  - **InvestPortfolio** (`invest-portfolio`)
  - **TradingAgents Homelab** (`tradingagents-homelab`)
  - **Study Sync** (`study-sync`)
  - **FilePack API ECS** (`deploy-de-aplicacoes-na-aws-com-ecs-fargate`)
  - **Fipe Search** (`Fipe-Search`)
  - **DSCommerce** (`dscommerce`)
  - **Workshop** (`workshop`)
- **Contato Rápido:** Cópia instantânea de e-mail com feedback visual e links diretos para GitHub e LinkedIn.

---

## 📂 Estrutura do Repositório

```text
josev001-portfolio/
├── .nojekyll               # Garante entrega estática direta no GitHub Pages
├── .gitignore
├── index.html              # Estrutura semântica SPA (Hero, Bento Grid, Projetos, Stack, Contato & Modal)
├── css/
│   └── style.css           # Design system Dark Violet, Glassmorphism, Grid responsivo e Modal
├── js/
│   ├── i18n.js             # Dicionário completo PT-BR / EN
│   ├── data.js             # Contratos da API Preview e dados arquiteturais dos 7 projetos
│   └── main.js             # Controle de idioma, filtros, simulador HTTP, modal e clipboard
├── img/
│   ├── logo.png            # Favicon
│   └── perfil.png          # Foto de perfil
└── README.md               # Documentação do repositório
```

---

## 🚀 Visualização Local

Por usar exclusivamente HTML, CSS e Vanilla JS, basta abrir com qualquer servidor HTTP estático:

```bash
git clone https://github.com/JoseV-001/josev001-portfolio.git
cd josev001-portfolio
python -m http.server 5500
```

Depois acesse `http://localhost:5500`.
