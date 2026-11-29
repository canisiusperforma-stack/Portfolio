/** Visualisations techniques originales (SVG), une par type de projet. */
export function ProjectVisual({ type, accent = "#00E5FF", className = "" }) {
  const common = `h-full w-full ${className}`;

  if (type === "analytics") {
    const bars = [46, 62, 38, 78, 55, 88, 70, 96, 64, 82];
    return (
      <svg viewBox="0 0 400 160" className={common} role="img" aria-label="Visualisation d'analyse de données">
        <defs>
          <linearGradient id="barGrad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor={accent} stopOpacity="0.08" />
            <stop offset="100%" stopColor={accent} stopOpacity="0.75" />
          </linearGradient>
        </defs>
        {[40, 80, 120].map((y) => (
          <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="rgba(255,255,255,0.05)" />
        ))}
        {bars.map((height, index) => (
          <rect
            key={index}
            x={18 + index * 38}
            y={140 - height}
            width="20"
            height={height}
            rx="3"
            fill="url(#barGrad)"
          />
        ))}
        <polyline
          points={bars.map((height, index) => `${28 + index * 38},${140 - height}`).join(" ")}
          fill="none"
          stroke={accent}
          strokeWidth="1.5"
          strokeOpacity="0.9"
        />
        <circle cx="200" cy="70" r="16" fill="none" stroke={accent} strokeOpacity="0.2" />
      </svg>
    );
  }

  if (type === "fleet") {
    const nodes = [
      [70, 80], [140, 45], [150, 115], [230, 70], [260, 125], [335, 85],
    ];
    return (
      <svg viewBox="0 0 400 160" className={common} role="img" aria-label="Visualisation d'un réseau de véhicules">
        <polyline
          points={nodes.map((n) => n.join(",")).join(" ")}
          fill="none"
          stroke={accent}
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />
        {nodes.map(([x, y], index) => (
          <g key={index}>
            <circle cx={x} cy={y} r="11" fill={accent} fillOpacity="0.08" stroke={accent} strokeOpacity="0.35" />
            <circle cx={x} cy={y} r="3.5" fill={accent} />
          </g>
        ))}
        <rect x="300" y="18" width="76" height="22" rx="11" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />
        <text x="338" y="33" textAnchor="middle" fill={accent} fontSize="9" fontFamily="monospace">FLOTTE · OK</text>
      </svg>
    );
  }

  if (type === "pipeline") {
    const blocks = ["DONNÉES", "ENTRAÎNEMENT", "SUIVI", "DÉPLOIEMENT"];
    return (
      <svg viewBox="0 0 400 160" className={common} role="img" aria-label="Visualisation d'un pipeline MLOps">
        {blocks.map((label, index) => {
          const x = 14 + index * 96;
          return (
            <g key={label}>
              <rect x={x} y="58" width="76" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={accent} strokeOpacity="0.35" />
              <text x={x + 38} y="84" textAnchor="middle" fill={accent} fontSize="9" fontFamily="monospace">{label}</text>
              {index < blocks.length - 1 && (
                <path d={`M ${x + 78} 80 L ${x + 94} 80`} stroke={accent} strokeOpacity="0.5" strokeWidth="1.5" markerEnd="url(#arrow)" />
              )}
            </g>
          );
        })}
        <defs>
          <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill={accent} fillOpacity="0.6" />
          </marker>
        </defs>
      </svg>
    );
  }

  // api (défaut)
  return (
    <svg viewBox="0 0 400 160" className={common} role="img" aria-label="Visualisation d'une API de prédiction">
      <rect x="24" y="34" width="150" height="92" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.1)" />
      <text x="40" y="56" fill={accent} fontSize="10" fontFamily="monospace">POST /predict</text>
      <text x="40" y="78" fill="rgba(248,250,252,0.5)" fontSize="9" fontFamily="monospace">{"{ \"features\": [...] }"}</text>
      <path d="M 184 80 L 216 80" stroke={accent} strokeOpacity="0.55" strokeWidth="1.5" />
      <path d="M 210 75 L 216 80 L 210 85" fill="none" stroke={accent} strokeOpacity="0.6" />
      <rect x="226" y="34" width="150" height="92" rx="10" fill="rgba(255,255,255,0.03)" stroke={accent} strokeOpacity="0.3" />
      <text x="242" y="56" fill={accent} fontSize="10" fontFamily="monospace">200 OK</text>
      <text x="242" y="78" fill="rgba(248,250,252,0.5)" fontSize="9" fontFamily="monospace">{"{ \"prediction\": 0.94 }"}</text>
      <circle cx="356" cy="106" r="4" fill={accent} />
    </svg>
  );
}

export default ProjectVisual;
