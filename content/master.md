# eAi.OS — Master Content Document
**Phase 1 deliverable. Hard checkpoint before any pages are built.**

Author: Ganesh Kumaran Ramalingam
Tagline: The Operating System That Turns AI Chaos Into Enterprise Infrastructure
Source of truth: `content/book-raw.txt` (the manuscript)

---

## 1. Sitemap & Navigation

### Top nav (left → right)
1. **Framework** → `/framework.html`
2. **Assess** → `/assess.html` (highest-priority CTA destination)
3. **Industries** → `/industries.html`
4. **Roadmap** → `/roadmap.html`
5. **Resources** → `/resources.html`
6. **Book** → `/about.html#book` (anchor; About + Book share a page)

### Persistent right-side CTA
- "Run the assessment →" (primary, ghost variant in nav, solid in hero)

### Footer
- **eAi.OS column:** Framework, Assess, Industries, Roadmap, Resources
- **Book column:** Pre-order, Free chapter, About the author
- **Connect column:** Newsletter, LinkedIn, Contact
- **Legal:** Privacy, Terms, © eAi.OS 2026
- **Build line (Palantir tic):** "Build 1.0.0 · 2026.05.07 · /index.html"

### Page hierarchy
```
/
├── index.html                  Homepage
├── framework.html              The eAi.OS Framework (deep dive)
├── assess.html                 Maturity Assessment (20-question quiz)
│   └── results               (rendered in same page, route via state)
├── industries.html             Healthcare / FinServ / Operations tabs
├── roadmap.html                90-Day Implementation Roadmap
├── resources.html              Whitepaper, Book, Toolkit, Glossary, Diagrams
├── about.html                  About + Book (author-led)
└── design-system.html          Internal — not in nav
```

---

## 2. Page-by-page wireframes & copy

### 2.1 Homepage — `index.html`

**SEO**
- Title: `eAi.OS — The Operating System That Turns AI Chaos Into Enterprise Infrastructure`
- Meta: `Five layers and a Control Plane. The architectural framework that lets enterprises move from fragmented AI pilots to governed, scalable, value-generating infrastructure. By Ganesh Kumaran Ramalingam.`

**Section 1 — Hero (full-bleed black)**
- Eyebrow (mono): `eAi.OS · Enterprise AI Operating System`
- H1: `The operating system that turns AI chaos into enterprise infrastructure.`
- Lead: `Five layers. One Control Plane. The architectural framework that disciplined enterprises use to move from fragmented pilots to governed, scalable, value-generating AI.`
- CTAs:
  - Primary: `Run the assessment →` → /assess
  - Ghost: `Read the framework →` → /framework
- Right-side meta (mono):
  ```
  EDITION 2026
  AUTHORED BY G. K. RAMALINGAM
  STATUS — IN PRESS
  ```
- Background visual: thin grid + the soft cyan bloom (Control Plane signature, no animation rings) anchored at top-right.

**Section 2 — The 2026 AI Crisis (alternating: paper section)**
- Section label (mono, left rail): `01 — THE 2026 CRISIS`
- H2: `$200B spent. 95% of pilots return zero P&L impact.`
- Lead: `MIT, McKinsey, Gartner, and Deloitte all tell the same story in different words. The technology works. The operating model doesn't.`
- Stat grid (3 cells, sharp, no rounded corners):
  - `95%` — `of GenAI pilots deliver zero measurable P&L impact — MIT NANDA, 2026`
  - `6%` — `of organizations see meaningful bottom-line value — McKinsey 2025 Global AI Survey`
  - `50%+` — `of GenAI projects abandoned post-POC — Gartner, 2026`
- Tertiary stats (smaller row, monospace):
  - `42% of companies abandoned most AI initiatives by mid-2025 — S&P Global` (vs 17% the year before)
  - `Through 2026, 60% of AI projects will be abandoned without AI-ready data — Gartner`
  - `>40% of agentic AI initiatives canceled by end-2027 — Gartner forecast`
- Closing line: `The problem isn't the models. It's the absence of an operating system.`

**Section 3 — Why enterprises need an AI operating system (black)**
- Section label: `02 — THE ARGUMENT`
- H2: `AI in 2026 is where computing was in 1992.`
- Two-column body, no images:
  - Left column: `Every department running its own pilots, its own data sources, its own governance. Sound familiar? In 1992 it was PCs. Linux and Windows NT solved it — not as another application, but as the operating system. A single kernel managed hardware, processes, files, and security. Suddenly everything interoperated. Experiments became production systems.`
  - Right column: `Powerful models are the new hardware. Copilots and agents are the new applications. The shadow AI in your departments is the new shadow IT. What's missing — what determined who won the 1990s — is the operating system. eAi.OS is that layer.`
- Pull-quote (large, light): `"Stop asking which use case to pilot next. Start asking what operating system you need so every use case can run reliably, scalably, and compliantly."`

**Section 4 — Interactive Framework Overview (paper)**
- Section label: `03 — THE FRAMEWORK`
- H2: `Five layers. One Control Plane.`
- Subhead: `Hover any layer to see what it does. Click to expand.`
- Visual: the signature stack — Layer 1–5 horizontal bars with the Control Plane bloom above. Each layer has:
  - Number (L01–L05)
  - Name
  - One-line description
  - Signal dot (teal/teal/neutral/orange/emerald)
