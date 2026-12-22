export type Lang = 'pt' | 'en';

export type DiagramId =
  | 'order-audit-lab'
  | 'henning'
  | 'surucucu'
  | 'enterprise-exchange'
  | 'enterprise-reconciliation';

export interface ProjectLink {
  label: string;
  url: string;
  kind: 'github' | 'pypi' | 'case' | 'external';
}

export interface ProjectItem {
  id: string;
  category: 'flagship' | 'enterprise';
  title: string;
  subtitle: string;
  badge: string;
  summary: string;
  problem: string;
  solution: string;
  decisions: string[];
  outcomes: string[];
  stack: string[];
  image?: string;
  gallery?: { src: string; caption: string }[];
  diagram?: DiagramId;
  iconOverlay?: string;
  links: ProjectLink[];
  visibilityNote?: string;
}

export interface ServiceItem {
  icon: 'bot' | 'layers' | 'workflow';
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  highlights: string[];
}

export interface StackGroup {
  title: string;
  items: string[];
}

export interface PortfolioContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    services: string;
    projects: string;
    enterprise: string;
    experience: string;
    contact: string;
    cta: string;
  };
  hero: {
    status: string;
    greeting: string;
    name: string;
    role: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    stats: { value: string; label: string }[];
  };
  servicesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ServiceItem[];
  };
  projectsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewCase: string;
    items: ProjectItem[];
  };
  enterpriseSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ndaBadge: string;
    items: ProjectItem[];
  };
  modal: {
    problem: string;
    solution: string;
    decisions: string;
    outcomes: string;
    stack: string;
    close: string;
    galleryLabel: string;
  };
  experienceSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ExperienceItem[];
    educationTitle: string;
    education: { degree: string; school: string; period: string };
    certTitle: string;
    certs: { name: string; issuer: string; url: string }[];
    stackTitle: string;
    stackGroups: StackGroup[];
  };
  contactSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    location: string;
    availability: string;
    copyEmail: string;
    copied: string;
    whatsappCta: string;
    emailCta: string;
    footerNote: string;
  };
}

export const SOCIAL_LINKS = {
  email: 'henningerik2@gmail.com',
  whatsapp: 'https://wa.me/5541985262645',
  linkedin: 'https://linkedin.com/in/erik-henning',
  github: 'https://github.com/ErikHenning927',
};

