"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Activity, BarChart3, Grid3X3, TrendingUp } from "lucide-react";
import { SectionShell } from "@/components/ui/SectionShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";

const TABS = [
  { id: "training", label: "Entraînement", icon: TrendingUp },
  { id: "compare", label: "Comparaison", icon: BarChart3 },
  { id: "matrix", label: "Matrice", icon: Grid3X3 },
  { id: "predict", label: "Prédiction", icon: Activity },
];

function computeLoss(epochs, learningRate) {
  return Array.from({ length: epochs }, (_, index) => {
    const progress = index / Math.max(1, epochs - 1);
    const decay = 2.4 * Math.exp(-learningRate * 12 * progress);
    const noise = Math.sin(index * 1.7) * 0.05 * (1 - progress);
    return Math.max(0.05, decay + noise);
  });
}

function toPolyline(values, width, height) {
  const max = Math.max(...values, 0.1);
  return values
    .map((value, index) => {
      const x = (index / Math.max(1, values.length - 1)) * width;
      const y = height - (value / max) * (height - 8) - 4;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

function modelMetrics(complexity) {
  const base = 0.62 + 0.28 * (1 - Math.exp(-complexity / 3));
  return [
    { name: "Régression logistique", value: Math.min(0.94, base - 0.06), color: "#3B82F6" },
    {
      name: "Random Forest",
      value: Math.min(0.96, base + 0.05 - Math.max(0, complexity - 6) * 0.02),
      color: "#00E5FF",
    },
    {
      name: "Réseau neuronal",
      value: Math.min(0.97, base + 0.08 - Math.max(0, complexity - 5) * 0.035),
      color: "#8B5CF6",
    },
  ];
}

const SAMPLES = Array.from({ length: 60 }, (_, index) => {
  const random = ((index * 37) % 101) / 101;
  const label = random > 0.45 ? 1 : 0;
  const score = label ? 0.5 + random * 0.48 : random * 0.6;
  return { label, score };
});

function confusionMatrix(threshold) {
  let tp = 0, fp = 0, tn = 0, fn = 0;
  SAMPLES.forEach(({ label, score }) => {
    const prediction = score >= threshold ? 1 : 0;
    if (label === 1 && prediction === 1) tp += 1;
    else if (label === 0 && prediction === 1) fp += 1;
    else if (label === 0 && prediction === 0) tn += 1;
    else fn += 1;
  });
  return {
    tp, fp, tn, fn,
    precision: tp + fp > 0 ? tp / (tp + fp) : 0,
    recall: tp + fn > 0 ? tp / (tp + fn) : 0,
  };
}

function Slider({ label, value, min, max, step, onChange, display }) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center justify-between text-xs text-muted">
        <span>{label}</span>
        <span className="font-mono text-cyan-glow">{display}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-cyan-400"
      />
    </label>
  );
}

export function LiveLab() {
  const [tab, setTab] = useState("training");
  const [epochs, setEpochs] = useState(40);
  const [learningRate, setLearningRate] = useState(0.12);
  const [complexity, setComplexity] = useState(4);
  const [threshold, setThreshold] = useState(0.5);
  const [feature, setFeature] = useState(5);

  const loss = useMemo(() => computeLoss(epochs, learningRate), [epochs, learningRate]);
  const models = useMemo(() => modelMetrics(complexity), [complexity]);
  const matrix = useMemo(() => confusionMatrix(threshold), [threshold]);
  const prediction = 1.7 * (feature / 10) + 0.6 + Math.sin(feature / 5) * 0.15;

  return (
    <SectionShell id="lab" grid>
      <SectionHeading
        eyebrow="Laboratoire live"
        title="Terrain d'expérimentation IA interactif"
        description="Manipulez des concepts de Machine Learning directement dans le navigateur. Ces démonstrations sont des simulations pédagogiques, jamais des résultats de production."
      />

      <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Expériences du laboratoire">
        {TABS.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs transition-all ${
                active
                  ? "border-cyan-glow/40 bg-cyan-glow/10 text-ink"
                  : "border-white/10 text-muted hover:border-white/25 hover:text-ink"
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="glass mt-6 min-h-[420px] rounded-[var(--radius-card)] p-6 md:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            {tab === "training" && (
              <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
                <div className="space-y-6">
                  <div>
                    <p className="eyebrow">Simulation d&apos;entraînement</p>
                    <h3 className="mt-2 font-display text-xl font-semibold text-ink">Courbe de perte</h3>
                    <p className="mt-2 text-sm text-muted">
                      Ajustez les hyperparamètres pour observer la convergence simulée.
                    </p>
                  </div>
                  <Slider label="Époques" value={epochs} min={10} max={100} step={5} onChange={setEpochs} display={epochs} />
                  <Slider
                    label="Taux d'apprentissage"
                    value={learningRate}
                    min={0.02}
                    max={0.4}
                    step={0.01}
                    onChange={setLearningRate}
                    display={learningRate.toFixed(2)}
                  />
                  <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-4">
                    <p className="font-mono text-[10px] tracking-widest text-muted/70 uppercase">Perte finale</p>
                    <p className="mt-1 font-display text-2xl font-semibold text-gradient-accent">
                      {loss[loss.length - 1].toFixed(3)}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-void/40 p-4">
                  <svg viewBox="0 0 320 160" className="h-64 w-full" role="img" aria-label="Courbe de perte simulée">
                    <defs>
                      <linearGradient id="labLoss" x1="0" x2="1">
                        <stop offset="0%" stopColor="#3B82F6" />
                        <stop offset="100%" stopColor="#00E5FF" />
                      </linearGradient>
                    </defs>
                    {[40, 80, 120].map((y) => (
                      <line key={y} x1="0" y1={y} x2="320" y2={y} stroke="rgba(255,255,255,0.05)" />
                    ))}
                    <motion.polyline
                      points={toPolyline(loss, 320, 160)}
                      fill="none"
                      stroke="url(#labLoss)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.7 }}
                    />
                  </svg>
                  <p className="mt-2 text-center font-mono text-[10px] text-muted/60">époques →</p>
                </div>
              </div>
            )}

            {tab === "compare" && (
              <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
                <div className="space-y-6">
                  <div>
                    <p className="eyebrow">Comparaison de modèles</p>
                    <h3 className="mt-2 font-display text-xl font-semibold text-ink">Exactitude simulée</h3>
                    <p className="mt-2 text-sm text-muted">
                      La complexité croissante améliore puis dégrade certains modèles.
                    </p>
                  </div>
                  <Slider
                    label="Complexité"
                    value={complexity}
                    min={1}
                    max={10}
                    step={1}
                    onChange={setComplexity}
                    display={complexity}
                  />
                </div>
                <div className="space-y-5">
                  {models.map((model, index) => (
                    <div key={model.name}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span className="text-ink/90">{model.name}</span>
                        <span className="font-mono" style={{ color: model.color }}>
                          {(model.value * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div className="h-3 overflow-hidden rounded-full bg-white/[0.06]">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: model.color }}
                          animate={{ width: `${model.value * 100}%` }}
                          transition={{ duration: 0.5, delay: index * 0.08 }}
                        />
                      </div>
                    </div>
                  ))}
                  <p className="pt-4 text-xs text-muted/60">
                    Métriques calculées côté client à partir d&apos;une fonction de démonstration.
                  </p>
                </div>
              </div>
            )}

            {tab === "matrix" && (
              <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
                <div className="space-y-6">
                  <div>
                    <p className="eyebrow">Matrice de confusion</p>
                    <h3 className="mt-2 font-display text-xl font-semibold text-ink">Seuil de décision</h3>
                    <p className="mt-2 text-sm text-muted">Déplacez le seuil pour voir évoluer les erreurs.</p>
                  </div>
                  <Slider
                    label="Seuil"
                    value={threshold}
                    min={0.1}
                    max={0.9}
                    step={0.05}
                    onChange={setThreshold}
                    display={threshold.toFixed(2)}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
                      <p className="font-mono text-[10px] text-muted/60">PRÉCISION</p>
                      <p className="mt-1 font-display text-lg text-ink">{(matrix.precision * 100).toFixed(0)}%</p>
                    </div>
                    <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
                      <p className="font-mono text-[10px] text-muted/60">RAPPEL</p>
                      <p className="mt-1 font-display text-lg text-ink">{(matrix.recall * 100).toFixed(0)}%</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 self-center">
                  {[
                    { label: "TP", value: matrix.tp, tone: "#34D399" },
                    { label: "FP", value: matrix.fp, tone: "#F472B6" },
                    { label: "FN", value: matrix.fn, tone: "#FBBF24" },
                    { label: "TN", value: matrix.tn, tone: "#38BDF8" },
                  ].map((cell) => (
                    <div
                      key={cell.label}
                      className="rounded-xl border p-6 text-center"
                      style={{ borderColor: `${cell.tone}33`, backgroundColor: `${cell.tone}0D` }}
                    >
                      <p className="font-mono text-xs" style={{ color: cell.tone }}>{cell.label}</p>
                      <p className="mt-2 font-display text-3xl font-semibold text-ink">{cell.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "predict" && (
              <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
                <div className="space-y-6">
                  <div>
                    <p className="eyebrow">Démonstration de prédiction</p>
                    <h3 className="mt-2 font-display text-xl font-semibold text-ink">Régression simple</h3>
                    <p className="mt-2 text-sm text-muted">
                      Un modèle jouet calculé en direct : y = 1.7x + 0.6 + bruit déterministe.
                    </p>
                  </div>
                  <Slider
                    label="Valeur d'entrée (x)"
                    value={feature}
                    min={0}
                    max={10}
                    step={0.5}
                    onChange={setFeature}
                    display={(feature / 10).toFixed(2)}
                  />
                  <div className="rounded-xl border border-cyan-glow/20 bg-cyan-glow/[0.06] p-4">
                    <p className="font-mono text-[10px] tracking-widest text-cyan-glow/70 uppercase">Prédiction ŷ</p>
                    <p className="mt-1 font-display text-2xl font-semibold text-ink">{prediction.toFixed(3)}</p>
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-void/40 p-4">
                  <svg viewBox="0 0 320 160" className="h-64 w-full" role="img" aria-label="Droite de régression avec point de prédiction">
                    {[40, 80, 120].map((y) => (
                      <line key={y} x1="0" y1={y} x2="320" y2={y} stroke="rgba(255,255,255,0.05)" />
                    ))}
                    <polyline
                      points={Array.from({ length: 21 }, (_, i) => {
                        const x = i / 20;
                        const y = 1.7 * x + 0.6 + Math.sin(x * 20) * 0.15;
                        return `${(x * 320).toFixed(1)},${(150 - (y / 2.5) * 140).toFixed(1)}`;
                      }).join(" ")}
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="2"
                    />
                    <circle
                      cx={(feature / 10) * 320}
                      cy={150 - (prediction / 2.5) * 140}
                      r="6"
                      fill="#00E5FF"
                      stroke="#05070D"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Tag color="#8B5CF6" dot={false}>100% côté client</Tag>
        <Tag color="#3B82F6" dot={false}>Aucune donnée de production</Tag>
      </div>
    </SectionShell>
  );
}

export default LiveLab;