- Layer copy (use everywhere this stack appears):
  - **L01 — Data Fabric** · Real-time, interoperable, trusted foundation
  - **L02 — AI Platform** · MLOps · feature stores · drift detection at scale
  - **L03 — AI Products & Agents** · Copilots, agents, decision engines users actually trust
  - **L04 — AI Governance** · EU AI Act · Colorado · explainability · audit trails
  - **L05 — AI Business Integration** · Decision intelligence · workflow redesign · P&L
  - **Control Plane** · The kernel. Strategy, security, policy, lifecycle, observability
- CTA: `Read the full framework →` /framework

**Section 5 — Maturity Assessment teaser (black)**
- Section label: `04 — DIAGNOSE`
- H2: `Where does your enterprise sit on the maturity radar?`
- Body: `Most organizations score themselves higher than they are. Run the eAi.OS Maturity Assessment to plot your radar across the five layers and the Control Plane. 20 questions. 10 minutes. Honest answer.`
- Visual: faint preview of a 5-axis radar chart (no real data) with a placeholder shape — pulled forward as a real, animated radar on the assess page.
- CTAs:
  - Primary: `Run the assessment →` → /assess
  - Ghost: `See what scoring looks like →` → /framework#maturity

**Section 6 — Industry proof (paper)**
- Section label: `05 — INDUSTRY PROOF`
- H2: `Same operating system. Different stakes.`
- Three columns, each a card:
  - **Healthcare** (anonymized: "A 12-hospital Midwest health system")
    - Move: Level 2.1 → 4.7 in 12–15 months
    - Outcomes: Documentation time -42% · Readmissions -5.3pp · $14.7M annualized EBIT uplift
    - CTA: `Healthcare playbook →` /industries#healthcare
  - **Financial services** (anonymized: "A major U.S. bank with insurance operations")
    - Move: Level 2.4 → 4.6 in 18 months
    - Outcomes: Fraud losses -38% ($127M) · Lending decisions 11 days → <3 min · $243M total annualized P&L
    - CTA: `Finance playbook →` /industries#finance
  - **Manufacturing & retail** (anonymized: "A Fortune 500 industrial manufacturer with retail operations")
    - Move: Level 2.3 → 4.8 in 15 months
    - Outcomes: Unplanned downtime -47% · Forecast accuracy 68% → 91% · $287M annualized
    - CTA: `Operations playbook →` /industries#operations

**Section 7 — Final CTA (black, full-bleed)**
- Eyebrow: `2026.08.02 — EU AI ACT HIGH-RISK ENFORCEMENT`
- H1-scale headline: `The regulatory clock is not waiting.`
- Body: `Run the assessment. Get your radar. Get a personalized 90-day plan to close the gap.`
- CTAs:
  - Primary: `Run the assessment →` /assess
  - Ghost: `Pre-order the book →` /about#book

---

### 2.2 Framework — `framework.html`

**SEO**
- Title: `The eAi.OS Framework — Five Layers + Control Plane`
- Meta: `The complete architectural framework. Five layers (Data Fabric, AI Platform, AI Products & Agents, Governance, Business Integration) plus the Control Plane kernel. With healthcare-anchored implementation patterns.`

**Section 1 — Page hero**
- Eyebrow: `THE FRAMEWORK · v2026`
- H1: `Five layers. One Control Plane. One operating system.`
- Lead: `Just as Linux manages hardware, processes, and security, eAi.OS manages data, models, products, governance, integration, and agents. This is the canonical architecture.`

**Section 2 — Interactive expandable diagram**
- Section label: `00 — ARCHITECTURE`
- H2: `Read top-down or bottom-up. The dependencies are explicit.`
- Visual: full-width 5-layer stack with Control Plane bloom above. Each layer is an accordion — click to expand inline. Right side of each layer shows a tiny "L0X" mono badge.
- Behavior: collapsed by default; clicking opens the layer detail in place; only one open at a time; shift-click opens multiple.

**Section 3 — Layer 1: Data Fabric**
- Eyebrow: `L01 — TEAL SIGNAL`
- H2: `Data Fabric — the trusted, real-time, interoperable foundation.`
- Body (verbatim from book): Everything in eAi.OS rests on data that is accurate, fresh, governed, and instantly accessible. Without this layer, even the best models hallucinate on stale or siloed information.
- Subhead: `Components`
  - Real-time streaming pipelines — Kafka · Flink · Spark Structured Streaming
  - Automated quality + observability — Great Expectations · Monte Carlo · Anomalo
  - Enterprise metadata catalog and lineage — DataHub · Collibra · Unity Catalog
  - Interoperability engine — FHIR R5 in healthcare; semantic layers cross-domain
  - Hybrid vector + tabular lakehouse — Delta Lake + Pinecone/Weaviate
  - Zero-copy access patterns
- Subhead: `Implementation patterns`
  - Domain-owned data products (data mesh)
  - Dual-write real-time + batch architecture
  - Automated lineage graphs that answer "where did this prediction come from?" in <10s
  - Edge ingestion for IoT/wearables
