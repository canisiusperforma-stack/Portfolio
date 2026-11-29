import { experiences, experienceTypes } from "@/data/experiences";
import { SectionShell } from "@/components/ui/SectionShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { Tag } from "@/components/ui/Tag";

/** Timeline verticale. Les entrées non renseignées restent des placeholders. */
export function Experience() {
  const items = experiences.filter((item) => item.visible);

  return (
    <SectionShell id="experience" grid>
      <SectionHeading
        eyebrow="Parcours"
        title="Parcours professionnel"
        description="Formation, projets, stages et contributions techniques — chaque entrée est renseignée à partir de données vérifiées."
      />

      <div className="relative mt-12 pl-6 md:pl-8">
        <div className="absolute bottom-4 left-[7px] top-2 w-px bg-gradient-to-b from-electric via-cyan-glow/40 to-transparent md:left-[11px]" aria-hidden="true" />

        {items.length > 0 ? (
          <ol className="space-y-10">
            {items.map((item, index) => {
              const type = experienceTypes[item.type] ?? experienceTypes.contribution;
              return (
                <Reveal key={item.id} delay={index * 0.06}>
                  <li className="relative">
                    <span
                      className="absolute -left-6 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-void md:-left-8 md:h-5 md:w-5"
                      style={{ backgroundColor: type.color, boxShadow: `0 0 14px ${type.color}` }}
                    />
                    <div className="glass rounded-2xl p-5 md:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="eyebrow" style={{ color: type.color }}>{type.label}</span>
                        <span className="font-mono text-xs text-muted/70">{item.period}</span>
                      </div>
                      <h3 className="mt-3 font-display text-lg font-semibold text-ink">{item.title}</h3>
                      {item.organization && <p className="mt-1 text-sm text-cyan-glow/80">{item.organization}</p>}
                      <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
                      {item.technologies.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.technologies.map((tech) => (
                            <Tag key={tech} color={type.color} dot={false}>{tech}</Tag>
                          ))}
                        </div>
                      )}
                    </div>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        ) : (
          <Reveal>
            <div className="glass rounded-2xl border-dashed p-6 md:p-8">
              <p className="font-display text-base font-medium text-ink">Parcours à compléter</p>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                Aucune formation, stage ou expérience n&apos;est encore renseigné. Les emplacements
                sont prêts dans <code className="font-mono text-xs text-cyan-glow">data/experiences.js</code> :
                formation académique, stage, expérience professionnelle et contributions techniques.
                Renseignez-les et passez <code className="font-mono text-xs text-cyan-glow">visible: true</code> pour les afficher.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {Object.values(experienceTypes).map((type) => (
                  <Tag key={type.label} color={type.color} dot={false}>{type.label}</Tag>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </SectionShell>
  );
}

export default Experience;
