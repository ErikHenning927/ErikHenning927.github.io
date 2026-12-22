import type { DiagramId } from '../data/content';

interface ArchDiagramProps {
  id: DiagramId;
  compact?: boolean;
}

export function ArchDiagram({ id, compact = false }: ArchDiagramProps) {
  const cls = compact
    ? 'w-full h-full object-contain'
    : 'w-full h-auto rounded-xl border border-slate-800/80 bg-[#0b1120]';

  if (id === 'order-audit-lab') {
    return (
      <svg viewBox="0 0 640 300" className={cls} role="img" aria-label="Order Audit Lab Hybrid Architecture">
        <defs>
          <linearGradient id="oa-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0b1222" />
            <stop offset="100%" stopColor="#0d172a" />
          </linearGradient>
          <marker id="oa-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#38bdf8" />
          </marker>
          <marker id="oa-arr-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#34d399" />
          </marker>
          <marker id="oa-arr-am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#fbbf24" />
          </marker>
        </defs>
        <rect width="640" height="300" fill="url(#oa-bg)" rx="12" />
        {/* Subtle grid */}
        <g stroke="#1e293b" strokeWidth="0.6" opacity="0.55">
          {[60, 120, 180, 240].map((y) => (
            <line key={y} x1="0" y1={y} x2="640" y2={y} />
          ))}
          {[80, 160, 240, 320, 400, 480, 560].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="300" />
          ))}
        </g>

        {/* CSV Input */}
        <rect x="20" y="118" width="96" height="64" rx="8" fill="#0f172a" stroke="#334155" />
        <text x="68" y="146" fill="#e2e8f0" fontSize="11" fontWeight="600" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Orders CSV</text>
        <text x="68" y="164" fill="#94a3b8" fontSize="9.5" textAnchor="middle" fontFamily="Inter, sans-serif">BRL + GT</text>

        {/* Circuit Breaker */}
        <rect x="148" y="110" width="122" height="80" rx="8" fill="#0f1f38" stroke="#38bdf8" strokeWidth="1.5" />
        <text x="209" y="138" fill="#38bdf8" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Hybrid Orchestrator</text>
        <text x="209" y="156" fill="#cbd5e1" fontSize="9.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Circuit Breaker</text>
        <text x="209" y="173" fill="#64748b" fontSize="8.5" textAnchor="middle" fontFamily="Inter, sans-serif">FinOps Telemetry</text>

        {/* Fast Path */}
        <rect x="308" y="34" width="142" height="68" rx="8" fill="#06281e" stroke="#34d399" strokeWidth="1.4" />
        <text x="379" y="59" fill="#34d399" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Fast-Path (V1)</text>
        <text x="379" y="76" fill="#a7f3d0" fontSize="9.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Playwright Selectors</text>
        <text x="379" y="92" fill="#6ee7b7" fontSize="9" fontWeight="600" textAnchor="middle" fontFamily="JetBrains Mono, monospace">$0.00 / ~300 ms</text>

        {/* Visual Fallback */}
        <rect x="308" y="198" width="142" height="68" rx="8" fill="#2a1f0a" stroke="#fbbf24" strokeWidth="1.4" />
        <text x="379" y="223" fill="#fbbf24" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Visual Fallback (V2)</text>
        <text x="379" y="240" fill="#fde68a" fontSize="9.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Computer Use API</text>
        <text x="379" y="256" fill="#fcd34d" fontSize="8.8" textAnchor="middle" fontFamily="Inter, sans-serif">DOM Drift Resilient</text>

        {/* Guardrail */}
        <rect x="308" y="122" width="142" height="56" rx="8" fill="#23121a" stroke="#fb7185" strokeWidth="1.3" strokeDasharray="4 2" />
        <text x="379" y="146" fill="#fb7185" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Read-Only Guardrail</text>
        <text x="379" y="162" fill="#fecdd3" fontSize="8.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Abort POST · 403 · DOM</text>

        {/* Python Engine + UI */}
        <rect x="490" y="72" width="130" height="72" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.4" />
        <text x="555" y="99" fill="#e2e8f0" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Python Engine</text>
        <text x="555" y="116" fill="#38bdf8" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono, monospace">int cents math</text>
        <text x="555" y="131" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="Inter, sans-serif">Zero LLM arithmetic</text>

        <rect x="490" y="168" width="130" height="62" rx="8" fill="#0f172a" stroke="#64748b" />
        <text x="555" y="195" fill="#e2e8f0" fontSize="11" fontWeight="600" textAnchor="middle" fontFamily="Inter, sans-serif">Review Queue UI</text>
        <text x="555" y="213" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono, monospace">React 19 + PNGs</text>

        {/* Arrows */}
        <line x1="116" y1="150" x2="146" y2="150" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#oa-arr)" />
        <path d="M 270 132 L 290 132 L 290 68 L 306 68" fill="none" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#oa-arr-em)" />
        <path d="M 270 168 L 290 168 L 290 232 L 306 232" fill="none" stroke="#fbbf24" strokeWidth="1.5" markerEnd="url(#oa-arr-am)" />
        <path d="M 450 68 L 470 68 L 470 100 L 488 100" fill="none" stroke="#38bdf8" strokeWidth="1.4" markerEnd="url(#oa-arr)" />
        <path d="M 450 232 L 470 232 L 470 116 L 488 116" fill="none" stroke="#38bdf8" strokeWidth="1.4" markerEnd="url(#oa-arr)" />
        <line x1="555" y1="144" x2="555" y2="166" stroke="#38bdf8" strokeWidth="1.4" markerEnd="url(#oa-arr)" />

        {/* Labels */}
        <text x="320" y="20" fill="#64748b" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">ORDER AUDIT LAB · HYBRID CIRCUIT BREAKER</text>
      </svg>
    );
  }

  if (id === 'henning') {
    return (
      <svg viewBox="0 0 640 300" className={cls} role="img" aria-label="Henning Multi-Tenant AI Workspace Architecture">
        <defs>
          <linearGradient id="hn-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#091322" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <marker id="hn-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#38bdf8" />
          </marker>
        </defs>
        <rect width="640" height="300" fill="url(#hn-bg)" rx="12" />
        <g stroke="#1e293b" strokeWidth="0.6" opacity="0.5">
          {[60, 120, 180, 240].map((y) => (
            <line key={y} x1="0" y1={y} x2="640" y2={y} />
          ))}
        </g>

        {/* UI */}
        <rect x="24" y="96" width="144" height="112" rx="10" fill="#0f1f38" stroke="#38bdf8" strokeWidth="1.4" />
        <text x="96" y="124" fill="#38bdf8" fontSize="11.5" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Web Workspace</text>
        <text x="96" y="144" fill="#cbd5e1" fontSize="9.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">React 19 · Tailwind v4</text>
        <text x="96" y="164" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="Inter, sans-serif">Neural Memory Graph</text>
        <text x="96" y="180" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="Inter, sans-serif">Generative UI + HITL</text>
        <text x="96" y="196" fill="#6ee7b7" fontSize="8.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">PDF · XLSX · CSV</text>

        {/* FastAPI Core */}
        <rect x="218" y="96" width="166" height="112" rx="10" fill="#0c2330" stroke="#22d3ee" strokeWidth="1.5" />
        <text x="301" y="124" fill="#22d3ee" fontSize="11.5" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">FastAPI Async Core</text>
        <text x="301" y="144" fill="#e2e8f0" fontSize="9.2" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Responses API Harness</text>
        <text x="301" y="163" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="Inter, sans-serif">Streaming + Reasoning</text>
        <rect x="236" y="175" width="130" height="22" rx="5" fill="#1e293b" stroke="#34d399" />
        <text x="301" y="190" fill="#34d399" fontSize="8.5" fontWeight="600" textAnchor="middle" fontFamily="JetBrains Mono, monospace">KMS AES-256-GCM / HKDF</text>

        {/* MCP Hub */}
        <rect x="438" y="28" width="178" height="72" rx="10" fill="#141e33" stroke="#a78bfa" strokeWidth="1.3" />
        <text x="527" y="54" fill="#a78bfa" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Dedicated MCP Hub</text>
        <text x="527" y="72" fill="#cbd5e1" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Email · Telegram · Web</text>
        <text x="527" y="88" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="Inter, sans-serif">VTEX · MeLi · Shopee ready</text>

        {/* Postgres RLS */}
        <rect x="438" y="116" width="178" height="76" rx="10" fill="#06281e" stroke="#34d399" strokeWidth="1.4" />
        <text x="527" y="142" fill="#34d399" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">PostgreSQL + pgvector</text>
        <text x="527" y="160" fill="#a7f3d0" fontSize="9.2" fontWeight="600" textAnchor="middle" fontFamily="JetBrains Mono, monospace">FORCE ROW LEVEL SECURITY</text>
        <text x="527" y="177" fill="#6ee7b7" fontSize="8.5" textAnchor="middle" fontFamily="Inter, sans-serif">Per-tenant isolation</text>

        {/* Redis */}
        <rect x="438" y="208" width="178" height="60" rx="10" fill="#23121a" stroke="#fb7185" strokeWidth="1.2" />
        <text x="527" y="234" fill="#fb7185" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Redis Pub/Sub</text>
        <text x="527" y="252" fill="#fecdd3" fontSize="8.8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Live telemetry & events</text>

        {/* Arrows */}
        <line x1="168" y1="152" x2="216" y2="152" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#hn-arr)" />
        <text x="192" y="144" fill="#7dd3fc" fontSize="8.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">SSE</text>
        <path d="M 384 128 L 412 128 L 412 64 L 436 64" fill="none" stroke="#38bdf8" strokeWidth="1.4" markerEnd="url(#hn-arr)" />
        <line x1="384" y1="154" x2="436" y2="154" stroke="#38bdf8" strokeWidth="1.4" markerEnd="url(#hn-arr)" />
        <path d="M 384 180 L 412 180 L 412 238 L 436 238" fill="none" stroke="#38bdf8" strokeWidth="1.4" markerEnd="url(#hn-arr)" />

        <text x="320" y="286" fill="#64748b" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">HENNING · MULTI-TENANT AI WORKSPACE</text>
      </svg>
    );
  }

  if (id === 'surucucu') {
    return (
      <svg viewBox="0 0 640 300" className={cls} role="img" aria-label="Surucucu Multi-Agent Ecosystem Architecture">
        <defs>
          <linearGradient id="sc-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#071618" />
            <stop offset="100%" stopColor="#0b1120" />
          </linearGradient>
          <marker id="sc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#34d399" />
          </marker>
        </defs>
        <rect width="640" height="300" fill="url(#sc-bg)" rx="12" />
        {/* Channels */}
        <rect x="22" y="34" width="136" height="58" rx="8" fill="#0f1f2e" stroke="#38bdf8" />
        <text x="90" y="59" fill="#38bdf8" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Telegram Bot</text>
        <text x="90" y="76" fill="#94a3b8" fontSize="8.8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Whisper · OFX · PDF</text>

        <rect x="22" y="114" width="136" height="58" rx="8" fill="#0f1f2e" stroke="#38bdf8" />
        <text x="90" y="139" fill="#38bdf8" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Web / Mobile UI</text>
        <text x="90" y="156" fill="#94a3b8" fontSize="8.8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Expo + Voice WebRTC</text>

        <rect x="22" y="198" width="136" height="66" rx="8" fill="#06281e" stroke="#34d399" strokeWidth="1.4" />
        <text x="90" y="222" fill="#34d399" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">surucucu-monitor</text>
        <text x="90" y="238" fill="#a7f3d0" fontSize="8.8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">PyPI · GTK3 HUD</text>
        <text x="90" y="253" fill="#6ee7b7" fontSize="8.2" textAnchor="middle" fontFamily="Inter, sans-serif">VRAM OOM · Docker · Ports</text>

        {/* Core API */}
        <rect x="208" y="64" width="136" height="84" rx="10" fill="#0f172a" stroke="#22d3ee" strokeWidth="1.4" />
        <text x="276" y="92" fill="#22d3ee" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Core API</text>
        <text x="276" y="110" fill="#cbd5e1" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono, monospace">FastAPI · JWT · RBAC</text>
        <text x="276" y="127" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="Inter, sans-serif">OAuth + Realtime Proxy</text>

        {/* Postgres Queue */}
        <rect x="208" y="176" width="136" height="72" rx="10" fill="#06281e" stroke="#34d399" strokeWidth="1.3" />
        <text x="276" y="203" fill="#34d399" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">PostgreSQL</text>
        <text x="276" y="220" fill="#a7f3d0" fontSize="8.8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">SKIP LOCKED Queue</text>
        <text x="276" y="235" fill="#6ee7b7" fontSize="8.5" textAnchor="middle" fontFamily="Inter, sans-serif">FTS Vault + Checkpointer</text>

        {/* Brain Worker */}
        <rect x="394" y="54" width="222" height="96" rx="10" fill="#141e33" stroke="#a78bfa" strokeWidth="1.5" />
        <text x="505" y="82" fill="#a78bfa" fontSize="11.5" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">LangGraph 1.x Brain Worker</text>
        <text x="505" y="102" fill="#e2e8f0" fontSize="9.2" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Thinking + Native HITL interrupt()</text>
        <text x="505" y="120" fill="#cbd5e1" fontSize="8.8" textAnchor="middle" fontFamily="Inter, sans-serif">Finance · Calendar · Prices · Career</text>
        <text x="505" y="136" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">MCP Tools (Playwright, GitHub)</text>

        {/* Observability */}
        <rect x="394" y="176" width="222" height="72" rx="10" fill="#1a170c" stroke="#fbbf24" strokeWidth="1.3" />
        <text x="505" y="203" fill="#fbbf24" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">LLMOps & Observability</text>
        <text x="505" y="222" fill="#fde68a" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono, monospace">OpenTelemetry · Tempo · Langfuse</text>
        <text x="505" y="237" fill="#fcd34d" fontSize="8.6" textAnchor="middle" fontFamily="Inter, sans-serif">Prometheus + Grafana Dashboards</text>

        {/* Arrows */}
        <line x1="158" y1="64" x2="206" y2="96" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#sc-arr)" />
        <line x1="158" y1="142" x2="206" y2="116" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#sc-arr)" />
        <line x1="276" y1="148" x2="276" y2="174" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#sc-arr)" />
        <line x1="344" y1="106" x2="392" y2="106" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#sc-arr)" />
        <line x1="344" y1="212" x2="392" y2="124" stroke="#34d399" strokeWidth="1.2" strokeDasharray="4 2" markerEnd="url(#sc-arr)" />
        <line x1="505" y1="150" x2="505" y2="174" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#sc-arr)" />

        <text x="320" y="286" fill="#64748b" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">SURUCUCU ECOSYSTEM · MULTI-AGENT + LINUX COCKPIT</text>
      </svg>
    );
  }

  if (id === 'enterprise-exchange') {
    return (
      <svg viewBox="0 0 640 300" className={cls} role="img" aria-label="Omnichannel AI Exchange Architecture">
        <defs>
          <marker id="ex-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#38bdf8" />
          </marker>
        </defs>
        <rect width="640" height="300" fill="#0b1120" rx="12" />
        {/* Row 1 */}
        <rect x="20" y="42" width="112" height="62" rx="8" fill="#0f172a" stroke="#64748b" />
        <text x="76" y="68" fill="#e2e8f0" fontSize="10.5" fontWeight="600" textAnchor="middle" fontFamily="Inter, sans-serif">OS Webhook</text>
        <text x="76" y="86" fill="#94a3b8" fontSize="8.8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Post-Sales Event</text>

        <rect x="164" y="42" width="124" height="62" rx="8" fill="#0f1f38" stroke="#38bdf8" strokeWidth="1.4" />
        <text x="226" y="68" fill="#38bdf8" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">NestJS Worker</text>
        <text x="226" y="86" fill="#cbd5e1" fontSize="8.8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Orchestrator + SQL</text>

        <rect x="322" y="42" width="120" height="62" rx="8" fill="#1e1b2e" stroke="#a78bfa" strokeWidth="1.4" />
        <text x="382" y="68" fill="#a78bfa" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Apache Kafka</text>
        <text x="382" y="86" fill="#ddd6fe" fontSize="8.6" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Async Event Bus</text>

        <rect x="476" y="42" width="144" height="62" rx="8" fill="#06281e" stroke="#34d399" strokeWidth="1.4" />
        <text x="548" y="68" fill="#34d399" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">FastAPI + Qdrant</text>
        <text x="548" y="86" fill="#a7f3d0" fontSize="8.8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">RAG + LLM Pitch</text>

        {/* Row 2 */}
        <rect x="64" y="182" width="136" height="66" rx="8" fill="#0f172a" stroke="#fbbf24" />
        <text x="132" y="210" fill="#fbbf24" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">ERP Inventory</text>
        <text x="132" y="228" fill="#fde68a" fontSize="8.6" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Real-time Stock Check</text>

        <rect x="248" y="182" width="144" height="66" rx="8" fill="#0f172a" stroke="#22d3ee" />
        <text x="320" y="210" fill="#22d3ee" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Zendesk CRM</text>
        <text x="320" y="228" fill="#cbd5e1" fontSize="8.6" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Tickets & SLA Sync</text>

        <rect x="440" y="182" width="156" height="66" rx="8" fill="#0f1f38" stroke="#38bdf8" strokeWidth="1.4" />
        <text x="518" y="206" fill="#38bdf8" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">WhatsApp + Next.js</text>
        <text x="518" y="223" fill="#cbd5e1" fontSize="8.6" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Magic Link Accept/Reject</text>
        <text x="518" y="238" fill="#6ee7b7" fontSize="8" textAnchor="middle" fontFamily="Inter, sans-serif">Live back-office sync</text>

        {/* Arrows */}
        <line x1="132" y1="73" x2="162" y2="73" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#ex-arr)" />
        <line x1="288" y1="73" x2="320" y2="73" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#ex-arr)" />
        <line x1="442" y1="73" x2="474" y2="73" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#ex-arr)" />
        <path d="M 226 104 L 226 144 L 132 144 L 132 180" fill="none" stroke="#38bdf8" strokeWidth="1.3" markerEnd="url(#ex-arr)" />
        <path d="M 382 104 L 382 144 L 320 144 L 320 180" fill="none" stroke="#38bdf8" strokeWidth="1.3" markerEnd="url(#ex-arr)" />
        <path d="M 548 104 L 548 144 L 518 144 L 518 180" fill="none" stroke="#38bdf8" strokeWidth="1.3" markerEnd="url(#ex-arr)" />

        <text x="320" y="284" fill="#64748b" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">ANONYMIZED ENTERPRISE ARCHITECTURE · NDA-SAFE</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 300" className={cls} role="img" aria-label="E-commerce Reconciliation & Text-to-SQL Architecture">
      <defs>
        <marker id="rc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#34d399" />
        </marker>
      </defs>
      <rect width="640" height="300" fill="#0b1120" rx="12" />
      <rect x="24" y="42" width="154" height="72" rx="8" fill="#0f1f38" stroke="#38bdf8" strokeWidth="1.4" />
      <text x="101" y="72" fill="#38bdf8" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Next.js 16 Dashboard</text>
      <text x="101" y="90" fill="#cbd5e1" fontSize="8.8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">App Router · HTTP-only</text>

      <rect x="24" y="168" width="154" height="72" rx="8" fill="#1e1b2e" stroke="#a78bfa" strokeWidth="1.4" />
      <text x="101" y="198" fill="#a78bfa" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Webhook Ingester</text>
      <text x="101" y="216" fill="#ddd6fe" fontSize="8.8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">NestJS · BullMQ · Redis</text>

      <rect x="234" y="42" width="160" height="72" rx="8" fill="#0c2330" stroke="#22d3ee" strokeWidth="1.4" />
      <text x="314" y="72" fill="#22d3ee" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">NestJS / Fastify API</text>
      <text x="314" y="90" fill="#cbd5e1" fontSize="8.8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">ERP Core & AI Proxy</text>

      <rect x="234" y="168" width="160" height="72" rx="8" fill="#06281e" stroke="#34d399" strokeWidth="1.4" />
      <text x="314" y="196" fill="#34d399" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">PostgreSQL + pgvector</text>
      <text x="314" y="214" fill="#a7f3d0" fontSize="8.6" textAnchor="middle" fontFamily="JetBrains Mono, monospace">SQL Reconciliation Views</text>
      <text x="314" y="229" fill="#6ee7b7" fontSize="8" textAnchor="middle" fontFamily="Inter, sans-serif">Fees 1x–12x · Cashflow</text>

      <rect x="448" y="96" width="168" height="96" rx="10" fill="#1a170c" stroke="#fbbf24" strokeWidth="1.4" />
      <text x="532" y="128" fill="#fbbf24" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">FastAPI RAG Service</text>
      <text x="532" y="148" fill="#fde68a" fontSize="8.8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Schema Embeddings</text>
      <text x="532" y="166" fill="#fcd34d" fontSize="8.5" textAnchor="middle" fontFamily="Inter, sans-serif">Grounded Text-to-SQL</text>
      <text x="532" y="181" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">+ MCP Market Intel</text>

      <line x1="178" y1="78" x2="232" y2="78" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#rc-arr)" />
      <line x1="178" y1="204" x2="232" y2="204" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#rc-arr)" />
      <line x1="314" y1="114" x2="314" y2="166" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#rc-arr)" />
      <path d="M 394 78 L 420 78 L 420 130 L 446 130" fill="none" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#rc-arr)" />
      <path d="M 446 164 L 420 164 L 420 204 L 396 204" fill="none" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#rc-arr)" />

      <text x="320" y="284" fill="#64748b" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">ANONYMIZED ENTERPRISE ARCHITECTURE · NDA-SAFE</text>
    </svg>
  );
}