- Subhead: `Healthcare anchor`
  - "A Midwest health system connected Epic, Cerner, and three payer claims systems via FHIR R5. Population-health models that previously failed on fragmented data now run with 94% accuracy and sub-second latency. Readmissions dropped 18% in year one."
- Subhead: `2026–2028 outlook`
  - Vector search becomes table stakes. Wearable + ambient sensor data explodes. EU AI Act high-risk rules require documented data provenance. Agentic systems demand sub-100ms freshness.

**Section 4 — Layer 2: AI Platform**
- Eyebrow: `L02 — TEAL SIGNAL`
- H2: `AI Platform — the production engine.`
- Body: The MLOps factory that turns experiments into continuously improving, observable, cost-controlled systems at scale.
- Components: Distributed training (K8s + Ray, Vertex AI, SageMaker); centralized feature store (Feast, Tecton); model registry + serving (MLflow, Seldon, KServe); vector DB cluster with hybrid search; MLOps with GitOps (ArgoCD + MLflow); drift detection, A/B testing, canary rollouts, cost gates.
- Patterns: GitOps for everything · automated retraining triggers based on drift or business KPI · multi-region multi-cloud serving with failover · inference cost dashboards that auto-scale or pause non-value models.
- Healthcare anchor: "Radiology AI platforms now manage 300+ FDA-cleared models. Continuous retraining keeps performance above 97% while cutting inference costs 40%."
- Outlook: Agentic platforms dominate. Multimodal training standard. Serverless and edge inference power real-time clinical decisions.

**Section 5 — Layer 3: AI Products & Agents**
- Eyebrow: `L03 — NEUTRAL SIGNAL`
- H2: `AI Products & Agents — from models to measurable value.`
- Body: Raw models become consumable products, copilots, and autonomous agents users actually love and trust.
- Components: AI product framework with AI-specific OKRs · experimentation engine (bandits, Optuna, human feedback loops) · copilot & agent orchestration (LangChain, CrewAI, AutoGen) · human-in-the-loop + progressive autonomy UX · telemetry + closed-loop feedback.
- Patterns: Dedicated AI product triad (Product Manager + AI Engineer + Domain UX) · shadow-mode rollout before production · multi-agent workflows.
- Healthcare anchor: "Physician copilots for ambient documentation are used by 81% of doctors — adoption doubled in 18 months, documentation time cut 40%."
- Outlook: Shift from copilots to full decision agents. Multi-agent systems handle end-to-end clinical and revenue cycle workflows autonomously.

**Section 6 — Layer 4: AI Governance**
- Eyebrow: `L04 — ORANGE SIGNAL`
- H2: `AI Governance — the non-negotiable shield.`
- Body: Trustworthy, explainable, compliant AI at enterprise scale — not as an afterthought, but as infrastructure.
- Components: Explainability stack (SHAP, LIME, counterfactuals, attention maps) · bias detection (AIF360, Fairlearn) · automated audits and risk registers · governance-as-code policy engine · AI ethics workflows + incident response · full audit trails per prediction.
- Patterns: CI/CD gates that block promotion without governance sign-off · continuous compliance against EU AI Act and Colorado AI Act · red-team exercises for high-risk use cases.
- Regulatory callout: `EU AI Act high-risk obligations enforceable 2 August 2026.` `Colorado algorithmic discrimination rules already live.`
- Healthcare anchor: "One system passed its first EU AI Act high-risk audit on day one because governance was embedded from Layer 1 upward."
- Outlook: Automated governance platforms become mandatory. Chief AI Risk Officers report to boards. Agentic systems require real-time oversight.

**Section 7 — Layer 5: AI Business Integration**
- Eyebrow: `L05 — EMERALD SIGNAL`
- H2: `AI Business Integration — where value actually hits the P&L.`
- Body: AI stops being a technology initiative and becomes how the business runs. This is where 95% of initiatives die their quietest death — not from bad tech, but from bad integration.
- Components: Decision intelligence platforms · workflow orchestration (Camunda, Temporal + AI agents) · AI-powered operational dashboards with prescriptive insights · ROI measurement frameworks · workforce transformation playbooks.
- Patterns: Process mining + AI redesign · prescriptive (not just predictive) decision engines · KPI-linked AI scorecards on every executive dashboard · human + agent hybrid workflows · value-stream funding (not "AI projects") · closed-loop business feedback into Layer 2 retraining.
- Healthcare anchor: "Population health and revenue cycle platforms deliver measurable EBIT impact. The Midwest health system's revenue cycle days dropped from 58 to 34 — $14.7M annualized EBIT uplift."
- Outlook: Autonomous enterprises emerge. AI agents self-optimize clinical pathways, supply chains, and financial operations.

**Section 8 — The Control Plane (deep dive, full bleed black)**
- Eyebrow: `THE KERNEL · CYAN SIGNAL`
- H1: `The Control Plane.`
- Lead: `Sits above the five layers. The single intelligent kernel that keeps everything in harmony.`
- What it orchestrates (5 sub-cards):
  - **Strategy alignment** — portfolio prioritization across the five layers
  - **Cross-layer policy enforcement** — security, governance, lifecycle policies as code
  - **Model lifecycle** — from idea to retirement, end-to-end
  - **Observability & alerting** — single pane across all layers
  - **Agent orchestration** — multi-agent coordination with policy guardrails
