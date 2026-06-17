/* global React */
// LayerStack: the canonical eAi.OS 5-layer + Control Plane signature visual.
// Hover any layer to highlight. Pass `expandable` to allow click-to-expand.
// Tweakable knobs:
//   bloomIntensity: 0..1   (Control Plane glow strength)
//   bloomMotion:    'pulse' | 'static'
//   stackTreatment: 'rows' | 'tiles' | 'glyph'
//   showOrb:        bool   (false hides the orb entirely)

const { useState, useEffect, useRef } = React;

const LAYERS = [
  {
    id: 'L01',
    name: 'Data Fabric',
    desc: 'Real-time, interoperable, trusted foundation',
    detail: 'Streaming pipelines · automated quality · lineage · FHIR / semantic interoperability · hybrid vector + tabular lakehouse.',
    signal: 'teal',
  },
  {
    id: 'L02',
    name: 'AI Platform',
    desc: 'MLOps · feature stores · drift detection at scale',
    detail: 'Distributed training · feature store · model registry · serving · GitOps · drift detection · cost gates.',
    signal: 'teal',
  },
  {
    id: 'L03',
    name: 'AI Products & Agents',
    desc: 'Copilots, agents, decision engines users trust',
    detail: 'AI product triads · progressive autonomy · multi-agent orchestration · closed-loop feedback.',
    signal: 'neutral',
  },
  {
    id: 'L04',
    name: 'AI Governance',
    desc: 'EU AI Act · NIST RMF · audit trails',
    detail: 'Governance-as-code · bias detection · explainability · continuous compliance · red-team exercises.',
    signal: 'orange',
  },
  {
    id: 'L05',
    name: 'AI Business Integration',
    desc: 'Decision intelligence · workflow redesign · P&L',
    detail: 'Process redesign · prescriptive engines · KPI-linked scorecards · value-stream funding · workforce transformation.',
    signal: 'emerald',
  },
];

function ControlPlaneOrb({ intensity = 0.8, motion = 'pulse', size = 220 }) {
  const opacity = Math.max(0, Math.min(1, intensity));
  return (
    <div
      className={'cp-orb' + (motion === 'pulse' ? ' cp-pulse' : '')}
      style={{
        width: size,
        height: size,
        '--bloom-opacity': opacity,
      }}
      aria-hidden="true"
    >
      <div className="cp-grid" />
      <div className="cp-bloom" />
      <div className="cp-core" />
    </div>
  );
}

function LayerRow({ layer, idx, hover, onHover, onLeave, expandable, expanded, onToggle, theme }) {
  const isHover = hover === idx;
  return (
    <div
      className={
        'layer-row' +
        (isHover ? ' is-hover' : '') +
        (expanded ? ' is-expanded' : '')
      }
      onMouseEnter={() => onHover(idx)}
      onMouseLeave={onLeave}
      onClick={() => expandable && onToggle(idx)}
      role={expandable ? 'button' : undefined}
      tabIndex={expandable ? 0 : undefined}
    >
      <div className="layer-num">{layer.id}</div>
      <div className="layer-body">
        <div className="layer-name">{layer.name}</div>
        <div className="layer-desc">{layer.desc}</div>
        {expandable && expanded && (
          <div className="layer-detail">{layer.detail}</div>
        )}
      </div>
      <div className="layer-right">
        <span className={'signal-dot ' + layer.signal} />
      </div>
    </div>
  );
}

function LayerStack({
  bloomIntensity = 0.85,
  bloomMotion = 'pulse',
  stackTreatment = 'rows',
  showOrb = true,
  expandable = false,
  theme = 'dark',
  compact = false,
}) {
  const [hover, setHover] = useState(-1);
  const [expanded, setExpanded] = useState(-1);
  const onToggle = (i) => setExpanded((e) => (e === i ? -1 : i));

  return (
    <div className={'layer-stack theme-' + theme + (compact ? ' compact' : '')}>
      {showOrb && (
        <div className="cp-orb-mount">
          <ControlPlaneOrb
            intensity={bloomIntensity}
            motion={bloomMotion}
            size={compact ? 140 : 220}
          />
          <div className="cp-label">
            <div className="cp-eyebrow">CONTROL PLANE · CYAN</div>
            <div className="cp-title">The kernel</div>
            <div className="cp-sub">Strategy · policy · lifecycle · observability · agent orchestration</div>
          </div>
        </div>
      )}
      <div className={'layer-stack-rows treatment-' + stackTreatment}>
        {LAYERS.map((l, i) => (
          <LayerRow
            key={l.id}
            layer={l}
            idx={i}
            hover={hover}
            onHover={setHover}
            onLeave={() => setHover(-1)}
            expandable={expandable}
            expanded={expanded === i}
            onToggle={onToggle}
            theme={theme}
          />
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { LayerStack, ControlPlaneOrb, LAYERS });
