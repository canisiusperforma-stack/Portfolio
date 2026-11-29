import { BookOpen, CheckCircle2, CircleDashed } from "lucide-react";
import { certifications, certificationCategories } from "@/data/certifications";
import { SectionShell } from "@/components/ui/SectionShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { Tag } from "@/components/ui/Tag";

function CertificationList({ items, tone, emptyLabel }) {
  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-4 py-5">
        <p className="text-sm text-muted/70">{emptyLabel}</p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.name} className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-ink">{item.name}</p>
              {item.organization && <p className="mt-1 text-xs text-muted">{item.organization}</p>}
            </div>
            <Tag color={tone} dot={false}>{item.category}</Tag>
          </div>
          {item.date && <p className="mt-2 font-mono text-[10px] text-muted/60">{item.date}</p>}
        </li>
      ))}
    </ul>
  );
}

export function Certifications() {
  return (
    <SectionShell id="certifications" grid>
      <SectionHeading
        eyebrow="Apprentissage"
        title="Certifications & formation continue"
        description="Les certifications réellement obtenues sont présentées séparément de celles en préparation. Aucune certification n'est affirmée sans preuve."
      />

      <div className="mt-8 flex flex-wrap gap-2">
        {certificationCategories.map((category) => (
          <Tag key={category} color="#3B82F6" dot={false}>{category}</Tag>
        ))}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Reveal>
          <div className="glass h-full rounded-[var(--radius-card)] p-6 md:p-7">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-ink">Obtenues</h3>
            </div>
            <div className="mt-5">
              <CertificationList
                items={certifications.obtained}
                tone="#34D399"
                emptyLabel="Aucune certification obtenue déclarée pour le moment."
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="glass h-full rounded-[var(--radius-card)] p-6 md:p-7">
            <div className="flex items-center gap-3">
              <CircleDashed className="h-5 w-5 text-violet-glow" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-ink">En préparation</h3>
            </div>
            <div className="mt-5">
              <CertificationList
                items={certifications.inProgress}
                tone="#8B5CF6"
                emptyLabel="Aucune certification en préparation déclarée pour le moment."
              />
            </div>
          </div>
        </Reveal>
      </div>

      <p className="mt-6 flex items-center gap-2 text-xs text-muted/60">
        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
        Ajoutez vos certifications dans <code className="font-mono text-cyan-glow/80">data/certifications.js</code>.
      </p>
    </SectionShell>
  );
}

export default Certifications;