- Closing: `It is the difference between owning an operating system and owning a pile of expensive parts.`

**Section 9 — Maturity Model + Radar (paper)** — anchor `#maturity`
- Section label: `MATURITY · 5 LEVELS`
- H2: `Five levels. One radar. Total clarity.`
- Body: The eAi.OS Maturity Model is a five-axis radar — one axis per layer, with the Control Plane at the center. Each axis is scored 1.0–5.0. Your shape on the radar instantly reveals where you'll break.
- Five level cards:
  - **L1 — Ad Hoc** · `1.0–1.8` · Scattered pilots. Shadow AI. No central platform. Most projects die in pilot purgatory. The 95% zone.
  - **L2 — Platformized** · `2.0–2.9` · Centralized MLOps, feature stores, vector DBs. Models still treated as science projects. Governance bolted on. Where most "high-maturity" Gartner scorers actually sit.
  - **L3 — Productized & Agentic** · `3.0–3.7` · Copilots, agents, products with feedback loops. Multi-agent orchestration begins. Governance still inconsistent. The dangerous middle.
  - **L4 — Governed & Compliant** · `3.8–4.5` · All five layers integrated. Control Plane enforces policy automatically. EU AI Act + Colorado ready. Models from lab to production in days.
  - **L5 — Autonomous & Self-Optimizing** · `4.6–5.0` · AI is enterprise infrastructure. Agents self-heal, self-retrain, self-orchestrate. The 5% advantage. Permanent moat.
- CTA: `Run the assessment →` /assess

---

### 2.3 Maturity Assessment — `assess.html`

**SEO**
- Title: `eAi.OS Maturity Assessment — Plot Your Radar in 10 Minutes`
- Meta: `20 questions. Per-layer scoring. Personalized 90-day recommendations. The diagnostic CIOs are running before EU AI Act enforcement on August 2, 2026.`