export const CONTENT: Record<Lang, PortfolioContent> = {
  pt: {
    meta: {
      title: 'Erik Henning — Engenheiro de IA Sênior & Full Stack',
      description:
        'Portfólio de Erik Henning — Engenheiro de IA Sênior & Full Stack (~10 anos). Agentes de IA em produção, guardrails, FinOps, SaaS multi-tenant, RAG, IA multimodal e integrações ERP/e-commerce.',
    },
    nav: {
      services: 'Serviços',
      projects: 'Projetos',
      enterprise: 'Cases B2B',
      experience: 'Trajetória',
      contact: 'Contato',
      cta: 'Falar sobre projeto',
    },
    hero: {
      status: 'Disponível para freelance, consultoria e projetos remotos (BR & Global)',
      greeting: 'Erik Henning',
      name: 'Engenharia de IA & Full Stack para produção.',
      role: 'Senior AI Systems & Full Stack Engineer · Python · Node/NestJS · React/Next.js',
      headline:
        'Construo agentes de IA auditáveis, produtos SaaS multi-tenant e integrações críticas de e-commerce/ERP — do protótipo à produção com controle de custo e segurança.',
      subheadline:
        '~10 anos em tecnologia unindo engenharia de dados, microsserviços distribuídos e orquestração moderna de LLMs (LangGraph, MCP, Computer Use, RAG e IA multimodal).',
      primaryCta: 'Explorar Projetos Flagship',
      secondaryCta: 'Solicitar Escopo / Contato',
      stats: [
        { value: '~10 anos', label: 'Engenharia de Software & Dados' },
        { value: 'Produção', label: 'Agentes, RAG, MCP & Multimodal' },
        { value: 'Full Stack', label: 'FastAPI · NestJS · React 19 / Next.js' },
        { value: 'Enterprise', label: 'SAP · VTEX · Kafka · PostgreSQL RLS' },
      ],
    },
    servicesSection: {
      eyebrow: 'Como posso ajudar',
      title: 'Escopos contratáveis de alto impacto',
      subtitle:
        'Atuação direta de ponta a ponta — da definição de arquitetura e ADRs até a entrega containerizada, testável e observável.',
      items: [
        {
          icon: 'bot',
          title: 'Agentes de IA & Automação Segura',
          tagline: 'Guardrails, FinOps & Human-in-the-Loop',
          description:
            'Automação inteligente de backoffice, conciliação financeira, auditoria multimodal (vídeo/áudio/imagem/texto) e Computer Use híbrido — sem alucinação matemática nem custos descontrolados de LLM.',
          deliverables: [
            'Fast-Path determinístico + Fallback visual/LLM',
            'Aritmética exata em código & saídas tipadas (Pydantic)',
            'Defesa em profundidade (read-only) & telemetria FinOps',
            'Fila de revisão humana (HITL) com evidência rastreável',
          ],
        },
        {
          icon: 'layers',
          title: 'SaaS Full Stack + IA Multi-Tenant',
          tagline: 'Do MVP técnico à arquitetura escalável',
          description:
            'Aplicações web completas combinando backends assíncronos rápidos (FastAPI / NestJS), frontends modernos (React 19 / Next.js) e isolamento rigoroso por cliente desde o banco de dados.',
          deliverables: [
            'PostgreSQL FORCE ROW LEVEL SECURITY + Cofre KMS',
            'RAG & memória compartilhada com pgvector / Qdrant',
            'Servidores e conectores MCP (Model Context Protocol)',
            'Generative UI, streaming SSE e exportação PDF/XLSX',
          ],
        },
        {
          icon: 'workflow',
          title: 'Integrações ERP, E-commerce & Dados',
          tagline: 'Eventos em tempo real & copilotos analíticos',
          description:
            'Conexão resiliente entre ERPs (SAP), plataformas de e-commerce (VTEX, Mercado Livre, Shopee), CRMs (Zendesk) e pipelines analíticos que transformam dados operacionais em decisões.',
          deliverables: [
            'Webhooks de alto volume com filas (Kafka / BullMQ / Postgres)',
            'Pipelines ETL/ELT, CDC (Debezium) e Star Schema',
            'Text-to-SQL seguro sobre views de conciliação financeira',
            'Observabilidade com OpenTelemetry, Prometheus e Grafana',
          ],
        },
      ],
    },
    projectsSection: {
      eyebrow: 'Vitrine Pública & Arquitetura',
      title: 'Projetos Flagship',
      subtitle:
        'Clique em qualquer projeto para abrir o case study completo com decisões de arquitetura (ADRs), diagramas, screenshots reais e links.',
      viewCase: 'Ver Case Study',
      items: [
        {
          id: 'order-audit-lab',
          category: 'flagship',
          title: 'Order Audit Lab',
          subtitle: 'Conciliação Financeira Read-Only · Hybrid Computer Use',
          badge: 'FinOps & Guardrails',
          summary:
            'Benchmark arquitetural que combina Playwright Fast-Path ($0 / ~300 ms) com fallback visual Computer Use diante de quebra de DOM (V1 → V2) em ERP legado, mantendo toda matemática em centavos no Python.',
          problem:
            'Empresas querem automatizar conciliação em ERPs legados sem API, mas sofrem com três riscos: seletores frágeis que quebram em qualquer atualização de layout, custo alto/latência de agentes visuais puros e risco de alucinação ou clique acidental em botões destrutivos.',
          solution:
            'Orquestrador híbrido com Circuit Breaker: tenta sempre o Fast-Path determinístico a custo $0; ao detectar mutação de layout (V2), abre o breaker e aciona o coletor visual (OpenAI Responses API) dentro de um Chromium sandbox via CDP, mantendo 100% do cálculo monetário em centavos inteiros no Python.',
          decisions: [
            'ADR-01: Separação estrita entre Percepção (LLM extrai texto visível) e Cálculo (Python `Decimal → int` em centavos).',
            'ADR-02: "Sem evidência, sem alerta" — pedidos ausentes ou duplicados viram `inconclusive` para revisão humana.',
            'ADR-03: Read-Only Defense-in-Depth em 3 camadas (Prompt + Abort de rede/filtro de clique DOM + HTTP 403 no ERP).',
            'ADR-04: Hybrid Circuit Breaker + telemetria FinOps de acurácia, latência (avg/p95) e custo USD por pedido.',
            'ADR-05: Sandbox Chromium containerizado isolado via Chrome DevTools Protocol (CDP :9222).',
          ],
          outcomes: [
            'Custo $0.00 e latência sub-segundo quando o DOM está estável (V1).',
            'Resiliência automática sob quebra de layout (V2) com alerta operacional para manutenção de seletores.',
            'Zero mutações possíveis no ERP graças ao bloqueio em 3 camadas + screenshots de evidência na Review Queue.',
          ],
          stack: [
            'Python / FastAPI',
            'OpenAI Responses API',
            'Computer Use',
            'Playwright CDP',
            'React 19',
            'Tailwind v4',
            'Docker',
          ],
          diagram: 'order-audit-lab',
          links: [
            {
              label: 'GitHub',
              url: 'https://github.com/ErikHenning927/order-audit-lab',
              kind: 'github',
            },
          ],
          visibilityNote: 'Repositório público pronto — link ativado ao concluir o push no GitHub.',
        },
        {
          id: 'catalog-reel-qa',
          category: 'flagship',
          title: 'Catalog Reel QA',
          subtitle: 'Auditoria Multimodal de Anúncios (Vídeo, Áudio & Texto)',
          badge: 'IA Multimodal · Live Demo',
          summary:
            'Plataforma local/Docker que audita comerciais de e-commerce cruzando quadros de vídeo, narração e descrição escrita contra a ficha técnica oficial — destacando divergências com timestamps exatos e revisão humana.',
          problem:
            'No e-commerce, um único anúncio de vídeo com voltagem, capacidade ou número de portas errado gera devoluções caras, reclamações e risco jurídico. Revisar manualmente cada frame, locução e texto não escala.',
          solution:
            'Pipeline multimodal independente que lê vídeo (`video_read` via OpenAI Responses API + PyAV), analisa a descrição em português com regras locais sem re-chamar o modelo e exibe evidências sincronizadas no player com lupa 2.5x e aprovação individual por achado.',
          decisions: [
            'Análise de vídeo e texto desacopladas: editar a descrição re-compara localmente sem custo adicional de LLM.',
            'Modo Demo 100% offline com 8 comerciais reais/sintéticos e SQLite persistente — dispensa API key para avaliação.',
            'Validação estrita com PyAV (SHA-256, máx. 15 MiB / 30s) e remoção remota automática do arquivo na OpenAI (`finally`).',
            'Schema JSON estrito + Pydantic garantindo timestamps finitos `0 ≤ início < fim ≤ duração` ou `insufficient_evidence`.',
          ],
          outcomes: [
            'Detecta 6 divergências simultâneas (ex.: Air Fryer 220V/4L com erros em etiqueta, locução e descrição).',
            'Zero alucinação de evidência: ausência de prova gera estado explícito de evidência insuficiente.',
            'Subida com 1 comando (`docker compose up -d --build --wait`) com UI, API e suíte de avaliação incluídas.',
          ],
          stack: [
            'Python / FastAPI',
            'OpenAI video_read',
            'PyAV',
            'SQLite',
            'React',
            'Docker Compose',
            'pytest',
          ],
          image: '/images/catalog-reel-01.png',
          gallery: [
            {
              src: '/images/catalog-reel-01.png',
              caption: 'Clipe 01 (Air Fryer): 6 divergências detectadas entre descrição, etiqueta visual e narração.',
            },
            {
              src: '/images/catalog-reel-03.png',
              caption: 'Clipe 03 (Geladeira French Door): contagem de portas, capacidade e revisão HITL individual.',
            },
          ],
          links: [
            {
              label: 'GitHub',
              url: 'https://github.com/ErikHenning927/ai-video-audit',
              kind: 'github',
            },
          ],
        },
        {
          id: 'henning-workspace',
          category: 'flagship',
          title: 'Henning — Neural AI Workspace',
          subtitle: 'SaaS Multi-Tenant de IA para Operações de E-commerce',
          badge: 'RLS + KMS + MCP',
          summary:
            'Plataforma SaaS multi-tenant combinando modelos de raciocínio via Responses API, memória compartilhada em grafo neural (`pgvector`), MCP Hub extensível e Generative UI com segurança em nível de banco.',
          problem:
            'Produtos de IA para B2B frequentemente falham em segurança multi-tenant: chaves de API guardadas em texto puro, isolamento apenas no código da aplicação e agentes sem memória compartilhada ou ferramentas auditáveis.',
          solution:
            'Arquitetura multi-tenant desenhada desde a fundação com `FORCE ROW LEVEL SECURITY` no PostgreSQL, cofre KMS `AES-256-GCM` derivado via `HKDF-SHA256` por lojista, MCP Hub plugável (Email, Telegram, Web Reader e conectores VTEX/Mercado Livre/Shopee) e Generative UI (gráficos, tabelas e exportação PDF/XLSX/CSV).',
          decisions: [
            'Isolamento real no banco de dados via PostgreSQL `FORCE ROW LEVEL SECURITY` por `tenant_id`.',
            'Criptografia envelope por lojista com KMS `AES-256-GCM` e derivação `HKDF-SHA256`.',
            'Cérebro compartilhado em `pgvector` visualizado em grafo neural orgânico (`react-force-graph-2d`).',
            'Streaming nativo de raciocínio + cards de aprovação humana (HITL) antes de ações sensíveis.',
          ],
          outcomes: [
            'Base SaaS reutilizável para clientes B2B que exigem governança de dados e extensibilidade via MCP.',
            'Interface de alta densidade com tabelas `@tanstack/react-table`, gráficos `Recharts` e exportação instantânea.',
          ],
          stack: [
            'React 19',
            'TypeScript',
            'Tailwind v4',
            'FastAPI Async',
            'PostgreSQL + pgvector',
            'FORCE RLS / KMS',
            'Redis Pub/Sub',
            'MCP',
          ],
          diagram: 'henning',
          links: [
            {
              label: 'GitHub',
              url: 'https://github.com/ErikHenning927/henning',
              kind: 'github',
            },
          ],
          visibilityNote: 'Repositório público pronto — link ativado ao concluir o push no GitHub.',
        },
        {
          id: 'ai-dataops-copilot',
          category: 'flagship',
          title: 'AI DataOps Copilot',
          subtitle: 'Engenharia de Dados em Tempo Real + Agentes LangGraph',
          badge: 'Streaming & DataOps',
          summary:
            'Plataforma que integra CDC (Debezium), streaming Apache Kafka, analytics ClickHouse, séries temporais TimescaleDB e busca vetorial Qdrant com orquestração de agentes LangGraph e observabilidade completa.',
          problem:
            'Times de dados e operações precisam correlacionar eventos em tempo real, métricas analíticas e documentação operacional sem depender de dezenas de queries manuais durante incidentes.',
          solution:
            'Arquitetura orientada a eventos unificando pipeline analítico moderno (TimescaleDB → Debezium CDC → Kafka → ClickHouse) com agentes de estado no LangGraph expostos via FastAPI, apoiados por Qdrant, Redis e stack de observabilidade Prometheus/Loki/Grafana.',
          decisions: [
            'Captura de mudanças sem polling pesado usando Debezium CDC sobre TimescaleDB.',
            'Separação de carga: OLTP/tempo real no TimescaleDB, OLAP de alto volume no ClickHouse e semântica no Qdrant.',
            'Workflows explícitos de estado com LangGraph garantindo previsibilidade em investigações multi-etapa.',
          ],
          outcomes: [
            'Demonstração ponta a ponta unindo Engenharia de Dados clássica e Engenharia de IA moderna.',
            'Observabilidade unificada de métricas, logs e dashboards via Prometheus, Loki e Grafana.',
          ],
          stack: [
            'LangGraph',
            'FastAPI',
            'Apache Kafka',
            'Debezium CDC',
            'ClickHouse',
            'TimescaleDB',
            'Qdrant',
            'Grafana / Loki',
          ],
          image: '/images/ai_engineering.png',
          links: [
            {
              label: 'GitHub',
              url: 'https://github.com/ErikHenning927/ai_engineering',
              kind: 'github',
            },
          ],
        },
        {
          id: 'surucucu-ecosystem',
          category: 'flagship',
          title: 'Surucucu Ecosystem',
          subtitle: 'Assistente Multi-Agente (App) + Cockpit Linux no PyPI (Monitor)',
          badge: 'Produto Publicado · PyPI',
          summary:
            'Dois produtos complementares: `surucucu-monitor`, HUD nativo Linux em GTK3 publicado no PyPI para VRAM/Docker/Portas, e `surucucu-app`, plataforma multi-agente pessoal com LangGraph, fila ACID no Postgres, MCP, voz Realtime e OpenTelemetry.',
          problem:
            'Engenheiros que rodam stacks locais de IA/Docker sofrem com OOM inesperado de GPU e portas travadas — e assistentes pessoais comuns esquecem contexto, não integram finanças/agenda/documentos nem oferecem observabilidade real.',
          solution:
            'Monitor: cockpit flutuante glassmorphic `<0.5%` CPU com alerta preditivo de VRAM, streaming Docker e CLI `--ports`/`--kill-port`. App: arquitetura limpa com `Core API`, `Brain Worker` (`AsyncPostgresSaver` + `SKIP LOCKED` + HITL), Bot Telegram (texto, áudio Whisper, OFX/PDF FTS) e painel Expo/React Native Web.',
          decisions: [
            'Fila ACID persistente diretamente no PostgreSQL (`SELECT FOR UPDATE SKIP LOCKED` + lease heartbeat) sem infra extra.',
            'HITL nativo do LangGraph (`interrupt()` / `Command(resume=...)`) para ações sensíveis.',
            'Observabilidade completa: OpenTelemetry + Tempo + Prometheus + Grafana + Langfuse.',
            'Distribuição real do Monitor via PyPI (`pip install surucucu`), instalador `curl` e CLI global.',
          ],
          outcomes: [
            'Produto de developer tooling publicado e instalável no Linux em segundos.',
            'Sistema pessoal multi-agente completo rodando de ponta a ponta com voz, documentos e telemetria.',
          ],
          stack: [
            'LangGraph 1.x',
            'FastAPI',
            'PostgreSQL FTS',
            'MCP',
            'OpenAI Realtime',
            'OpenTelemetry',
            'GTK3 / Cairo',
            'PyPI',
          ],
          diagram: 'surucucu',
          iconOverlay: '/images/surucucu-monitor-icon.svg',
          links: [
            {
              label: 'Monitor (GitHub)',
              url: 'https://github.com/ErikHenning927/surucucu-monitor',
              kind: 'github',
            },
            {
              label: 'PyPI: surucucu',
              url: 'https://pypi.org/project/surucucu/',
              kind: 'pypi',
            },
            {
              label: 'App (GitHub)',
              url: 'https://github.com/ErikHenning927/surucucu-app',
              kind: 'github',
            },
          ],
          visibilityNote:
            'surucucu-monitor é público e está no PyPI; surucucu-app está em etapa final de sanitização para abertura pública.',
        },
      ],
    },
    enterpriseSection: {
      eyebrow: 'Experiência Corporativa (NDA-Safe)',
      title: 'Arquiteturas Enterprise em Produção',
      subtitle:
        'Case studies arquiteturais anonimizados derivados de sistemas reais B2B e pós-venda em larga escala. Código-fonte mantido privado por NDA/PI.',
      ndaBadge: 'Arquitetura Anonimizada · Código Privado',
      items: [
        {
          id: 'enterprise-exchange',
          category: 'enterprise',
          title: 'Motor Omnichannel de Troca Inteligente & RAG',
          subtitle: 'Pós-Venda em Larga Escala · Kafka + Qdrant + ERP + CRM',
          badge: 'Enterprise · NDA-Safe',
          summary:
            'Arquitetura orientada a eventos que intercepta Ordens de Serviço via webhook, sugere produtos equivalentes com IA (RAG + estoque real no ERP), sincroniza CRM (Zendesk) e envia Magic Link via WhatsApp para decisão do consumidor.',
          problem:
            'Processos de troca em pós-venda de eletrodomésticos dependiam de análise manual de especificações técnicas (litragem, potência, voltagem), checagem de estoque em ERP e múltiplas trocas de mensagens no SAC.',
          solution:
            'Ecossistema em 3 camadas: (1) Backend orquestrador NestJS consumindo eventos Apache Kafka, validando saldo real no ERP e sincronizando status/campos customizados no Zendesk CRM; (2) Microsserviço FastAPI + Qdrant RAG que encontra similares técnicos e gera justificativas persuasivas via LLM; (3) Portal Next.js via Magic Link no WhatsApp e painel administrativo de negociação.',
          decisions: [
            'Mensageria assíncrona com Kafka desacoplando ingestão de webhooks, recomendação RAG e atualização de CRM.',
            'Regras de negócio determinísticas de prazo/saldo/PF-PJ combinadas com recomendação vetorial de atributos técnicos.',
            'Transbordo automático para fila humana do BackOffice em caso de recusa ou falha de disparo WhatsApp.',
          ],
          outcomes: [
            'Redução drástica do tempo operacional de análise e emissão de propostas de troca.',
            'Rastreabilidade ponta a ponta entre OS, estoque real no ERP, ticket CRM e decisão do cliente.',
          ],
          stack: [
            'NestJS / Node.js',
            'Apache Kafka',
            'FastAPI / Python',
            'Qdrant (RAG)',
            'SQL Server',
            'Next.js',
            'Zendesk API',
            'WhatsApp / ERP',
          ],
          diagram: 'enterprise-exchange',
          links: [],
        },
        {
          id: 'enterprise-reconciliation',
          category: 'enterprise',
          title: 'Conciliação de E-commerce & Copiloto Text-to-SQL',
          subtitle: 'Plataforma B2B · Next.js 16 + NestJS + BullMQ + pgvector',
          badge: 'Enterprise · NDA-Safe',
          summary:
            'Monorepo de gestão comercial e financeira para sellers de marketplaces com ingestão de webhooks em tempo real (BullMQ), views SQL de repasse esperado x creditado e microsserviço RAG de schema para Text-to-SQL.',
          problem:
            'Lojistas vendendo em múltiplos marketplaces (VTEX, Mercado Livre) perdem visibilidade de margens reais devido a comissões parceladas (1x–12x), fretes, rebates e divergências entre valor esperado e repassado.',
          solution:
            'Aplicação composta por Frontend Next.js 16 (App Router + Server Actions), Backend NestJS/Fastify com views SQL analíticas (`calc_repasse_esperado`, matriz de taxas, fluxo por data de liberação), ingestor de webhooks em NestJS + BullMQ/Redis e microsserviço FastAPI + `pgvector` que vetoriza o schema para busca semântica de contexto e geração segura de consultas.',
          decisions: [
            'Cálculos financeiros consolidados em views SQL auditáveis (nunca inferidos livremente pelo LLM).',
            'Indexação semântica do catálogo de tabelas/regras de negócio em `pgvector` para grounding de Text-to-SQL.',
            'Ingestão desacoplada de webhooks de marketplaces com retry/backpressure via BullMQ e Redis.',
            'Autenticação segura com cookie `HTTP-only` e proteção de rotas no Next.js 16.',
          ],
          outcomes: [
            'Conciliação clara de repasses líquidos, taxas de parcelamento e fluxo de caixa por seller.',
            'Consultas comerciais/financeiras em linguagem natural ancoradas no schema real do banco.',
          ],
          stack: [
            'Next.js 16',
            'NestJS / Fastify',
            'BullMQ / Redis',
            'FastAPI / Python',
            'PostgreSQL + pgvector',
            'OpenAI Embeddings',
            'MCP Market Intel',
            'Docker Compose',
          ],
          diagram: 'enterprise-reconciliation',
          links: [],
        },
      ],
    },
    modal: {
      problem: 'Problema de Negócio',
      solution: 'Arquitetura & Solução',
      decisions: 'Decisões Técnicas Chave',
      outcomes: 'Impacto & Resultados',
      stack: 'Stack Tecnológica',
      close: 'Fechar',
      galleryLabel: 'Capturas reais da aplicação',
    },
    experienceSection: {
      eyebrow: 'Trajetória & Credenciais',
      title: 'Experiência comprovada em produção',
      subtitle:
        'Evolução consistente da análise e engenharia de dados até arquitetura Full Stack e Engenharia de IA aplicada a operações críticas.',
      items: [
        {
          period: 'Fev 2026 — Atual',
          role: 'Desenvolvedor Full Stack Sênior | Inteligência Artificial',
          company: 'Britânia Eletrodomésticos S.A. (Britânia / Philco)',
          location: 'Curitiba, PR',
          highlights: [
            'Soluções corporativas de automação com LLMs, agentes MCP (Model Context Protocol) e RAG integrados a processos críticos.',
            'Arquitetura de APIs REST em Python/FastAPI, aplicações Full Stack em NestJS/React e integrações em tempo real.',
          ],
        },
        {
          period: 'Fev 2024 — Mar 2026',
          role: 'Desenvolvedor Python Sênior',
          company: 'Britânia Eletrodomésticos S.A. (Britânia / Philco)',
          location: 'Curitiba, PR',
          highlights: [
            'Migração corporativa e integrações críticas envolvendo SAP Commerce, VTEX e ERPs internos.',
            'Microsserviços de alto desempenho para webhooks assíncronos em lote, pipelines Apache Airflow e Star Schema em SQL Server/PostgreSQL.',
          ],
        },
        {
          period: 'Dez 2022 — Jan 2024',
          role: 'Engenheiro de Dados / Desenvolvedor Python Sênior',
          company: 'Condor Super Center LTDA',
          location: 'Curitiba, PR',
          highlights: [
            'Extração e modelagem de grandes volumes comerciais/e-commerce (Python, Pandas, SQL) e dashboards executivos de vendas e ruptura.',
            'Microsserviços em Django + PostgreSQL sustentando fluxos operacionais de e-commerce e SAC.',
          ],
        },
        {
          period: 'Out 2020 — Dez 2022',
          role: 'Desenvolvedor Python & Integrações E-commerce',
          company: 'Consultoria / Desenvolvedor Autônomo',
          location: 'Remoto',
          highlights: [
            'Automações, webapps e sistemas de conciliação sob medida conectando VTEX, Shopify e ERPs para operações de e-commerce.',
          ],
        },
        {
          period: 'Set 2016 — Set 2020',
          role: 'Analista de Suporte Sênior & Analista de Dados',
          company: 'Leads2B · Multibr',
          location: 'Curitiba, PR',
          highlights: [
            'Diagnóstico de incidentes complexos, especificação técnica de produto e modelagem de dados em SQL Server e MySQL.',
          ],
        },
      ],
      educationTitle: 'Formação',
      education: {
        degree: 'Tecnólogo em Gestão da Tecnologia da Informação',
        school: 'Centro Universitário UniDombosco',
        period: '2016 — 2019',
      },
      certTitle: 'Certificações em Destaque',
      certs: [
        {
          name: 'Engenheiro de Dados (Santander Coders)',
          issuer: 'Ada Tech',
          url: 'https://github.com/ErikHenning927/certificados/blob/main/certificado_engdados.pdf',
        },
        {
          name: 'Agentes de IA com Google Gemini',
          issuer: 'Agents IA',
          url: 'https://github.com/ErikHenning927/certificados/blob/main/Agents%20Google%20Gemini.pdf',
        },
      ],
      stackTitle: 'Arsenal Técnico',
      stackGroups: [
        {
          title: 'IA, Agentes & Multimodal',
          items: [
            'LangGraph',
            'OpenAI Responses / Realtime',
            'Computer Use',
            'MCP',
            'RAG & Embeddings',
            'pgvector / Qdrant / Pinecone',
            'PydanticAI',
            'CrewAI',
          ],
        },
        {
          title: 'Backend & Arquitetura',
          items: [
            'Python (FastAPI, Django)',
            'Node.js (NestJS, Fastify)',
            'REST / SSE / WebSockets',
            'Event-Driven Architecture',
            'Multi-Tenant RLS',
            'KMS (AES-256-GCM)',
          ],
        },
        {
          title: 'Frontend & Mobile',
          items: [
            'React 19',
            'Next.js 16',
            'TypeScript',
            'Tailwind CSS v4',
            'Vite',
            'React Native / Expo',
          ],
        },
        {
          title: 'Dados, Cloud & Observabilidade',
          items: [
            'PostgreSQL / SQL Server',
            'Redis / BullMQ',
            'Apache Kafka / Debezium',
            'Apache Airflow',
            'ClickHouse / TimescaleDB',
            'Docker / GCP / AWS',
            'OpenTelemetry / Grafana',
            'SAP / VTEX / Zendesk',
          ],
        },
      ],
    },
    contactSection: {
      eyebrow: 'Vamos construir juntos',
      title: 'Tem um projeto de IA, SaaS ou integração crítica?',
      subtitle:
        'Atendo demandas freelance de escopo fechado, consultoria de arquitetura e contratos recorrentes — em português ou inglês.',
      location: 'Curitiba, PR — Brasil · Remoto Global',
      availability: 'Resposta rápida em até 24h úteis',
      copyEmail: 'Copiar e-mail',
      copied: 'E-mail copiado!',
      whatsappCta: 'Conversar no WhatsApp',
      emailCta: 'Enviar E-mail',
      footerNote: 'Erik Henning · Construído com React, TypeScript & Tailwind CSS.',
    },
  },
  en: {
    meta: {
      title: 'Erik Henning — Senior AI Systems & Full Stack Engineer',
      description:
        'Portfolio of Erik Henning — Senior AI Systems & Full Stack Engineer (~10 years). Production AI agents, guardrails, FinOps, multi-tenant SaaS, RAG, multimodal AI, and enterprise ERP/e-commerce integrations.',
    },
    nav: {
      services: 'Services',
      projects: 'Projects',
      enterprise: 'Enterprise Cases',
      experience: 'Experience',
      contact: 'Contact',
      cta: 'Discuss a project',
    },
    hero: {
      status: 'Available for freelance, architecture consulting & remote roles (Global)',
      greeting: 'Erik Henning',
      name: 'Production AI & Full Stack Engineering.',
      role: 'Senior AI Systems & Full Stack Engineer · Python · Node/NestJS · React/Next.js',
      headline:
        'I build auditable AI agents, multi-tenant SaaS platforms, and mission-critical ERP/e-commerce integrations — from architecture to production with strict cost and safety controls.',
      subheadline:
        '~10 years in tech bridging data engineering, distributed microservices, and modern LLM orchestration (LangGraph, MCP, Computer Use, RAG, and multimodal AI).',
      primaryCta: 'Explore Flagship Projects',
      secondaryCta: 'Request Scope / Contact',
      stats: [
        { value: '~10 yrs', label: 'Software & Data Engineering' },
        { value: 'Production', label: 'Agents, RAG, MCP & Multimodal' },
        { value: 'Full Stack', label: 'FastAPI · NestJS · React 19 / Next.js' },
        { value: 'Enterprise', label: 'SAP · VTEX · Kafka · PostgreSQL RLS' },
      ],
    },
    servicesSection: {
      eyebrow: 'How I can help',
      title: 'High-impact freelance & consulting scopes',
      subtitle:
        'Direct end-to-end execution — from architecture and ADRs to containerized, tested, and observable production delivery.',
      items: [
        {
          icon: 'bot',
          title: 'AI Agents & Safe Automation',
          tagline: 'Guardrails, FinOps & Human-in-the-Loop',
          description:
            'Intelligent back-office automation, financial reconciliation, multimodal QA (video/audio/image/text), and hybrid Computer Use — eliminating arithmetic hallucinations and runaway LLM bills.',
          deliverables: [
            'Deterministic Fast-Path + Visual/LLM Fallback',
            'Exact arithmetic in code & typed outputs (Pydantic)',
            'Read-only defense-in-depth & FinOps telemetry',
            'Human review queues (HITL) with traceable evidence',
          ],
        },
        {
          icon: 'layers',
          title: 'Multi-Tenant Full Stack + AI SaaS',
          tagline: 'From technical MVP to scalable architecture',
          description:
            'End-to-end web products combining fast async backends (FastAPI / NestJS), modern frontends (React 19 / Next.js), and database-enforced tenant isolation.',
          deliverables: [
            'PostgreSQL FORCE ROW LEVEL SECURITY + KMS Vault',
            'RAG & shared agent memory via pgvector / Qdrant',
            'Extensible MCP servers & connectors',
            'Generative UI, SSE streaming & PDF/XLSX exports',
          ],
        },
        {
          icon: 'workflow',
          title: 'ERP, E-commerce & Data Pipelines',
          tagline: 'Real-time events & analytical copilots',
          description:
            'Resilient integrations across ERPs (SAP), marketplaces (VTEX, Mercado Livre, Shopee), CRMs (Zendesk), and analytical data stacks that turn operational events into action.',
          deliverables: [
            'High-volume webhook ingestion (Kafka / BullMQ / Postgres)',
            'ETL/ELT pipelines, Debezium CDC & Star Schema modeling',
            'Grounded Text-to-SQL over financial reconciliation views',
            'OpenTelemetry, Prometheus, Loki & Grafana observability',
          ],
        },
      ],
    },
    projectsSection: {
      eyebrow: 'Public Showcase & Architecture',
      title: 'Flagship Projects',
      subtitle:
        'Click any project to open its full case study with architecture decision records (ADRs), diagrams, real screenshots, and links.',
      viewCase: 'View Case Study',
      items: [
        {
          id: 'order-audit-lab',
          category: 'flagship',
          title: 'Order Audit Lab',
          subtitle: 'Read-Only Financial Reconciliation · Hybrid Computer Use',
          badge: 'FinOps & Guardrails',
          summary:
            'Architectural benchmark pairing deterministic Playwright Fast-Path ($0 / ~300 ms) with Visual Computer Use fallback when a legacy ERP layout mutates (V1 → V2) — keeping all math in integer cents in Python.',
          problem:
            'Teams want to automate reconciliation on legacy ERPs with no API, but face three blockers: brittle DOM selectors, high cost/latency of pure vision agents, and risk of arithmetic hallucination or destructive clicks.',
          solution:
            'Hybrid Orchestrator with a Circuit Breaker: starts with deterministic Fast-Path at $0 cost; on DOM drift (V2), trips the breaker and routes to Visual Computer Use (OpenAI Responses API) inside a containerized Chromium CDP sandbox while Python handles 100% of currency math.',
          decisions: [
            'ADR-01: Strict separation of Perception (LLM reads screen strings) and Calculation (Python `Decimal → int` cents).',
            'ADR-02: "No evidence, no alert" — missing or duplicate records route to `inconclusive` for human review.',
            'ADR-03: 3-layer Read-Only Defense-in-Depth (Prompt + Network Abort/Click DOM filter + ERP HTTP 403).',
            'ADR-04: Hybrid Circuit Breaker + FinOps telemetry tracking accuracy, avg/p95 latency, and USD cost per order.',
            'ADR-05: Isolated Chromium sandbox connected over Chrome DevTools Protocol (CDP :9222).',
          ],
          outcomes: [
            '$0.00 cost and sub-second latency while legacy DOM selectors remain stable (V1).',
            'Automatic failover under layout drift (V2) plus operational selector-maintenance alert.',
            'Zero mutation surface with full screenshot evidence attached to the React 19 Review Queue.',
          ],
          stack: [
            'Python / FastAPI',
            'OpenAI Responses API',
            'Computer Use',
            'Playwright CDP',
            'React 19',
            'Tailwind v4',
            'Docker',
          ],
          diagram: 'order-audit-lab',
          links: [
            {
              label: 'GitHub',
              url: 'https://github.com/ErikHenning927/order-audit-lab',
              kind: 'github',
            },
          ],
          visibilityNote: 'Public repository staged locally — link activates right after pushing to GitHub.',
        },
        {
          id: 'catalog-reel-qa',
          category: 'flagship',
          title: 'Catalog Reel QA',
          subtitle: 'Multimodal Ad Auditing (Video, Audio & Copy)',
          badge: 'Multimodal AI · Live Demo',
          summary:
            'Dockerized multimodal QA platform auditing e-commerce video ads across frames, voiceover, and listing copy against product specs — surfacing mismatches with exact timestamps and human review.',
          problem:
            'A single e-commerce ad stating the wrong voltage, capacity, or door count causes costly returns and compliance risk. Manually checking every frame, audio track, and copy block does not scale.',
          solution:
            'Decoupled multimodal pipeline inspecting video (`video_read` via OpenAI Responses API + PyAV), evaluating listing copy locally with zero extra LLM calls, and rendering synced player evidence with a 2.5x zoom loupe and per-finding HITL review.',
          decisions: [
            'Independent video and copy pipelines: editing ad copy re-evaluates locally with zero token spend.',
            '100% offline Demo Mode with 8 sample commercials and persistent SQLite — no API key needed to evaluate.',
            'Strict PyAV validation (SHA-256, 15 MiB / 30s limits) and automatic remote file cleanup in `finally`.',
            'Strict JSON schema + Pydantic validating finite timestamps `0 ≤ start < end ≤ duration` or `insufficient_evidence`.',
          ],
          outcomes: [
            'Flags 6 simultaneous mismatches (e.g., 220V/4L Air Fryer contradictions across label, voiceover, and copy).',
            'Zero fabricated evidence: missing proof explicitly renders as insufficient evidence.',
            'One-command setup (`docker compose up -d --build --wait`) including UI, API, and evaluation harness.',
          ],
          stack: [
            'Python / FastAPI',
            'OpenAI video_read',
            'PyAV',
            'SQLite',
            'React',
            'Docker Compose',
            'pytest',
          ],
          image: '/images/catalog-reel-01.png',
          gallery: [
            {
              src: '/images/catalog-reel-01.png',
              caption: 'Clip 01 (Air Fryer): 6 mismatches caught across copy, on-screen label, and voiceover.',
            },
            {
              src: '/images/catalog-reel-03.png',
              caption: 'Clip 03 (French Door Fridge): door count, capacity, and per-finding HITL review.',
            },
          ],
          links: [
            {
              label: 'GitHub',
              url: 'https://github.com/ErikHenning927/ai-video-audit',
              kind: 'github',
            },
          ],
        },
        {
          id: 'henning-workspace',
          category: 'flagship',
          title: 'Henning — Neural AI Workspace',
          subtitle: 'Multi-Tenant AI SaaS for E-commerce Operations',
          badge: 'RLS + KMS + MCP',
          summary:
            'Multi-tenant SaaS platform combining frontier reasoning via Responses API, shared neural memory (`pgvector`), an extensible MCP Hub, and Generative UI with database-level tenant isolation.',
          problem:
            'B2B AI products routinely cut corners on multi-tenancy: plaintext API keys, app-layer-only tenant filtering, and siloed agents with no shared memory or auditable tool boundary.',
          solution:
            'Built ground-up with PostgreSQL `FORCE ROW LEVEL SECURITY`, per-tenant `AES-256-GCM` KMS vault derived via `HKDF-SHA256`, pluggable MCP Hub (Email, Telegram, Web Reader, VTEX/Mercado Livre/Shopee ready), and rich Generative UI (charts, tables, PDF/XLSX/CSV export).',
          decisions: [
            'Hard tenant isolation enforced in PostgreSQL via `FORCE ROW LEVEL SECURITY` per `tenant_id`.',
            'Per-tenant envelope encryption (`AES-256-GCM` + `HKDF-SHA256`) for third-party credentials.',
            'Shared semantic memory in `pgvector` visualized as an interactive neural graph (`react-force-graph-2d`).',
            'Streaming native reasoning paired with human-in-the-loop approval cards before sensitive actions.',
          ],
          outcomes: [
            'Reusable B2B SaaS blueprint meeting strict data governance and MCP extensibility requirements.',
            'High-density analytical workspace powered by `@tanstack/react-table`, `Recharts`, and sandboxed exports.',
          ],
          stack: [
            'React 19',
            'TypeScript',
            'Tailwind v4',
            'FastAPI Async',
            'PostgreSQL + pgvector',
            'FORCE RLS / KMS',
            'Redis Pub/Sub',
            'MCP',
          ],
          diagram: 'henning',
          links: [
            {
              label: 'GitHub',
              url: 'https://github.com/ErikHenning927/henning',
              kind: 'github',
            },
          ],
          visibilityNote: 'Public repository staged locally — link activates right after pushing to GitHub.',
        },
        {
          id: 'ai-dataops-copilot',
          category: 'flagship',
          title: 'AI DataOps Copilot',
          subtitle: 'Real-Time Data Engineering + LangGraph Agents',
          badge: 'Streaming & DataOps',
          summary:
            'Unified platform bridging Debezium CDC, Apache Kafka streaming, ClickHouse OLAP, TimescaleDB time-series, and Qdrant vector search with LangGraph agent orchestration and full observability.',
          problem:
            'Data and ops teams struggle to correlate real-time events, analytical metrics, and runbooks without writing dozens of manual queries during production incidents.',
          solution:
            'Event-driven architecture combining a modern data pipeline (TimescaleDB → Debezium CDC → Kafka → ClickHouse) with stateful LangGraph agents behind FastAPI, backed by Qdrant, Redis, and Prometheus/Loki/Grafana.',
          decisions: [
            'Low-overhead change data capture using Debezium CDC on TimescaleDB instead of heavy polling.',
            'Right tool per workload: TimescaleDB for time-series/OLTP, ClickHouse for high-volume OLAP, Qdrant for semantics.',
            'Explicit LangGraph state workflows ensuring predictable multi-step diagnostics.',
          ],
          outcomes: [
            'End-to-end showcase uniting classic Data Engineering with production Agentic AI.',
            'Unified observability covering metrics, logs, and dashboards via Prometheus, Loki, and Grafana.',
          ],
          stack: [
            'LangGraph',
            'FastAPI',
            'Apache Kafka',
            'Debezium CDC',
            'ClickHouse',
            'TimescaleDB',
            'Qdrant',
            'Grafana / Loki',
          ],
          image: '/images/ai_engineering.png',
          links: [
            {
              label: 'GitHub',
              url: 'https://github.com/ErikHenning927/ai_engineering',
              kind: 'github',
            },
          ],
        },
        {
          id: 'surucucu-ecosystem',
          category: 'flagship',
          title: 'Surucucu Ecosystem',
          subtitle: 'Multi-Agent Assistant (App) + PyPI Linux Cockpit (Monitor)',
          badge: 'Published · PyPI',
          summary:
            'Two complementary products: `surucucu-monitor`, a GTK3 glassmorphic Linux HUD on PyPI for VRAM/Docker/Port management, and `surucucu-app`, a multi-agent personal/executive assistant powered by LangGraph, Postgres ACID queues, MCP, Realtime voice, and OpenTelemetry.',
          problem:
            'Engineers running local AI/Docker stacks hit sudden GPU OOM crashes and stuck ports — while typical personal assistants lack persistent memory, financial/calendar integrations, and real observability.',
          solution:
            'Monitor: `<0.5%` CPU floating cockpit with predictive VRAM OOM alerts, async Docker streaming, and `--ports`/`--kill-port` CLI. App: modular `Core API`, `Brain Worker` (`AsyncPostgresSaver` + `SKIP LOCKED` + HITL), Telegram Bot (text, Whisper audio, OFX/PDF FTS), and Expo/React Native Web console.',
          decisions: [
            'ACID job queue directly in PostgreSQL (`SELECT FOR UPDATE SKIP LOCKED` + lease heartbeats) with zero broker bloat.',
            'Native LangGraph HITL (`interrupt()` / `Command(resume=...)`) gating sensitive actions.',
            'Full observability stack: OpenTelemetry + Tempo + Prometheus + Grafana + Langfuse.',
            'Real packaging & distribution via PyPI (`pip install surucucu`), one-line `curl` installer, and global CLI.',
          ],
          outcomes: [
            'Shipped open-source developer tool installable on Linux in seconds.',
            'Complete multi-agent system integrating voice, documents, finance, scheduling, and tracing.',
          ],
          stack: [
            'LangGraph 1.x',
            'FastAPI',
            'PostgreSQL FTS',
            'MCP',
            'OpenAI Realtime',
            'OpenTelemetry',
            'GTK3 / Cairo',
            'PyPI',
          ],
          diagram: 'surucucu',
          iconOverlay: '/images/surucucu-monitor-icon.svg',
          links: [
            {
              label: 'Monitor (GitHub)',
              url: 'https://github.com/ErikHenning927/surucucu-monitor',
              kind: 'github',
            },
            {
              label: 'PyPI: surucucu',
              url: 'https://pypi.org/project/surucucu/',
              kind: 'pypi',
            },
            {
              label: 'App (GitHub)',
              url: 'https://github.com/ErikHenning927/surucucu-app',
              kind: 'github',
            },
          ],
          visibilityNote:
            'surucucu-monitor is public and live on PyPI; surucucu-app is completing final sanitization before going public.',
        },
      ],
    },
    enterpriseSection: {
      eyebrow: 'Corporate Experience (NDA-Safe)',
      title: 'Enterprise Production Architectures',
      subtitle:
        'Anonymized architectural case studies distilled from real high-scale B2B and post-sales systems. Source code remains private under NDA/IP.',
      ndaBadge: 'Anonymized Architecture · Private Code',
      items: [
        {
          id: 'enterprise-exchange',
          category: 'enterprise',
          title: 'Omnichannel AI Product Exchange & RAG Engine',
          subtitle: 'High-Scale Post-Sales · Kafka + Qdrant + ERP + CRM',
          badge: 'Enterprise · NDA-Safe',
          summary:
            'Event-driven architecture intercepting service orders via webhook, recommending equivalent replacements via RAG + live ERP stock, syncing Zendesk CRM, and sending WhatsApp Magic Links for consumer approval.',
          problem:
            'Post-sales appliance exchanges required manual comparison of technical specs (capacity, wattage, voltage), ERP stock lookups, and slow back-and-forth support messaging.',
          solution:
            'Three-layer ecosystem: (1) NestJS orchestrator consuming Apache Kafka events, checking real-time ERP inventory, and syncing Zendesk CRM tickets/custom fields; (2) FastAPI + Qdrant RAG microservice finding technical equivalents and generating tailored LLM explanations; (3) Next.js Magic Link portal via WhatsApp plus back-office negotiation dashboard.',
          decisions: [
            'Asynchronous Apache Kafka events decoupling webhook ingestion, RAG scoring, and CRM syncing.',
            'Deterministic SLA/inventory/account-type rules paired with vector similarity matching.',
            'Automatic fallback to human back-office queues on rejection or WhatsApp delivery failure.',
          ],
          outcomes: [
            'Substantially cut manual handling time for generating and tracking exchange proposals.',
            'End-to-end traceability across service orders, ERP stock, CRM tickets, and customer responses.',
          ],
          stack: [
            'NestJS / Node.js',
            'Apache Kafka',
            'FastAPI / Python',
            'Qdrant (RAG)',
            'SQL Server',
            'Next.js',
            'Zendesk API',
            'WhatsApp / ERP',
          ],
          diagram: 'enterprise-exchange',
          links: [],
        },
        {
          id: 'enterprise-reconciliation',
          category: 'enterprise',
          title: 'E-commerce Reconciliation & Text-to-SQL Copilot',
          subtitle: 'B2B Platform · Next.js 16 + NestJS + BullMQ + pgvector',
          badge: 'Enterprise · NDA-Safe',
          summary:
            'Multi-service commercial & financial management monorepo for marketplace sellers featuring BullMQ webhook ingestion, SQL expected-vs-actual payout views, and a `pgvector` schema RAG service for Text-to-SQL.',
          problem:
            'Sellers operating across multiple marketplaces (VTEX, Mercado Livre) lose margin visibility across installment fees (1x–12x), freight, rebates, and expected-vs-settled payouts.',
          solution:
            'Composed of a Next.js 16 frontend (App Router + Server Actions), NestJS/Fastify backend with analytical SQL views (`calc_repasse_esperado`, fee matrices, release-date cashflow), NestJS + BullMQ/Redis webhook ingester, and a FastAPI + `pgvector` RAG service grounding natural-language queries in the real schema.',
          decisions: [
            'Financial math computed strictly in auditable SQL views — never guessed by the LLM.',
            'Semantic indexing of tables, views, and business rules in `pgvector` for grounded Text-to-SQL.',
            'Decoupled marketplace webhook ingestion with retries and backpressure via BullMQ + Redis.',
            'Hardened `HTTP-only` cookie authentication and route guarding in Next.js 16.',
          ],
          outcomes: [
            'Clear payout, fee, and cashflow reconciliation across marketplace channels.',
            'Natural-language commercial/financial Q&A anchored in verified database definitions.',
          ],
          stack: [
            'Next.js 16',
            'NestJS / Fastify',
            'BullMQ / Redis',
            'FastAPI / Python',
            'PostgreSQL + pgvector',
            'OpenAI Embeddings',
            'MCP Market Intel',
            'Docker Compose',
          ],
          diagram: 'enterprise-reconciliation',
          links: [],
        },
      ],
    },
    modal: {
      problem: 'Business Problem',
      solution: 'Architecture & Solution',
      decisions: 'Key Technical Decisions',
      outcomes: 'Impact & Outcomes',
      stack: 'Technology Stack',
      close: 'Close',
      galleryLabel: 'Actual application screenshots',
    },
    experienceSection: {
      eyebrow: 'Track Record & Credentials',
      title: 'Proven production experience',
      subtitle:
        'Consistent progression from data analysis and engineering to Full Stack architecture and applied AI Engineering in mission-critical operations.',
      items: [
        {
          period: 'Feb 2026 — Present',
          role: 'Senior Full Stack Developer | AI Engineering',
          company: 'Britânia Eletrodomésticos S.A. (Britânia / Philco)',
          location: 'Curitiba, BR',
          highlights: [
            'Enterprise AI automation using LLMs, MCP (Model Context Protocol) agents, and RAG integrated into critical workflows.',
            'Scalable Python/FastAPI microservices, modern NestJS/React web apps, and real-time internal system integrations.',
          ],
        },
        {
          period: 'Feb 2024 — Mar 2026',
          role: 'Senior Python Developer',
          company: 'Britânia Eletrodomésticos S.A. (Britânia / Philco)',
          location: 'Curitiba, BR',
          highlights: [
            'Enterprise migration and critical integrations spanning SAP Commerce, VTEX, and internal ERPs.',
            'High-throughput async webhook microservices, Apache Airflow ETL/ELT pipelines, and Star Schema modeling in SQL Server/PostgreSQL.',
          ],
        },
        {
          period: 'Dec 2022 — Jan 2024',
          role: 'Data Engineer / Senior Python Developer',
          company: 'Condor Super Center LTDA',
          location: 'Curitiba, BR',
          highlights: [
            'High-volume commercial and e-commerce data engineering (Python, Pandas, SQL) plus executive KPI dashboards.',
            'Django + PostgreSQL microservices powering e-commerce operations and customer support workflows.',
          ],
        },
        {
          period: 'Oct 2020 — Dec 2022',
          role: 'Python Developer & E-commerce Integrations',
          company: 'Independent Consultant / Freelancer',
          location: 'Remote',
          highlights: [
            'Custom automation, web apps, and reconciliation systems connecting VTEX, Shopify, and ERPs for e-commerce clients.',
          ],
        },
        {
          period: 'Sep 2016 — Sep 2020',
          role: 'Senior Support Analyst & Data Analyst',
          company: 'Leads2B · Multibr',
          location: 'Curitiba, BR',
          highlights: [
            'Complex incident diagnostics, technical product scoping, and relational data modeling in SQL Server and MySQL.',
          ],
        },
      ],
      educationTitle: 'Education',
      education: {
        degree: 'B.Tech in Information Technology Management',
        school: 'Centro Universitário UniDombosco',
        period: '2016 — 2019',
      },
      certTitle: 'Selected Certifications',
      certs: [
        {
          name: 'Data Engineer (Santander Coders Program)',
          issuer: 'Ada Tech',
          url: 'https://github.com/ErikHenning927/certificados/blob/main/certificado_engdados.pdf',
        },
        {
          name: 'AI Agents with Google Gemini',
          issuer: 'Agents IA',
          url: 'https://github.com/ErikHenning927/certificados/blob/main/Agents%20Google%20Gemini.pdf',
        },
      ],
      stackTitle: 'Technical Stack',
      stackGroups: [
        {
          title: 'AI, Agents & Multimodal',
          items: [
            'LangGraph',
            'OpenAI Responses / Realtime',
            'Computer Use',
            'MCP',
            'RAG & Embeddings',
            'pgvector / Qdrant / Pinecone',
            'PydanticAI',
            'CrewAI',
          ],
        },
        {
          title: 'Backend & Architecture',
          items: [
            'Python (FastAPI, Django)',
            'Node.js (NestJS, Fastify)',
            'REST / SSE / WebSockets',
            'Event-Driven Architecture',
            'Multi-Tenant RLS',
            'KMS (AES-256-GCM)',
          ],
        },
        {
          title: 'Frontend & Mobile',
          items: [
            'React 19',
            'Next.js 16',
            'TypeScript',
            'Tailwind CSS v4',
            'Vite',
            'React Native / Expo',
          ],
        },
        {
          title: 'Data, Cloud & Observability',
          items: [
            'PostgreSQL / SQL Server',
            'Redis / BullMQ',
            'Apache Kafka / Debezium',
            'Apache Airflow',
            'ClickHouse / TimescaleDB',
            'Docker / GCP / AWS',
            'OpenTelemetry / Grafana',
            'SAP / VTEX / Zendesk',
          ],
        },
      ],
    },
    contactSection: {
      eyebrow: "Let's build together",
      title: 'Need an AI system, SaaS product, or critical integration?',
      subtitle:
        'Available for fixed-scope freelance builds, architecture consulting, and ongoing remote engagements — in English or Portuguese.',
      location: 'Curitiba, PR — Brazil · Remote Worldwide',
      availability: 'Replies within 24 business hours',
      copyEmail: 'Copy email',
      copied: 'Email copied!',
      whatsappCta: 'Message on WhatsApp',
      emailCta: 'Send Email',
      footerNote: 'Erik Henning · Built with React, TypeScript & Tailwind CSS.',
    },
  },
};
