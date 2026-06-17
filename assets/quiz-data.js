// eAi.OS Maturity Assessment · 20 questions across the five layer axes plus the Control Plane
// The radar plots five axes (one per layer); the Control Plane is scored at the center
// as a multiplier and integrity check. Each question: { id, text, axis }
// Axes: data, platform, products, governance, integration, control

window.QUIZ_AXES = [
  { id: 'data',        label: 'Data Fabric',          short: 'Data Fabric',     layer: 'L01', signal: 'teal'    },
  { id: 'platform',    label: 'AI Platform',          short: 'AI Platform',     layer: 'L02', signal: 'teal'    },
  { id: 'products',    label: 'Products & Agents',    short: 'Products',        layer: 'L03', signal: 'neutral' },
  { id: 'governance',  label: 'AI Governance',        short: 'Governance',      layer: 'L04', signal: 'orange'  },
  { id: 'integration', label: 'Business Integration', short: 'Integration',     layer: 'L05', signal: 'emerald' },
  { id: 'control',     label: 'Control Plane',        short: 'Control Plane',   layer: 'CP',  signal: 'cyan'    },
];

window.QUIZ_QUESTIONS = [
  { id: 1,  axis: 'data',        text: 'Real-time, governed data is available to every AI initiative with sub-5-second latency.' },
  { id: 2,  axis: 'data',        text: 'Automated quality gates and observability alerts catch issues before models do.' },
  { id: 3,  axis: 'data',        text: 'Full data lineage for any prediction can be traced in under 30 seconds.' },
  { id: 4,  axis: 'data',        text: 'Data is interoperable across our major systems: FHIR / API / semantic layer in production, not on a roadmap.' },

  { id: 5,  axis: 'platform',    text: 'All production models are managed through GitOps with automated promotion gates.' },
  { id: 6,  axis: 'platform',    text: 'Drift detection and automated retraining are running in production today.' },
  { id: 7,  axis: 'platform',    text: 'We have a centralized feature store and model registry: one of each, used by every team.' },

  { id: 8,  axis: 'products',    text: 'Dedicated AI Product Triads (Product + Engineering + Domain UX) own each major AI initiative.' },
  { id: 9,  axis: 'products',    text: 'Agents are rolled out with progressive autonomy: shadow → co-pilot → supervised → autonomous.' },
  { id: 10, axis: 'products',    text: 'Closed-loop user feedback flows back into model retraining automatically.' },

  { id: 11, axis: 'governance',  text: 'Governance-as-code is enforced at every model promotion: no manual gates.' },
  { id: 12, axis: 'governance',  text: 'Bias and explainability metrics are monitored continuously, not at audit time.' },
  { id: 13, axis: 'governance',  text: 'We have a documented map of our AI portfolio against EU AI Act high-risk and Colorado consequential-decision categories.' },
  { id: 14, axis: 'governance',  text: 'Every prediction in a high-stakes workflow has a full audit trail tied to its training data.' },

  { id: 15, axis: 'integration', text: 'AI capabilities are embedded in redesigned workflows, not bolted onto existing ones.' },
  { id: 16, axis: 'integration', text: 'Executive dashboards show direct AI contribution to revenue, cost, or outcomes.' },
  { id: 17, axis: 'integration', text: 'Workflow ownership has shifted to value-stream owners, not IT or innovation labs.' },

  { id: 18, axis: 'control',     text: 'We have a single Control Plane that enforces policy across all layers automatically.' },
  { id: 19, axis: 'control',     text: 'Model lifecycle, observability, and security are visible in one dashboard the C-suite trusts.' },
  { id: 20, axis: 'control',     text: 'Agent orchestration uses the same governance rigor as traditional production systems.' },
];

window.QUIZ_SCALE = [
  { value: 1, label: 'Never true',  helper: 'Not happening today' },
  { value: 2, label: 'Rarely',      helper: 'A few isolated cases' },
  { value: 3, label: 'Sometimes',   helper: 'Inconsistent across teams' },
  { value: 4, label: 'Mostly',      helper: 'Standard practice' },
  { value: 5, label: 'Always true', helper: 'Enterprise-wide and audited' },
];

