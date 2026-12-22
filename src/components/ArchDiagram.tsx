import type { DiagramId } from '../data/content';

interface ArchDiagramProps {
  id: DiagramId;
  compact?: boolean;
}

export function ArchDiagram({ id, compact = false }: ArchDiagramProps) {
  const cls = compact
    ? 'w-full h-full object-contain'
    : 'w-full h-auto rounded-xl border border-zinc-200 bg-[#f8fafc]';

  if (id === 'order-audit-lab') {
    return (
      <svg viewBox="0 0 640 300" className={cls} role="img" aria-label="Order Audit Lab Hybrid Architecture">
        <defs>
          <marker id="oa-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
          </marker>
          <marker id="oa-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#2563eb" />
          </marker>
        </defs>
        <rect width="640" height="300" fill="#f8fafc" rx="10" stroke="#e2e8f0" strokeWidth="1" />

        {/* CSV Input */}
        <rect x="20" y="118" width="96" height="64" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
        <text x="68" y="146" fill="#0f172a" fontSize="11" fontWeight="600" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Orders CSV</text>
        <text x="68" y="164" fill="#64748b" fontSize="9.5" textAnchor="middle" fontFamily="Inter, sans-serif">BRL + GT</text>

        {/* Circuit Breaker (Focus Node) */}
        <rect x="148" y="110" width="122" height="80" rx="8" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.4" />
        <text x="209" y="138" fill="#1e3a8a" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Hybrid Orchestrator</text>
        <text x="209" y="156" fill="#1d4ed8" fontSize="9.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Circuit Breaker</text>
        <text x="209" y="173" fill="#475569" fontSize="8.5" textAnchor="middle" fontFamily="Inter, sans-serif">FinOps Telemetry</text>

        {/* Fast Path */}
        <rect x="308" y="34" width="142" height="68" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
        <text x="379" y="59" fill="#0f172a" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Fast-Path (V1)</text>
        <text x="379" y="76" fill="#475569" fontSize="9.2" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Playwright Selectors</text>
        <text x="379" y="92" fill="#2563eb" fontSize="9" fontWeight="600" textAnchor="middle" fontFamily="JetBrains Mono, monospace">$0.00 / ~300 ms</text>

        {/* Visual Fallback */}
        <rect x="308" y="198" width="142" height="68" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
        <text x="379" y="223" fill="#0f172a" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Visual Fallback (V2)</text>
        <text x="379" y="240" fill="#475569" fontSize="9.2" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Computer Use API</text>
        <text x="379" y="256" fill="#64748b" fontSize="8.8" textAnchor="middle" fontFamily="Inter, sans-serif">DOM Drift Resilient</text>

        {/* Guardrail */}
        <rect x="308" y="122" width="142" height="56" rx="8" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.1" strokeDasharray="4 3" />
        <text x="379" y="146" fill="#0f172a" fontSize="10.2" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Read-Only Guardrail</text>
        <text x="379" y="162" fill="#475569" fontSize="8.4" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Abort POST · 403 · DOM</text>

        {/* Python Engine + UI */}
        <rect x="490" y="72" width="130" height="72" rx="8" fill="#ffffff" stroke="#0f172a" strokeWidth="1.2" />
        <text x="555" y="99" fill="#0f172a" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Python Engine</text>
        <text x="555" y="116" fill="#2563eb" fontSize="9" fontWeight="600" textAnchor="middle" fontFamily="JetBrains Mono, monospace">int cents math</text>
        <text x="555" y="131" fill="#64748b" fontSize="8.5" textAnchor="middle" fontFamily="Inter, sans-serif">Zero LLM arithmetic</text>

        <rect x="490" y="168" width="130" height="62" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
        <text x="555" y="195" fill="#0f172a" fontSize="11" fontWeight="600" textAnchor="middle" fontFamily="Inter, sans-serif">Review Queue UI</text>
        <text x="555" y="213" fill="#64748b" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono, monospace">React 19 + PNGs</text>

        {/* Arrows */}
        <line x1="116" y1="150" x2="146" y2="150" stroke="#64748b" strokeWidth="1.3" markerEnd="url(#oa-arr)" />
        <path d="M 270 132 L 290 132 L 290 68 L 306 68" fill="none" stroke="#2563eb" strokeWidth="1.3" markerEnd="url(#oa-arr-blue)" />
        <path d="M 270 168 L 290 168 L 290 232 L 306 232" fill="none" stroke="#64748b" strokeWidth="1.3" markerEnd="url(#oa-arr)" />
        <path d="M 450 68 L 470 68 L 470 100 L 488 100" fill="none" stroke="#64748b" strokeWidth="1.3" markerEnd="url(#oa-arr)" />
        <path d="M 450 232 L 470 232 L 470 116 L 488 116" fill="none" stroke="#64748b" strokeWidth="1.3" markerEnd="url(#oa-arr)" />
        <line x1="555" y1="144" x2="555" y2="166" stroke="#64748b" strokeWidth="1.3" markerEnd="url(#oa-arr)" />

        <text x="320" y="20" fill="#64748b" fontSize="8.8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">ORDER AUDIT LAB · HYBRID CIRCUIT BREAKER</text>
      </svg>
    );
  }

  if (id === 'ai-brain') {
    return (
      <svg viewBox="0 0 640 300" className={cls} role="img" aria-label="AI Brain Multi-Tenant AI Workspace Architecture">
        <defs>
          <marker id="hn-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
          </marker>
          <marker id="hn-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#2563eb" />
          </marker>
        </defs>
        <rect width="640" height="300" fill="#f8fafc" rx="10" stroke="#e2e8f0" strokeWidth="1" />

        {/* UI */}
        <rect x="24" y="96" width="144" height="112" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
        <text x="96" y="124" fill="#0f172a" fontSize="11.2" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Web Workspace</text>
        <text x="96" y="144" fill="#475569" fontSize="9.2" textAnchor="middle" fontFamily="JetBrains Mono, monospace">React 19 · Tailwind v4</text>
        <text x="96" y="164" fill="#64748b" fontSize="9" textAnchor="middle" fontFamily="Inter, sans-serif">Neural Memory Graph</text>
        <text x="96" y="180" fill="#64748b" fontSize="9" textAnchor="middle" fontFamily="Inter, sans-serif">Generative UI + HITL</text>
        <text x="96" y="196" fill="#2563eb" fontSize="8.5" fontWeight="600" textAnchor="middle" fontFamily="JetBrains Mono, monospace">PDF · XLSX · CSV</text>

        {/* FastAPI Core (Focus Node) */}
        <rect x="218" y="96" width="166" height="112" rx="8" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.4" />
        <text x="301" y="124" fill="#1e3a8a" fontSize="11.2" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">FastAPI Async Core</text>
        <text x="301" y="144" fill="#1d4ed8" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Responses API Harness</text>
        <text x="301" y="163" fill="#475569" fontSize="9" textAnchor="middle" fontFamily="Inter, sans-serif">Streaming + Reasoning</text>
        <rect x="234" y="175" width="134" height="22" rx="5" fill="#ffffff" stroke="#cbd5e1" />
        <text x="301" y="190" fill="#0f172a" fontSize="8.3" fontWeight="600" textAnchor="middle" fontFamily="JetBrains Mono, monospace">KMS AES-256-GCM / HKDF</text>

        {/* MCP Hub */}
        <rect x="438" y="28" width="178" height="72" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
        <text x="527" y="54" fill="#0f172a" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Dedicated MCP Hub</text>
        <text x="527" y="72" fill="#475569" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Email · Telegram · Web</text>
        <text x="527" y="88" fill="#64748b" fontSize="8.5" textAnchor="middle" fontFamily="Inter, sans-serif">VTEX · MeLi · Shopee ready</text>

        {/* Postgres RLS */}
        <rect x="438" y="116" width="178" height="76" rx="8" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.1" strokeDasharray="4 3" />
        <text x="527" y="142" fill="#0f172a" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">PostgreSQL + pgvector</text>
        <text x="527" y="160" fill="#1d4ed8" fontSize="8.8" fontWeight="600" textAnchor="middle" fontFamily="JetBrains Mono, monospace">FORCE ROW LEVEL SECURITY</text>
        <text x="527" y="177" fill="#64748b" fontSize="8.5" textAnchor="middle" fontFamily="Inter, sans-serif">Per-tenant isolation</text>

        {/* Redis */}
        <rect x="438" y="208" width="178" height="60" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
        <text x="527" y="234" fill="#0f172a" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Redis Pub/Sub</text>
        <text x="527" y="252" fill="#64748b" fontSize="8.8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Live telemetry &amp; events</text>

        {/* Arrows */}
        <line x1="168" y1="152" x2="216" y2="152" stroke="#2563eb" strokeWidth="1.3" markerEnd="url(#hn-arr-blue)" />
        <text x="192" y="144" fill="#2563eb" fontSize="8.5" fontWeight="600" textAnchor="middle" fontFamily="JetBrains Mono, monospace">SSE</text>
        <path d="M 384 128 L 412 128 L 412 64 L 436 64" fill="none" stroke="#64748b" strokeWidth="1.3" markerEnd="url(#hn-arr)" />
        <line x1="384" y1="154" x2="436" y2="154" stroke="#64748b" strokeWidth="1.3" markerEnd="url(#hn-arr)" />
        <path d="M 384 180 L 412 180 L 412 238 L 436 238" fill="none" stroke="#64748b" strokeWidth="1.3" markerEnd="url(#hn-arr)" />

        <text x="320" y="286" fill="#64748b" fontSize="8.8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">AI BRAIN · MULTI-TENANT AI WORKSPACE</text>
      </svg>
    );
  }

  if (id === 'surucucu') {
    return (
      <svg viewBox="0 0 640 300" className={cls} role="img" aria-label="Surucucu Monitor Linux Cockpit Architecture">
        <defs>
          <marker id="sc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
          </marker>
          <marker id="sc-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#2563eb" />
          </marker>
        </defs>
        <rect width="640" height="300" fill="#f8fafc" rx="10" stroke="#e2e8f0" strokeWidth="1" />

        {/* System Telemetry Collectors */}
        <rect x="24" y="34" width="166" height="62" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
        <text x="107" y="59" fill="#0f172a" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">NVIDIA CUDA / VRAM</text>
        <text x="107" y="76" fill="#64748b" fontSize="8.6" textAnchor="middle" fontFamily="JetBrains Mono, monospace">PCIe TX/RX · Temp · OOM</text>

        <rect x="24" y="116" width="166" height="62" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
        <text x="107" y="141" fill="#0f172a" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Async Docker Worker</text>
        <text x="107" y="158" fill="#64748b" fontSize="8.6" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Stats Stream · Start/Stop</text>

        <rect x="24" y="198" width="166" height="62" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
        <text x="107" y="223" fill="#0f172a" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">TCP &amp; Process Scanner</text>
        <text x="107" y="240" fill="#64748b" fontSize="8.6" textAnchor="middle" fontFamily="JetBrains Mono, monospace">[CUDA] [AI] [Dev] Tags</text>

        {/* Core Engine (Focus Node) */}
        <rect x="234" y="78" width="168" height="138" rx="8" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.4" />
        <text x="318" y="108" fill="#1e3a8a" fontSize="11.2" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Surucucu Core</text>
        <text x="318" y="128" fill="#1d4ed8" fontSize="9.2" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Python 3.9+ · &lt;0.5% CPU</text>
        <rect x="252" y="142" width="132" height="24" rx="5" fill="#ffffff" stroke="#cbd5e1" />
        <text x="318" y="158" fill="#0f172a" fontSize="8.5" fontWeight="600" textAnchor="middle" fontFamily="JetBrains Mono, monospace">30s Sparkline &amp; Alerts</text>
        <text x="318" y="185" fill="#475569" fontSize="8.5" textAnchor="middle" fontFamily="Inter, sans-serif">hud_config.json state</text>
        <text x="318" y="201" fill="#64748b" fontSize="8.2" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Risk: &lt;70% · 70–87% · ≥88%</text>

        {/* Outputs */}
        <rect x="446" y="48" width="170" height="84" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
        <text x="531" y="76" fill="#0f172a" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">GTK3 Native HUD</text>
        <text x="531" y="95" fill="#475569" fontSize="8.8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Cairo · Wayland / X11</text>
        <text x="531" y="113" fill="#64748b" fontSize="8.4" textAnchor="middle" fontFamily="Inter, sans-serif">Alpha slider · Pin on top</text>

        <rect x="446" y="160" width="170" height="86" rx="8" fill="#ffffff" stroke="#0f172a" strokeWidth="1.2" />
        <text x="531" y="188" fill="#0f172a" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">CLI &amp; PyPI Package</text>
        <text x="531" y="207" fill="#2563eb" fontSize="8.8" fontWeight="600" textAnchor="middle" fontFamily="JetBrains Mono, monospace">pip install surucucu</text>
        <text x="531" y="225" fill="#64748b" fontSize="8.4" textAnchor="middle" fontFamily="JetBrains Mono, monospace">--ports · --kill-port</text>

        {/* Arrows */}
        <line x1="190" y1="65" x2="232" y2="112" stroke="#64748b" strokeWidth="1.3" markerEnd="url(#sc-arr)" />
        <line x1="190" y1="147" x2="232" y2="147" stroke="#64748b" strokeWidth="1.3" markerEnd="url(#sc-arr)" />
        <line x1="190" y1="229" x2="232" y2="182" stroke="#64748b" strokeWidth="1.3" markerEnd="url(#sc-arr)" />
        <line x1="402" y1="124" x2="444" y2="90" stroke="#2563eb" strokeWidth="1.3" markerEnd="url(#sc-arr-blue)" />
        <line x1="402" y1="170" x2="444" y2="203" stroke="#64748b" strokeWidth="1.3" markerEnd="url(#sc-arr)" />

        <text x="320" y="286" fill="#64748b" fontSize="8.8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">SURUCUCU MONITOR · LINUX AI &amp; DEV OBSERVABILITY HUD</text>
      </svg>
    );
  }

  if (id === 'enterprise-exchange') {
    return (
      <svg viewBox="0 0 640 300" className={cls} role="img" aria-label="Omnichannel AI Exchange Architecture">
        <defs>
          <marker id="ex-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
          </marker>
          <marker id="ex-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#2563eb" />
          </marker>
        </defs>
        <rect width="640" height="300" fill="#f8fafc" rx="10" stroke="#e2e8f0" strokeWidth="1" />

        {/* Row 1 */}
        <rect x="20" y="42" width="112" height="62" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
        <text x="76" y="68" fill="#0f172a" fontSize="10.5" fontWeight="600" textAnchor="middle" fontFamily="Inter, sans-serif">OS Webhook</text>
        <text x="76" y="86" fill="#64748b" fontSize="8.8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Post-Sales Event</text>

        <rect x="164" y="42" width="124" height="62" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
        <text x="226" y="68" fill="#0f172a" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">NestJS Worker</text>
        <text x="226" y="86" fill="#64748b" fontSize="8.8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Orchestrator + SQL</text>

        <rect x="322" y="42" width="120" height="62" rx="8" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.1" strokeDasharray="4 3" />
        <text x="382" y="68" fill="#0f172a" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Apache Kafka</text>
        <text x="382" y="86" fill="#475569" fontSize="8.6" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Async Event Bus</text>

        <rect x="476" y="42" width="144" height="62" rx="8" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.4" />
        <text x="548" y="68" fill="#1e3a8a" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">FastAPI + Qdrant</text>
        <text x="548" y="86" fill="#1d4ed8" fontSize="8.8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">RAG + LLM Pitch</text>

        {/* Row 2 */}
        <rect x="64" y="182" width="136" height="66" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
        <text x="132" y="210" fill="#0f172a" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">ERP Inventory</text>
        <text x="132" y="228" fill="#64748b" fontSize="8.6" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Real-time Stock Check</text>

        <rect x="248" y="182" width="144" height="66" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
        <text x="320" y="210" fill="#0f172a" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Zendesk CRM</text>
        <text x="320" y="228" fill="#64748b" fontSize="8.6" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Tickets &amp; SLA Sync</text>

        <rect x="440" y="182" width="156" height="66" rx="8" fill="#ffffff" stroke="#0f172a" strokeWidth="1.2" />
        <text x="518" y="206" fill="#0f172a" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">WhatsApp + Next.js</text>
        <text x="518" y="223" fill="#2563eb" fontSize="8.6" fontWeight="600" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Magic Link Accept/Reject</text>
        <text x="518" y="238" fill="#64748b" fontSize="8" textAnchor="middle" fontFamily="Inter, sans-serif">Live back-office sync</text>

        {/* Arrows */}
        <line x1="132" y1="73" x2="162" y2="73" stroke="#64748b" strokeWidth="1.3" markerEnd="url(#ex-arr)" />
        <line x1="288" y1="73" x2="320" y2="73" stroke="#64748b" strokeWidth="1.3" markerEnd="url(#ex-arr)" />
        <line x1="442" y1="73" x2="474" y2="73" stroke="#2563eb" strokeWidth="1.3" markerEnd="url(#ex-arr-blue)" />
        <path d="M 226 104 L 226 144 L 132 144 L 132 180" fill="none" stroke="#64748b" strokeWidth="1.3" markerEnd="url(#ex-arr)" />
        <path d="M 382 104 L 382 144 L 320 144 L 320 180" fill="none" stroke="#64748b" strokeWidth="1.3" markerEnd="url(#ex-arr)" />
        <path d="M 548 104 L 548 144 L 518 144 L 518 180" fill="none" stroke="#64748b" strokeWidth="1.3" markerEnd="url(#ex-arr)" />

        <text x="320" y="284" fill="#64748b" fontSize="8.8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">ANONYMIZED ENTERPRISE ARCHITECTURE · NDA-SAFE</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 300" className={cls} role="img" aria-label="E-commerce Reconciliation & Text-to-SQL Architecture">
      <defs>
        <marker id="rc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
        </marker>
        <marker id="rc-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#2563eb" />
        </marker>
      </defs>
      <rect width="640" height="300" fill="#f8fafc" rx="10" stroke="#e2e8f0" strokeWidth="1" />

      <rect x="24" y="42" width="154" height="72" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
      <text x="101" y="72" fill="#0f172a" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Next.js 16 Dashboard</text>
      <text x="101" y="90" fill="#64748b" fontSize="8.8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">App Router · HTTP-only</text>

      <rect x="24" y="168" width="154" height="72" rx="8" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.1" strokeDasharray="4 3" />
      <text x="101" y="198" fill="#0f172a" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">Webhook Ingester</text>
      <text x="101" y="216" fill="#475569" fontSize="8.8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">NestJS · BullMQ · Redis</text>

      <rect x="234" y="42" width="160" height="72" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
      <text x="314" y="72" fill="#0f172a" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">NestJS / Fastify API</text>
      <text x="314" y="90" fill="#64748b" fontSize="8.8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">ERP Core &amp; AI Proxy</text>

      <rect x="234" y="168" width="160" height="72" rx="8" fill="#ffffff" stroke="#0f172a" strokeWidth="1.2" />
      <text x="314" y="196" fill="#0f172a" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">PostgreSQL + pgvector</text>
      <text x="314" y="214" fill="#2563eb" fontSize="8.6" fontWeight="600" textAnchor="middle" fontFamily="JetBrains Mono, monospace">SQL Reconciliation Views</text>
      <text x="314" y="229" fill="#64748b" fontSize="8" textAnchor="middle" fontFamily="Inter, sans-serif">Fees 1x–12x · Cashflow</text>

      <rect x="448" y="96" width="168" height="96" rx="8" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.4" />
      <text x="532" y="128" fill="#1e3a8a" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">FastAPI RAG Service</text>
      <text x="532" y="148" fill="#1d4ed8" fontSize="8.8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">Schema Embeddings</text>
      <text x="532" y="166" fill="#475569" fontSize="8.5" textAnchor="middle" fontFamily="Inter, sans-serif">Grounded Text-to-SQL</text>
      <text x="532" y="181" fill="#64748b" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono, monospace">+ MCP Market Intel</text>

      <line x1="178" y1="78" x2="232" y2="78" stroke="#64748b" strokeWidth="1.3" markerEnd="url(#rc-arr)" />
      <line x1="178" y1="204" x2="232" y2="204" stroke="#64748b" strokeWidth="1.3" markerEnd="url(#rc-arr)" />
      <line x1="314" y1="114" x2="314" y2="166" stroke="#64748b" strokeWidth="1.3" markerEnd="url(#rc-arr)" />
      <path d="M 394 78 L 420 78 L 420 130 L 446 130" fill="none" stroke="#2563eb" strokeWidth="1.3" markerEnd="url(#rc-arr-blue)" />
      <path d="M 446 164 L 420 164 L 420 204 L 396 204" fill="none" stroke="#64748b" strokeWidth="1.3" markerEnd="url(#rc-arr)" />

      <text x="320" y="284" fill="#64748b" fontSize="8.8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">ANONYMIZED ENTERPRISE ARCHITECTURE · NDA-SAFE</text>
    </svg>
  );
}