**Section 1 — Intro**
- Eyebrow: `MATURITY ASSESSMENT · 20 QUESTIONS · ~10 MINUTES`
- H1: `Plot your eAi.OS maturity radar.`
- Lead: `Five layers and the Control Plane. Score each on a 1–5 scale based on what's actually true today, not what's on the slide. The radar shape is the most honest conversation your AI steering committee will have all year.`
- Three cards (what you'll get):
  - `Animated radar chart` — your shape across all six axes
  - `Per-layer scores + insights` — what each axis reveals
  - `Personalized 90-day plan` — generated from your specific gaps
- CTA: `Begin assessment →`

**Section 2 — Quiz shell**
- Top: progress bar (`Question 7 of 20`) + section label (`Layer 03 · AI Products & Agents`)
- Center: question card with statement + 5-point scale
  - Scale labels: `Never true (1)` · `Rarely (2)` · `Sometimes (3)` · `Mostly (4)` · `Always true (5)`
- Bottom: `← Previous` / `Next →` (right side primary), keyboard nav (←/→/1–5)
- Persistence: localStorage by question index + answers
- Scoring: per-layer average; Control Plane is its own axis (3 questions)

**Section 3 — Results**
- Top: maturity tier headline
  - `< 2.0` → `Level 1 — Ad Hoc. You're in the 95% zone.`
  - `2.0–2.9` → `Level 2 — Platformized. The engineering layer is there. Nothing else is.`
  - `3.0–3.7` → `Level 3 — Productized & Agentic. The dangerous middle.`
  - `3.8–4.5` → `Level 4 — Governed & Compliant. Regulatory safe zone.`
  - `4.6+` → `Level 5 — Autonomous & Self-Optimizing. The 5% advantage.`
- Animated radar chart (SVG, 6-axis: 5 layers + Control Plane in center)
  - Axes: Data Fabric · AI Platform · Products & Agents · Governance · Business Integration · Control Plane
  - Two shapes drawn: your shape (cyan) and a Level 4 reference shape (faint dashed white)
- Per-layer cards (6 of them, one per axis): score (e.g. `2.6 / 5.0`), tier label (`Platformized`), one-paragraph insight specific to that score range, top weakness highlighted.
- Personalized 90-day plan (Claude-generated):
  - Three phases (Day 1–30, 31–60, 61–90)
  - Each phase: 3–5 bullets tailored to the user's lowest-scoring axes
  - Generated via `window.claude.complete` with answers + scores as context
  - Rules-based fallback per maturity tier if Claude call fails
- Email-gated PDF download:
  - Inline form: `Email me the full PDF report` → email field + submit
  - On submit, generate a print-styled `report.html` with their data and trigger window.print()
  - Results page itself is visible without email

**Section 4 — Next step**
- Pull-quote: `"The shape on the radar is the most honest conversation you will have all year." — Ch 2`
- CTAs:
  - Primary: `See the 90-day roadmap in detail →` /roadmap
  - Ghost: `Get the framework →` /framework

---

### 2.4 The 20-question quiz (full text + scoring)

Each question scored 1–5. Group of questions averaged into the layer's score. Six axes total: 5 layers + Control Plane. 20 questions = 3–4 per axis.

**Layer 01 — Data Fabric (4 questions)**
1. *Real-time, governed data is available to every AI initiative with sub-5-second latency.*
2. *Automated quality gates and observability alerts catch issues before models do.*
3. *Full data lineage for any prediction can be traced in under 30 seconds.*
4. *Data is interoperable across our major systems (FHIR/API/semantic layer in production, not on a roadmap).*

**Layer 02 — AI Platform (3 questions)**
5. *All production models are managed through GitOps with automated promotion gates.*
6. *Drift detection and automated retraining are running in production today.*
7. *We have a centralized feature store and model registry — one of each, used by every team.*

**Layer 03 — AI Products & Agents (3 questions)**
8. *Dedicated AI Product Triads (Product + Engineering + Domain UX) own each major AI initiative.*
9. *Agents are rolled out with progressive autonomy (shadow → co-pilot → supervised → autonomous).*
10. *Closed-loop user feedback flows back into model retraining automatically.*

**Layer 04 — AI Governance (4 questions)**
11. *Governance-as-code is enforced at every model promotion — no manual gates.*
12. *Bias and explainability metrics are monitored continuously, not at audit time.*
13. *We have a documented map of our AI portfolio against EU AI Act high-risk categories.*
14. *Every prediction in a high-stakes workflow has a full audit trail tied to its training data.*

**Layer 05 — AI Business Integration (3 questions)**
15. *AI capabilities are embedded in redesigned workflows, not bolted onto existing ones.*
16. *Executive dashboards show direct AI contribution to revenue, cost, or outcomes.*
17. *Workflow ownership has shifted to value-stream owners, not IT or innovation labs.*

**Control Plane (3 questions)**
18. *We have a single Control Plane that enforces policy across all layers automatically.*
19. *Model lifecycle, observability, and security are visible in one dashboard the C-suite trusts.*
20. *Agent orchestration uses the same governance rigor as traditional production systems.*

**Scoring logic**
- Per axis = `mean(answers in that axis)`
- Overall maturity = `mean(all 20 answers)`
- Tier mapping:
  - `≤ 2.0` → L1 Ad Hoc
  - `2.1–3.0` → L2 Platformized
  - `3.1–3.7` → L3 Productized & Agentic
  - `3.8–4.5` → L4 Governed & Compliant
  - `≥ 4.6` → L5 Autonomous & Self-Optimizing
- Lowest two axes flagged as "danger gaps" in the results.

---

### 2.5 Industries — `industries.html`

**SEO**
- Title: `eAi.OS Industry Playbooks — Healthcare, Financial Services, Operations`
- Meta: `Same operating system. Different stakes. Anonymized case studies and layer-by-layer playbooks for healthcare, financial services & insurance, and enterprise operations.`

**Section 1 — Page hero**
- Eyebrow: `INDUSTRY PLAYBOOKS`
- H1: `Same operating system. Different stakes.`
- Lead: `Whether the stakes are patient outcomes, regulatory fines, or service levels, eAi.OS is the same five layers and the same Control Plane. The playbooks differ in what gets weighted.`
- Tab nav (sticky): `Healthcare` · `Financial services & insurance` · `Manufacturing & operations`

**Section 2 — Healthcare** (anchor `#healthcare`)
- H2: `Healthcare — where eAi.OS delivers breakthrough outcomes.`
- The case (anonymized):
  - **A 12-hospital Midwest health system. CIO led a turnaround in 12–15 months.**
  - Baseline: 47 fragmented pilots · physician documentation taking 40% of time · readmissions 18.4% · denial rate 14.2% · maturity Level 2.1
  - After: documentation time -42% · readmissions -5.3pp to 13.1% · revenue cycle days 58→34 · denials 14.2%→8.1% · $14.7M annualized EBIT uplift · EU AI Act high-risk audit passed with zero findings · Level 4.7
- Layer-by-layer mapping (5 short blocks):
  - L01: FHIR R5 across Epic, Cerner, three payer systems
  - L02: Centralized MLOps for radiology + clinical prediction; drift critical when populations shift monthly
  - L03: Ambient documentation copilots, prior-auth agents, population-health orchestration
  - L04: Explainability panels in every clinical UI; continuous bias monitoring across demographic groups
  - L05: Embedded into revenue cycle, care coordination, command centers
- Three high-impact use cases (cards):
  - **Ambient clinical intelligence** — voice-first multi-agent (listen → summarize → suggest orders) — 40–50% documentation time cut
  - **Population health & readmission prevention** — FHIR + claims + SDoH in hybrid lakehouse — closed-loop on CMS penalties
  - **End-to-end revenue cycle** — multi-agent (auth → coding → submission → appeal) — denials -35–45%, A/R days dramatically improved

**Section 3 — Financial services & insurance** (anchor `#finance`)
- H2: `The same operating system that protects patients protects capital.`
- The case (anonymized):
  - **A major U.S. bank with significant insurance operations. 18-month transformation.**
  - Baseline: 60+ fragmented initiatives · rising fraud losses · loan underwriting 9–14 days · maturity Level 2.4
  - After: fraud detection 97.8% accuracy, fraud losses -38% ($127M) · auto loan decisions 11 days → <3 min · claims STP 31%→82% · $84M efficiency gains · $243M total annualized P&L · Level 4.6
- Layer-by-layer:
  - L01: Real-time transaction streams + customer 360 + alternative data
  - L02: Continuous retraining on emerging fraud patterns; cost gates
  - L03: Real-time fraud agents; underwriting copilots; claims multi-agent workflows
  - L04: Heavy weight on fairness, EU AI Act high-risk, Colorado algorithmic discrimination
  - L05: Lending decisions, trading desks, claims, customer onboarding — measured in basis points and loss ratios
- Three use cases:
  - **Real-time fraud detection & response** — multi-agent (detect → investigate → block/escalate) — 25–45% fraud loss reduction
  - **Intelligent underwriting & pricing** — turnaround days → minutes
  - **End-to-end claims processing** — STP rates above 80%, cycle time -50–70%

**Section 4 — Manufacturing & operations** (anchor `#operations`)
- H2: `The ultimate scale test.`
- The case (anonymized):
  - **A Fortune 500 industrial manufacturer with integrated retail. 15-month transformation.**
  - Baseline: 35+ disconnected pilots · inventory turns 4.2× · 12% unplanned downtime · $180M annual disruption cost · maturity Level 2.3
  - After: unplanned downtime -47% · forecast accuracy 68%→91% · inventory turns 7.8× · disruption cost -62% ($112M) · same-store sales +12% · conversion +19% · $287M annualized · Level 4.8
- Layer-by-layer:
  - L01: IoT/OT + ERP (SAP, Oracle) + WMS + CRM + external signals (weather, geopolitics, shipping)
  - L02: Forecasting, anomaly detection, optimization, computer vision; edge inference for factory floor
  - L03: Predictive maintenance · demand forecasting · routing · retail personalization · shelf optimization
  - L04: Explainability for pricing/inventory; bias monitoring in segmentation/dynamic pricing; safety-critical audit trails
  - L05: Embedded into S&OP, production scheduling, warehouse execution, customer journeys
- Three use cases:
  - **Predictive maintenance & asset optimization** — 30–50% downtime reduction
  - **Intelligent supply chain & demand planning** — multi-echelon forecast + multi-agent orchestration — turns +25–40%, stockouts -60%
  - **Retail & customer intelligence** — dynamic pricing + personalization — same-store sales +8–15%

**Section 5 — Closing CTA**
- H2: `The pattern holds.`
- Body: `One operating system. Three industries. The architecture is the same. The economics are real.`
- CTA: `Run the assessment for your industry →` /assess

---

### 2.6 90-Day Roadmap — `roadmap.html`

**SEO**
- Title: `The 90-Day eAi.OS Implementation Roadmap`
- Meta: `From pilot purgatory to Level 4 in 90 days. Phase-by-phase, week-by-week, layer-by-layer. The exact roadmap from Chapter 16.`

**Section 1 — Hero**
- Eyebrow: `IMPLEMENTATION · 90 DAYS`
- H1: `From Level 1 to Level 4 in 90 days.`
- Lead: `The journey from pilot purgatory to governed, compliant AI does not take years. With disciplined execution, it takes one quarter. Level 5 typically follows in 12–18 months.`
- Three principles (mono callouts):
  - `01 — Speed beats perfection in the first 90 days.`
  - `02 — Governance and the Control Plane are built from Day 1, never bolted on.`
  - `03 — Every milestone must deliver measurable business value, not just technical progress.`

**Section 2 — Phase 1: Days 1–30 (Foundation)**
- Eyebrow: `PHASE 01 · LAYERS 01–02 · DAYS 1–30`
- H2: `Foundation — diagnose, align, build the core.`
- Two-column timeline:
  - **Week 1–2 — Diagnosis, alignment & team formation**
    - Run the full eAi.OS Maturity Assessment. Plot the radar.
    - Select one high-value pilot value stream (revenue cycle, population health, fraud, supply chain).
    - Form the tiger team: AI Platform Lead, Data Engineering Lead, AI Product Lead, Governance Lead, Business Owner.
    - Secure executive sponsor and lock 90-day funding.
  - **Week 3–4 — Build Layer 1: Data Fabric (pilot scope)**
    - Stand up real-time pipelines for the pilot value stream.
    - Quality gates + observability live (Great Expectations or Monte Carlo).
    - Lineage graph functional for the pilot data.
  - **Week 5–6 — Build Layer 2: AI Platform**
    - Production MLOps environment (K8s + Ray, feature store, MLflow registry).
    - GitOps pipelines + basic drift detection.
    - First model promoted from sandbox to staging.
- Day 30 milestone block: `Layers 01–02 live for the pilot. Maturity radar updated — Layers 1–2 reach 3.2+.`

**Section 3 — Phase 2: Days 31–60 (Productization & Protection)**
- Eyebrow: `PHASE 02 · LAYERS 03–04 · DAYS 31–60`
- H2: `Productization & protection — make it usable, make it safe.`
- Timeline:
  - **Week 7–8 — Layer 3: AI Products & Agents**
    - Form the AI Product Triad (PM + AI Engineer + Domain UX).
    - Design progressive autonomy UX (shadow → co-pilot → supervised).
    - First agent in shadow mode.
  - **Week 9–10 — Layer 4: AI Governance**
    - Deploy governance-as-code; integrate policy checks at every promotion gate.
    - Implement explainability, bias monitoring, full audit trails.
    - Map AI portfolio against EU AI Act high-risk categories. Run first red-team exercise.
- Day 60 milestone: `Working AI product/agent in shadow or co-pilot mode. Governance shield active and automated. Strong progress in Layers 3–4.`

**Section 4 — Phase 3: Days 61–90 (Value & Orchestration)**
- Eyebrow: `PHASE 03 · LAYER 05 + CONTROL PLANE · DAYS 61–90`
- H2: `Value realization & orchestration — the kernel goes live.`
- Timeline:
  - **Week 11–12 — Layer 5: AI Business Integration**
    - Redesign the workflow with the AI capability embedded.
    - Build the decision intelligence dashboard and AI-specific ROI scorecard.
    - Controlled production rollout.
  - **Week 13 — Activate the Control Plane**
    - Connect all five layers into the unified Control Plane.
    - Automated policy enforcement, cross-layer observability, executive reporting.
    - Establish the operating cadence.
  - **Final week — Measurement, lessons, celebration**
    - Capture before/after metrics — technical health and business outcomes.
    - Lessons-learned session. Document the repeatable playbook for value stream #2.
    - Public internal launch + executive briefing.
- Day 90 milestone: `One production AI capability delivering measurable ROI (typically 3–8× return in year one). All five layers live, Control Plane orchestrating, organization at Level 4.`

**Section 5 — Beyond 90 days**
- H2: `Months 4–24 — scale, standardize, autonomize.`
- Three phases:
  - **Months 4–6** — Roll the proven playbook to value streams #2 and #3.
  - **Months 7–12** — Enterprise-wide platform consolidation and standardization.
  - **Year 2** — Push toward Level 5 with self-optimizing agents and processes.

**Section 6 — CTA**
- H2: `Run the assessment first. Then start the clock.`
- CTA: `Begin assessment →` /assess

---

### 2.7 Resources — `resources.html`

**SEO**
- Title: `Resources — Whitepaper, Book, Toolkit, Glossary`
- Meta: `The companion resource library. Implementation blueprint, architecture posters, ROI calculators, governance policies, and the complete glossary.`

**Section 1 — Hero**
- Eyebrow: `RESOURCES`
- H1: `The companion library.`
- Lead: `Everything that makes eAi.OS executable in your organization. Templates, playbooks, technical references, and the complete glossary.`

**Section 2 — Featured (3 cards)**
- **Whitepaper** — `eAi.OS: The Architectural Framework for Enterprise AI in 2026` — 24 pages — `Download PDF →` (email gate)
- **The book** — `Hardcover · ebook · audio. The complete blueprint.` — `Pre-order →` `Free chapter →`
- **Maturity toolkit** — `Self-assessment + 90-day gap closure planner + ROI calculators` — `Get the toolkit →` (email gate)

**Section 3 — Visual assets (grid)**
- Architecture poster (one-slide) — `View / download`
- Architecture poster (detailed, annotated) — `View / download`
- Maturity radar generator (interactive web tool) — `Open tool →`
- Before/After transformation infographics — `View →`

**Section 4 — Templates & playbooks**
- 90-Day Roadmap Tracker (Excel + Asana template)
- AI Product Canvas & Triad Charter
- Governance Policy Library — 20+ ready-to-use rules
- Change Management Sprint Playbook

**Section 5 — Technical references**
- 50-page Implementation Blueprint
- GitOps + MLOps Pipeline Reference Architectures
- Vendor-Neutral Tech Stack Guide (updated annually)

**Section 6 — Measurement tools**
- Healthcare ROI Calculator
- Banking ROI Calculator
- Manufacturing ROI Calculator
- Retail ROI Calculator
- Executive AI Value Dashboard Template

**Section 7 — Glossary**
- Searchable A–Z list. Render the most important 30 terms inline; full 120+ in expandable panel.
- Sample (real terms from the book):
  - **Control Plane** — The intelligent kernel that orchestrates strategy, security, policy, lifecycle, and observability across the five layers of eAi.OS.
  - **Data Fabric** — The trusted, real-time, interoperable foundation. Layer 1.
  - **EU AI Act** — High-risk obligations enforceable 2 August 2026.
  - **FHIR (Fast Healthcare Interoperability Resources)** — Standard for exchanging healthcare information; the gold-standard interoperability layer in healthcare Data Fabric.
  - **GitOps** — Operational model that uses Git as the single source of truth for declarative infrastructure and model deployments.
  - **Governance-as-Code** — Encoding governance policies (bias thresholds, explainability requirements, approval gates) so they're auto-enforced in CI/CD.
  - **High-Risk AI System** — Under the EU AI Act, an AI system whose use may pose significant risk to health, safety, or fundamental rights.
  - **Maturity Radar** — The five-axis chart (one per layer + Control Plane center) that diagnoses your eAi.OS state.
  - **Pilot Purgatory** — The pattern where AI experiments never reach production; the trap that catches 95% of initiatives.
  - **Progressive Autonomy** — Rollout pattern: shadow → co-pilot → supervised → autonomous.

---

### 2.8 About / Book — `about.html`

**SEO**
- Title: `About — Ganesh Kumaran Ramalingam, author of eAi.OS`
- Meta: `The architect behind eAi.OS. Healthcare AI architecture, Duke Fuqua MBA, 20+ years of enterprise platforms. Pre-order the book.`

**Section 1 — Author hero**
- Eyebrow: `THE ARCHITECT`
- H1: `Ganesh Kumaran Ramalingam.`
- Lead: `Healthcare AI architect. Duke Fuqua MBA. 20+ years building enterprise platforms. The author of eAi.OS — the operating system that turns AI chaos into enterprise infrastructure.`
- Right column: photo placeholder (mono outline, "AUTHOR PORTRAIT — TBD")

**Section 2 — Bio**
- Three-paragraph bio drawing on book section "10. Your Unfair Advantage":
  - Healthcare AI architecture expertise + Duke Fuqua MBA strategy lens + real population health research + 20+ years enterprise platforms.
  - Almost no author combines deep technical architecture, regulatory fluency (2026 rules), and proven business transformation.
  - This isn't theory. It's the OS he's already helped deploy.

**Section 3 — The book** (anchor `#book`)
- Eyebrow: `THE BOOK · 2026`
- H1: `The Enterprise AI Operating System.`
- Subtitle: `The complete architectural and organizational blueprint for scalable, governed, value-generating AI in 2026 and beyond.`
- Two-column:
  - Left: book cover placeholder (mono outline)
  - Right: 16-chapter contents (collapsed); two CTAs:
    - Primary: `Pre-order →`
    - Ghost: `Get the free chapter →` (email gate)
- Endorsements row (placeholder): `Healthcare CTOs · Gartner analysts · Duke Fuqua network · HIMSS speakers — TBD`

**Section 4 — Speaking & workshops**
- Cards:
  - **Keynote** — `Conference + corporate keynote on eAi.OS — request →`
  - **Executive workshop** — `Half-day or full-day with leadership team — request →`
  - **Implementation engagement** — `90-day eAi.OS implementation accelerator — request →`

**Section 5 — Contact**
- Form: name, work email, organization, message.
- Mono footer line: `For media, partnership, or speaking inquiries.`
- Direct links (mono row):
  - `LinkedIn — linkedin.com/in/ganeshkumaranramalingam` → https://www.linkedin.com/in/ganeshkumaranramalingam/
  - `Personal site — ganeshramalingam.us` → https://ganeshramalingam.us

---

## 3. Component specifications

| Component | Spec |
|---|---|
| **Button — primary** | White on black (or black on paper), 2px corner, 14/22 padding, hairline border on press, mono-arrow `→` slides 3px on hover |
| **Button — ghost** | Transparent, hairline border, color shifts to text color on hover |
| **Tag/chip** | Mono uppercase, 11px, 6×6px signal dot at left, 1px border, 6/10 padding, no fill |
| **Stat block** | Number 56–96px (clamp), mono caption uppercase tracked 0.08em, hairline cell separator |
| **Layer row** | 64px num column · name + mono description · signal dot right; row hover background `#0A0A0A` (dark) / `#F2F2F2` (paper) |
| **Section header** | 240px label rail (mono, uppercase) + H2; bottom hairline separator |
| **Card** | No rounded corners, 1px hairline border, 28px padding, 1px gap grid for groups |
| **Input** | No fill, hairline bottom border, focus shifts border to fg color, no box-shadow |
| **Topbar** | 18px y-padding, sticky, 65% black + 12px backdrop blur, hairline bottom |
| **Footer** | 4-column on desktop, hairline rules, mono build line at bottom-right |
| **Radar chart (assess)** | 6-axis SVG, animated polygon path draw on reveal, dual-shape (user + L4 reference) |
| **Layer stack (signature)** | 5 stacked rows, control plane bloom above, scroll-driven reveal one row at a time |

## 4. Conversion-optimization recommendations

1. **Single primary CTA** — Run the assessment. Everything else is secondary. Repeat it 3–5× on the homepage, in the topbar, in the footer.
2. **Sticky topbar CTA** on every page except the assessment page itself.
3. **Soft email capture** in resources, hard gate on PDF deliverables only.
4. **Results page is the conversion engine** — make the radar shareable (Save image · Copy link), drive to roadmap and book.
5. **Stat-led content** — every claim ties back to MIT/McKinsey/Gartner/Deloitte/EU AI Act, never to vague "industry research."
6. **Anonymized cases > named logos** — the case bullets do more work than fake brand walls.
7. **Author legitimacy** — surface Ganesh's credentials early on /about and in the footer "About" link.
8. **Regulatory urgency** — `2026.08.02 — EU AI Act high-risk enforcement` callout in the footer of every page.
9. **Single visual signature** — the Control Plane bloom + 5-layer stack appears on home, framework, assess. Repetition = recognition.
10. **No nav dropdowns** — flat top-level only. CIOs scan; they don't hunt.

---

## 5. Build order (Phase 2+ onward)

1. `index.html` (homepage) — built last in pure-CSS form so the signature visual is established first
2. **Phase 2 first:** signature 5-layer + Control Plane component as a reusable React fragment. Then place it on the homepage, then framework, then assess.
3. `framework.html` — reuses the signature component
4. `assess.html` + quiz logic + results + Claude integration
5. `industries.html` (tabs)
6. `roadmap.html` (timeline)
7. `resources.html` + `about.html` (parallel)
8. Polish + a11y + Tweaks panel
