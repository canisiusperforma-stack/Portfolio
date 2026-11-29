/** Alternative légère (sans WebGL) pour mobile / prefers-reduced-motion. */
export function LightOrb() {
  const labels = ["Python", "Docker", "MLflow", "K8s"];

  return (
    <div className="relative grid h-full w-full place-items-center" aria-hidden="true">
      <div className="relative h-72 w-72 sm:h-96 sm:w-96">
        {/* Halo central */}
        <div className="absolute inset-[22%] rounded-full bg-gradient-to-br from-electric/35 via-cyan-glow/20 to-violet-glow/30 blur-3xl orb-pulse" />

        {/* Orbites */}
        <div className="absolute inset-0 rounded-full border border-cyan-glow/15 orb-spin">
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-glow shadow-[0_0_12px_#00E5FF]" />
        </div>
        <div className="absolute inset-[12%] rounded-full border border-electric/20 orb-spin-reverse">
          <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-electric" />
        </div>
        <div className="absolute inset-[26%] rounded-full border border-violet-glow/25 orb-spin">
          <span className="absolute left-[10%] top-1/2 h-1.5 w-1.5 rounded-full bg-violet-glow" />
        </div>

        {/* Coeur */}
        <div className="absolute inset-[38%] rounded-full border border-white/15 bg-void/60 shadow-[inset_0_0_30px_rgba(0,229,255,0.15)] orb-float" />
        <div className="absolute inset-[45%] rounded-full bg-cyan-glow/25 blur-md orb-pulse" />

        {/* Nœuds technologiques */}
        {labels.map((label, index) => (
          <span
            key={label}
            className="absolute rounded-full border border-white/10 bg-void/80 px-2.5 py-1 font-mono text-[9px] tracking-widest text-muted uppercase backdrop-blur-sm orb-float"
            style={{
              top: index % 2 === 0 ? "4%" : "88%",
              left: index < 2 ? "2%" : "70%",
              animationDelay: `${index * 0.6}s`,
            }}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

export default LightOrb;