window.QUIZ_TIERS = [
  { id: 'L1', name: 'Ad Hoc',                       range: [1.0, 2.0], short: '1.0–2.0', tag: 'The 95% zone',
    summary: 'Scattered pilots. Shadow AI. No central platform. Most projects die in pilot purgatory before reaching the P&L.' },
  { id: 'L2', name: 'Platformized',                 range: [2.1, 3.0], short: '2.1–3.0', tag: 'Where most "high-maturity" scorers actually sit',
    summary: 'Centralized MLOps, feature stores, vector DBs in place. Models still treated as science projects. Governance bolted on.' },
  { id: 'L3', name: 'Productized & Agentic',        range: [3.1, 3.7], short: '3.1–3.7', tag: 'The dangerous middle',
    summary: 'Copilots, agents, products with feedback loops. Multi-agent orchestration begins. Governance still inconsistent.' },
  { id: 'L4', name: 'Governed & Compliant',         range: [3.8, 4.5], short: '3.8–4.5', tag: 'Audit-ready by design',
    summary: 'All five layers integrated. Control Plane enforces policy automatically. EU AI Act, Colorado, California, Utah, and NIST AI RMF ready. Models reach production in days.' },
  { id: 'L5', name: 'Autonomous & Self-Optimizing', range: [4.6, 5.0], short: '4.6–5.0', tag: 'The 5% advantage',
    summary: 'AI is enterprise infrastructure. Agents self-heal, self-retrain, self-orchestrate. Permanent moat.' },
];

window.tierFor = function (score) {
  if (score <= 2.0) return window.QUIZ_TIERS[0];
  if (score <= 3.0) return window.QUIZ_TIERS[1];
  if (score <= 3.7) return window.QUIZ_TIERS[2];
  if (score <= 4.5) return window.QUIZ_TIERS[3];
  return window.QUIZ_TIERS[4];
};

// Per-axis × per-tier insight copy (rules-based, used inline + in fallback plan)
window.AXIS_INSIGHT = {
  data: {
    L1: 'Your data foundation is fragmented. Models will hallucinate on stale or siloed inputs no matter how good your platform becomes.',
    L2: 'Pipelines exist, but lineage and quality are reactive. The first audit will surface gaps before the first regulator does.',
    L3: 'Streaming + lineage are in place for priority domains. Expand interoperability before adding more agents.',
    L4: 'A trustworthy fabric. Now the bottleneck moves to consumption: make zero-copy access the norm, not the exception.',
    L5: 'A genuine data fabric. Defend the ground: cost, sovereignty, and freshness for agentic workloads.',
  },
  platform: {
    L1: 'No production muscle. Every model is a one-off. You will not survive the volume agentic systems demand.',
    L2: 'A platform exists. Adoption is uneven. Mandate centralized registry, feature store, and serving: no team opt-outs.',
    L3: 'GitOps and drift detection are working. Push automated retraining into the standard release pipeline.',
    L4: 'Production-grade. Optimize for inference cost and multi-region failover before scaling agents.',
    L5: 'A factory. Treat platform improvements like compounding interest on every downstream layer.',
  },
  products: {
    L1: 'No product muscle around AI. Models without owners do not become value. Stand up the first AI Product Triad now.',
    L2: 'Copilots exist as features, not products. No closed-loop feedback. Users do not trust the outputs they cannot influence.',
    L3: 'Products are working. Move shadow-mode and progressive autonomy from playbook to default rollout.',
    L4: 'Strong product practice. Now invest in agentic UX patterns and explicit handoff design.',
    L5: 'You ship AI products like consumer products. Lead the field on multi-agent UX and human-in-the-loop ergonomics.',
  },
  governance: {
    L1: 'Critical exposure. EU AI Act high-risk enforcement on August 2, 2026 will land before your governance does, and Colorado AI Act, California AB 2013, and Utah’s AI rules are already live. Start today.',
    L2: 'Governance is committee-driven and reactive. Convert to governance-as-code and CI/CD gates inside one quarter.',
    L3: 'Tooling is in place. Coverage is uneven. Map every system against EU AI Act high-risk, Colorado consequential-decision, and NIST AI RMF categories now.',
    L4: 'Audit-ready. Push for real-time agent oversight, not after-the-fact log reviews.',
    L5: 'Your governance is a moat. Productize it as a service to slower competitors and partners.',
  },
  integration: {
    L1: 'AI is decoupled from operations. This is where the 95% failure rate lives. No integration → no P&L impact → no second budget.',
    L2: 'AI is bolted onto existing workflows. Pick one value stream and redesign it AI-first to prove the pattern.',
    L3: 'Integration works in pockets. Tie AI scorecards to executive dashboards to make value undeniable.',
    L4: 'Workflows are AI-native. Now invest in prescriptive (not predictive) decision engines and value-stream funding.',
    L5: 'AI is how the business runs. Compounding returns. Defend by widening the gap between agent-driven and human-only competitors.',
  },
  control: {
    L1: 'No kernel. The five layers will drift apart and re-fragment within 18 months without unifying control.',
    L2: 'Tooling is partial. Stand up the Control Plane now: observability, policy, and lifecycle in one pane.',
    L3: 'Control Plane exists for some layers. Extend across all five and centralize agent orchestration.',
    L4: 'A working kernel. Push toward closed-loop policy enforcement on agentic workflows.',
    L5: 'A true Control Plane. The kernel that makes everything else compounding rather than additive.',
  },
};
