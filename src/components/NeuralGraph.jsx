const NODES = [
  { id: "data", x: 62, y: 196, r: 5, label: "DATA" },
  { id: "prep", x: 142, y: 128, r: 4, label: "PREP" },
  { id: "model", x: 232, y: 164, r: 7, label: "MODEL" },
  { id: "eval", x: 312, y: 92, r: 5, label: "EVAL" },
  { id: "ship", x: 366, y: 190, r: 4, label: "SHIP" },
  { id: "py", x: 206, y: 58, r: 3, label: "PY" },
];

const EDGES = [
  ["data", "prep"],
  ["prep", "model"],
  ["model", "eval"],
  ["eval", "ship"],
  ["prep", "py"],
  ["py", "model"],
  ["data", "model"],
  ["eval", "model"],
  ["ship", "model"],
];

const NODE_MAP = Object.fromEntries(NODES.map((node) => [node.id, node]));

export default function NeuralGraph() {
  return (
    <svg
      className="graph-svg"
      viewBox="0 0 420 260"
      preserveAspectRatio="xMidYMid meet"
      role="presentation"
      focusable="false"
    >
      <defs>
        <radialGradient id="graph-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#00F0FF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="graph-edge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#5B8CFF" stopOpacity="0.16" />
        </linearGradient>
      </defs>

      <circle cx="232" cy="150" r="124" fill="url(#graph-glow)" />

      <g className="graph-rings" aria-hidden="true">
        <circle cx="232" cy="150" r="92" />
        <circle cx="232" cy="150" r="128" className="graph-ring--dashed" />
      </g>

      <g className="graph-edges">
        {EDGES.map(([from, to], index) => {
          const a = NODE_MAP[from];
          const b = NODE_MAP[to];
          return (
            <line
              key={`${from}-${to}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              className="graph-edge"
              style={{ animationDelay: `${index * 0.45}s` }}
            />
          );
        })}
      </g>

      <g className="graph-nodes">
        {NODES.map((node, index) => (
          <g
            key={node.id}
            className={`graph-node${node.id === "model" ? " graph-node--core" : ""}`}
            style={{ "--delay": `${index * 0.42}s` }}
          >
            <circle cx={node.x} cy={node.y} r={node.r + 7} className="node-halo" />
            <circle cx={node.x} cy={node.y} r={node.r} className="node-core" />
            <text
              x={node.x}
              y={node.y + node.r + 15}
              textAnchor="middle"
              className="node-label"
            >
              {node.label}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
