"use client";

import { motion } from "framer-motion";

/** Diagramme d'architecture animé, couche par couche. */
export function ArchitectureDiagram({ layers, accent = "#00E5FF" }) {
  return (
    <div className="relative pl-8">
      <div
        className="absolute bottom-6 left-[13px] top-6 w-px"
        style={{ background: `linear-gradient(to bottom, ${accent}60, ${accent}10)` }}
        aria-hidden="true"
      />

      <ol className="space-y-4">
        {layers.map((layer, index) => (
          <motion.li
            key={`${layer.layer}-${index}`}
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, delay: index * 0.07 }}
            className="relative"
          >
            <span
              className="absolute -left-8 top-5 grid h-7 w-7 place-items-center rounded-full border bg-void font-mono text-[10px]"
              style={{ borderColor: `${accent}55`, color: accent }}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-3.5">
              <p className="font-mono text-[10px] tracking-widest uppercase" style={{ color: accent }}>
                {layer.layer}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{layer.detail}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

export default ArchitectureDiagram;
