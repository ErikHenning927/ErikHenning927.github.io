export type Lang = 'pt' | 'en';

export type DiagramId =
  | 'order-audit-lab'
  | 'ai-brain'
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
  impactHighlight?: string;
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
  idealFor?: string;
  description: string;
  deliverables: string[];
  techLine?: string;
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
    ctaLabel: string;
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
        'Portfólio de Erik Henning — Engenheiro de IA Sênior & Full Stack (6+ anos). Automação segura com IA, sistemas web multi-tenant, RAG, IA multimodal e integrações ERP/e-commerce.',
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
      status: 'Disponível para projetos freelance, consultoria e remoto (BR & Global)',
      greeting: 'Erik Henning',
      name: 'Sistemas web, automação com IA e integrações que resolvem gargalos reais.',
      role: 'Engenheiro de IA Sênior & Full Stack · Sistemas sob medida · E-commerce & Dados',
      headline:
        'Ajudo empresas e empreendedores a eliminar trabalho manual repetitivo, lançar sistemas sob medida e conectar vendas, financeiro e atendimento — com Inteligência Artificial segura e custo previsível.',
      subheadline:
        '6+ anos de experiência em desenvolvimento Full Stack (Python, Node.js, React), Engenharia de Dados e IA aplicada a operações reais de e-commerce, ERPs e produtos digitais.',
      primaryCta: 'Ver projetos na prática',
      secondaryCta: 'Pedir orçamento / Conversar',
      stats: [
        { value: '6+ anos', label: 'Desenvolvimento, Dados & IA' },
        { value: 'IA na Prática', label: 'Automação, Revisão & Assistentes' },
        { value: 'Sistemas Web', label: 'Do protótipo ao produto no ar' },
        { value: 'Integrações', label: 'E-commerce, ERPs, CRM & WhatsApp' },
      ],
    },
    servicesSection: {
      eyebrow: 'Serviços & Consultoria',
      title: 'Como gero resultado para sua operação',
      subtitle:
        'Cada projeto nasce focado em retorno prático — menos trabalho manual, menos erros operacionais e sistemas prontos para escalar com segurança.',
      ctaLabel: 'Conversar sobre este serviço',
      items: [
        {
          icon: 'bot',
          title: 'Automação de Processos & Assistentes de IA',
          tagline: 'Menos trabalho manual, menos erros e mais velocidade',
          idealFor: 'Ideal para: operações com alto volume manual',
          description:
            'Elimino rotinas repetitivas da sua operação com conferência automática de pedidos e financeiro, revisão de anúncios e documentos antes de publicar, e assistentes internos que consultam os dados reais da empresa sem inventar respostas.',
          deliverables: [
            'Conferência automática de pedidos, notas fiscais e planilhas',
            'Revisão de anúncios (vídeo, áudio e texto) antes de ir ao ar',
            'Assistentes internos ancorados nos documentos e dados reais',
            'Travas de segurança, aprovação humana e custo de IA sob controle',
          ],
          techLine: 'LangGraph · OpenAI API · Computer Use · RAG · Guardrails & FinOps',
        },
        {
          icon: 'layers',
          title: 'Sistemas Web, Painéis & Produtos Digitais (SaaS)',
          tagline: 'Do protótipo ao produto pronto para clientes reais',
          idealFor: 'Ideal para: startups, SaaS e sistemas internos',
          description:
            'Desenvolvo plataformas completas sob medida: sistemas com login e dados isolados por cliente, painéis gerenciais que substituem planilhas lentas e relatórios prontos em PDF e Excel — pensados para evoluir sem gambiarra.',
          deliverables: [
            'Plataformas multi-empresa com segurança e isolamento por cliente',
            'Dashboards claros com gráficos e exportação em PDF, Excel e CSV',
            'Ferramentas internas sob medida para acelerar a operação do time',
            'Entrega completa: interface moderna, servidor, banco e deploy',
          ],
          techLine: 'React 19 · Next.js · TypeScript · Python/FastAPI · NestJS · PostgreSQL RLS',
        },
        {
          icon: 'workflow',
          title: 'Integração de Sistemas, E-commerce & Dados',
          tagline: 'Suas ferramentas conversando sem redigitação',
          idealFor: 'Ideal para: e-commerces, varejo e B2B',
          description:
            'Conecto loja virtual, ERP, CRM, WhatsApp e planilhas para que pedidos, estoque, atendimento e repasses financeiros fluam automaticamente — dando visibilidade real de vendas, taxas e margem.',
          deliverables: [
            'Integração entre marketplaces (VTEX, Mercado Livre, Shopee, Shopify) e ERPs (SAP)',
            'Conciliação automática de repasses, taxas de parcelamento e frete',
            'Atendimento e alertas sincronizados com CRM e WhatsApp',
            'Painéis e perguntas em linguagem simples sobre os números do negócio',
          ],
          techLine: 'Webhooks · Apache Kafka · BullMQ · Airflow · PostgreSQL / SQL Server · MCP',
        },
      ],
    },
    projectsSection: {
      eyebrow: 'Vitrine Pública & Arquitetura',
      title: 'Projetos Flagship',
      subtitle:
        'Clique em qualquer projeto para abrir o case study completo com decisões de arquitetura (ADRs), diagramas, screenshots reais e links.',
      viewCase: 'Ver arquitetura e resultados',
      items: [
        {
          id: 'order-audit-lab',
          category: 'flagship',
          title: 'Order Audit Lab',
          subtitle: 'Conciliação Financeira Read-Only · Hybrid Computer Use',
          badge: 'FinOps & Guardrails',
          summary:
            'Conferência automática de pedidos em sistemas antigos sem API — evita erros financeiros, bloqueia alterações acidentais e só aciona IA visual quando a tela muda.',
          impactHighlight:
            'Custo $0 no fluxo padrão + bloqueio total contra edições acidentais no ERP',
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
        },
        {
          id: 'catalog-reel-qa',
          category: 'flagship',
          title: 'Catalog Reel QA',
          subtitle: 'Auditoria Multimodal de Anúncios (Vídeo, Áudio & Texto)',
          badge: 'IA Multimodal · Live Demo',
          summary:
            'Revisa automaticamente vídeos, locução e textos de anúncios de e-commerce contra a ficha técnica para evitar erros de voltagem/capacidade e devoluções.',
          impactHighlight:
            'Detecta erros de vídeo, locução e texto antes de publicar — evita devoluções',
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
          id: 'ai-brain-workspace',
          category: 'flagship',
          title: 'AI Brain — Neural AI Workspace',
          subtitle: 'SaaS Multi-Tenant de IA para Operações de E-commerce',
          badge: 'RLS + KMS + MCP',
          summary:
            'Central de inteligência multi-empresa para equipes de e-commerce: analisa dados, gera gráficos e relatórios em PDF/Excel e conecta e-mail, Telegram e marketplaces com segurança por cliente.',
          impactHighlight:
            'Isolamento real por cliente no banco + gráficos e exportação PDF/Excel',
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
          diagram: 'ai-brain',
          links: [
            {
              label: 'GitHub',
              url: 'https://github.com/ErikHenning927/ai-brain',
              kind: 'github',
            },
          ],
        },
        {
          id: 'ai-dataops-copilot',
          category: 'flagship',
          title: 'AI DataOps Copilot',
          subtitle: 'Engenharia de Dados em Tempo Real + Agentes LangGraph',
          badge: 'Streaming & DataOps',
          summary:
            'Monitora eventos e grandes volumes de dados em tempo real com um assistente de IA que ajuda o time a investigar problemas operacionais em segundos.',
          impactHighlight:
            'Investiga incidentes e grandes volumes de eventos em segundos via IA',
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
          id: 'surucucu-monitor',
          category: 'flagship',
          title: 'Surucucu Monitor',
          subtitle: 'Cockpit HUD Nativo Linux para IA, VRAM, Docker & Portas (PyPI)',
          badge: 'Produto Publicado · PyPI',
          summary:
            'Painel leve publicado para Linux (PyPI) que acompanha placa de vídeo (GPU/VRAM), contêineres Docker e portas ocupadas em tempo real para evitar travamentos.',
          impactHighlight:
            'Publicado no PyPI (pip install surucucu) com menos de 0,5% de uso de CPU',
          problem:
            'Engenheiros que rodam modelos locais (PyTorch, Ollama, vLLM, ComfyUI) e stacks Docker no Linux perdem tempo com crashes inesperados de OOM na GPU, thermal throttling e portas TCP travadas por processos órfãos.',
          solution:
            'Aplicação nativa leve (GTK3 + Cairo com canal alfa dinâmico no Wayland/X11) com telemetria NVIDIA CUDA/VRAM em tempo real, worker Docker assíncrono sem travar a UI, classificação automática de processos (`[CUDA]`, `[AI]`, `[Dev]`) e gerenciador de portas TCP/Docker (`surucucu --ports` / `--kill-port`).',
          decisions: [
            'Bibliotecas nativas GTK3 + Cairo em vez de Electron, mantendo overhead inferior a 0.5% de CPU.',
            'Worker Docker assíncrono desacoplado da thread gráfica para streaming contínuo e ações rápidas (restart/stop).',
            'Sparkline de VRAM dos últimos 30s com faixas preditivas de risco (<70%, 70–87%, ≥88%) e alerta de throttling (≥78°C).',
            'Distribuição real via PyPI (`pip install surucucu`), instalador `curl` de 1 linha e CLI global no Linux.',
          ],
          outcomes: [
            'Ferramenta open-source publicada e instalável em segundos via `pip install surucucu` ou `curl`.',
            'Diagnóstico e liberação de portas/contêineres em 1 clique sem sair do ambiente de desenvolvimento.',
          ],
          stack: [
            'Python',
            'GTK3 / Cairo',
            'NVIDIA CUDA / VRAM',
            'Docker CLI',
            'Linux (Wayland / X11)',
            'CLI Tooling',
            'PyPI',
          ],
          diagram: 'surucucu',
          iconOverlay: '/images/surucucu-monitor-icon.svg',
          links: [
            {
              label: 'GitHub',
              url: 'https://github.com/ErikHenning927/surucucu-monitor',
              kind: 'github',
            },
            {
              label: 'PyPI: surucucu',
              url: 'https://pypi.org/project/surucucu/',
              kind: 'pypi',
            },
          ],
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
            'Automatiza trocas de pós-venda: analisa o pedido, encontra um produto equivalente em estoque com IA, atualiza o atendimento e envia um link no WhatsApp para o cliente aceitar em 1 clique.',
          impactHighlight:
            'Do pedido de troca ao aceite em 1 clique no WhatsApp com estoque real',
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
            'Cruza vendas, comissões, fretes e repasses de marketplaces automaticamente e permite consultar os resultados comerciais e financeiros fazendo perguntas em linguagem simples.',
          impactHighlight:
            'Conciliação clara de repasses, taxas 1x–12x e perguntas em linguagem simples',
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
        'Atuação focada em desenvolvimento Full Stack, Engenharia de Dados e Inteligência Artificial aplicada a operações reais de e-commerce e indústria.',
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
        'Me conte em poucas linhas qual processo você quer automatizar ou qual sistema precisa tirar do papel — respondo em até 24h úteis com um plano objetivo de caminho, prazo e investimento.',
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
        'Portfolio of Erik Henning — Senior AI Systems & Full Stack Engineer (6+ years). Safe AI automation, multi-tenant web platforms, RAG, multimodal AI, and ERP/e-commerce integrations.',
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
      status: 'Available for freelance projects, consulting & remote roles (Global)',
      greeting: 'Erik Henning',
      name: 'Web systems, AI automation, and integrations that solve real bottlenecks.',
      role: 'Senior AI Systems & Full Stack Engineer · Custom Software · E-commerce & Data',
      headline:
        'I help businesses and founders eliminate repetitive manual work, launch custom web software, and connect sales, finance, and support — using safe, cost-controlled AI.',
      subheadline:
        '6+ years across Full Stack engineering (Python, Node.js, React), Data Engineering, and applied AI for real e-commerce, ERPs, and digital products.',
      primaryCta: 'See projects in action',
      secondaryCta: 'Request a quote / Talk',
      stats: [
        { value: '6+ yrs', label: 'Software, Data & AI' },
        { value: 'Applied AI', label: 'Automation, QA & Assistants' },
        { value: 'Web Systems', label: 'From prototype to live product' },
        { value: 'Integrations', label: 'E-commerce, ERPs, CRM & WhatsApp' },
      ],
    },
    servicesSection: {
      eyebrow: 'Services & Consulting',
      title: 'Where I deliver measurable impact',
      subtitle:
        'Every engagement is built around practical business outcomes — less manual rework, fewer operational errors, and software engineered to scale safely.',
      ctaLabel: 'Discuss this scope',
      items: [
        {
          icon: 'bot',
          title: 'Process Automation & AI Assistants',
          tagline: 'Less manual work, fewer mistakes, faster turnaround',
          idealFor: 'Best for: manual-heavy operations & QA',
          description:
            'I remove repetitive bottlenecks across your operation with automated order and finance checks, ad and document QA before publishing, and internal assistants grounded in your real company data.',
          deliverables: [
            'Automated order, invoice, and spreadsheet reconciliation',
            'Ad QA (video, audio, and copy) before publishing',
            'Internal assistants answering from verified company data',
            'Safety guardrails, human approval, and AI cost controls',
          ],
          techLine: 'LangGraph · OpenAI API · Computer Use · RAG · Guardrails & FinOps',
        },
        {
          icon: 'layers',
          title: 'Custom Web Systems, Dashboards & SaaS',
          tagline: 'From prototype to a product ready for real customers',
          idealFor: 'Best for: startups, SaaS & internal tools',
          description:
            'I build complete custom web applications: multi-client platforms with isolated logins, clear management dashboards replacing slow spreadsheets, and PDF/Excel reporting — engineered to grow cleanly.',
          deliverables: [
            'Multi-tenant platforms with isolated data per client',
            'Clear management dashboards with PDF, Excel, and CSV reports',
            'Internal tools replacing slow spreadsheets and manual workarounds',
            'End-to-end delivery: UI, backend, database, and deployment',
          ],
          techLine: 'React 19 · Next.js · TypeScript · Python/FastAPI · NestJS · PostgreSQL RLS',
        },
        {
          icon: 'workflow',
          title: 'System Integrations, E-commerce & Data',
          tagline: 'Make your tools talk without re-typing data',
          idealFor: 'Best for: e-commerce, retail & B2B teams',
          description:
            'I connect your storefront, ERP, CRM, WhatsApp, and spreadsheets so orders, inventory, support, and payouts flow automatically — giving clear visibility into sales, fees, and real margins.',
          deliverables: [
            'Marketplace (VTEX, Mercado Livre, Shopee, Shopify) & ERP (SAP) sync',
            'Payout reconciliation covering fees, installments, and shipping',
            'Automated customer support & alerts across CRM and WhatsApp',
            'Dashboards and plain-English Q&A over business numbers',
          ],
          techLine: 'Webhooks · Apache Kafka · BullMQ · Airflow · PostgreSQL / SQL Server · MCP',
        },
      ],
    },
    projectsSection: {
      eyebrow: 'Public Showcase & Architecture',
      title: 'Flagship Projects',
      subtitle:
        'Click any project to open its full case study with architecture decision records (ADRs), diagrams, real screenshots, and links.',
      viewCase: 'View architecture & impact',
      items: [
        {
          id: 'order-audit-lab',
          category: 'flagship',
          title: 'Order Audit Lab',
          subtitle: 'Read-Only Financial Reconciliation · Hybrid Computer Use',
          badge: 'FinOps & Guardrails',
          summary:
            'Automatically checks orders inside legacy systems with no API — prevents financial errors, blocks accidental edits, and only calls visual AI when the screen changes.',
          impactHighlight:
            '$0 cost on the happy path + full read-only blocking against accidental edits',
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
        },
        {
          id: 'catalog-reel-qa',
          category: 'flagship',
          title: 'Catalog Reel QA',
          subtitle: 'Multimodal Ad Auditing (Video, Audio & Copy)',
          badge: 'Multimodal AI · Live Demo',
          summary:
            'Automatically audits video ads, voiceover, and listing copy against product specs to prevent wrong voltage/capacity errors and costly returns.',
          impactHighlight:
            'Catches video, audio & copy mismatches before launch — cuts costly returns',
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
          id: 'ai-brain-workspace',
          category: 'flagship',
          title: 'AI Brain — Neural AI Workspace',
          subtitle: 'Multi-Tenant AI SaaS for E-commerce Operations',
          badge: 'RLS + KMS + MCP',
          summary:
            'Multi-client intelligence workspace for e-commerce teams: analyzes data, creates charts and PDF/Excel reports, and connects email, Telegram, and marketplaces securely per tenant.',
          impactHighlight:
            'Database-enforced tenant isolation + live charts and PDF/Excel exports',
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
          diagram: 'ai-brain',
          links: [
            {
              label: 'GitHub',
              url: 'https://github.com/ErikHenning927/ai-brain',
              kind: 'github',
            },
          ],
        },
        {
          id: 'ai-dataops-copilot',
          category: 'flagship',
          title: 'AI DataOps Copilot',
          subtitle: 'Real-Time Data Engineering + LangGraph Agents',
          badge: 'Streaming & DataOps',
          summary:
            'Monitors live events and large-scale operational data with an AI assistant that helps teams investigate incidents in seconds.',
          impactHighlight:
            'Correlates live event streams & logs to diagnose incidents in seconds',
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
          id: 'surucucu-monitor',
          category: 'flagship',
          title: 'Surucucu Monitor',
          subtitle: 'Native Linux AI, VRAM, Docker & Ports Cockpit (PyPI)',
          badge: 'Published · PyPI',
          summary:
            'Lightweight Linux dashboard published on PyPI that tracks GPU/VRAM usage, Docker containers, and stuck ports in real time to prevent crashes.',
          impactHighlight:
            'Published on PyPI (pip install surucucu) with under 0.5% CPU overhead',
          problem:
            'Engineers running local models (PyTorch, Ollama, vLLM, ComfyUI) and Docker stacks on Linux lose time to sudden GPU OOM crashes, thermal throttling, and orphaned dev servers holding TCP ports.',
          solution:
            'Native desktop overlay (GTK3 + Cairo with Wayland/X11 alpha compositing) combining real-time NVIDIA CUDA/VRAM telemetry, a non-blocking async Docker worker, smart process tagging (`[CUDA]`, `[AI]`, `[Dev]`), and a port manager CLI (`surucucu --ports` / `--kill-port`).',
          decisions: [
            'Built with native GTK3 + Cairo instead of Electron to keep CPU overhead below 0.5%.',
            'Decoupled async Docker worker preventing UI freezes during live container streaming and quick actions (restart/stop).',
            '30-second VRAM sparkline with predictive risk thresholds (<70%, 70–87%, ≥88%) and thermal throttling alerts (≥78°C).',
            'Real packaging & distribution on PyPI (`pip install surucucu`), one-line `curl` installer, and global Linux CLI.',
          ],
          outcomes: [
            'Open-source developer tool shipped and installable in seconds via `pip install surucucu` or `curl`.',
            'One-click container control and TCP port cleanup without leaving the active coding workflow.',
          ],
          stack: [
            'Python',
            'GTK3 / Cairo',
            'NVIDIA CUDA / VRAM',
            'Docker CLI',
            'Linux (Wayland / X11)',
            'CLI Tooling',
            'PyPI',
          ],
          diagram: 'surucucu',
          iconOverlay: '/images/surucucu-monitor-icon.svg',
          links: [
            {
              label: 'GitHub',
              url: 'https://github.com/ErikHenning927/surucucu-monitor',
              kind: 'github',
            },
            {
              label: 'PyPI: surucucu',
              url: 'https://pypi.org/project/surucucu/',
              kind: 'pypi',
            },
          ],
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
            'Automates post-sales product exchanges: checks the order, finds an in-stock replacement with AI, updates support tickets, and sends a 1-click WhatsApp approval link.',
          impactHighlight:
            'From exchange ticket to 1-click WhatsApp approval backed by live ERP stock',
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
            'Reconciles marketplace sales, fees, shipping, and payouts automatically — and lets managers ask commercial and financial questions in plain language.',
          impactHighlight:
            'Clear payout & 1x–12x fee reconciliation with plain-English Q&A',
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
        'Focused track record across Full Stack engineering, Data Engineering, and applied AI for real e-commerce and enterprise operations.',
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
        'Tell me in a few lines what workflow you want to automate or what product you need to ship — I reply within 24 business hours with a clear plan, timeline, and estimate.',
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
