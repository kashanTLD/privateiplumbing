import { CaseStamp } from "@/components/brand/CaseStamp";
import { DossierCorners } from "@/components/graphics/DossierCorners";
import { EvidenceMarker } from "@/components/graphics/EvidenceMarker";
import { GoldRule } from "@/components/graphics/GoldRule";
import type { CaseFile } from "@/lib/types";

const label = "font-mono text-[0.68rem] tracking-[0.18em] text-gold uppercase";

export function CaseCard({ file }: { file: CaseFile }) {
  return (
    <article
      data-case-card
      className="relative bg-panel px-6 py-10 text-paper shadow-[inset_0_0_0_1px_transparent] transition-shadow duration-500 will-change-transform hover:shadow-[inset_0_0_0_1px_rgb(198_161_91/0.55)] sm:px-12 sm:py-14"
    >
      <DossierCorners className="inset-3 text-gold" />
      <p data-case-field className={label}>
        {file.placeholder ? "Sample file · " : null}
        Case {file.number} · {file.service}
      </p>
      <h3
        data-case-field
        className="mt-4 max-w-2xl font-display text-4xl leading-[0.88] font-extrabold tracking-[-0.02em] uppercase sm:text-6xl"
      >
        {file.title}
      </h3>
      <GoldRule className="my-8 max-w-xs" />
      <dl className="grid gap-8 sm:grid-cols-2">
        <div data-case-field>
          <dt className={label}>The Case</dt>
          <dd className="mt-2 leading-relaxed text-muted">{file.case}</dd>
        </div>
        <div data-case-field>
          <dt className={`${label} flex items-center gap-2`}>
            <EvidenceMarker className="size-4" />
            The Evidence
          </dt>
          <dd className="mt-2">
            <ul className="space-y-1.5 leading-relaxed text-muted">
              {file.evidence.map((item) => (
                <li key={item} data-case-evidence>
                  {item}
                </li>
              ))}
            </ul>
          </dd>
        </div>
        <div data-case-field>
          <dt className={label}>The Investigation</dt>
          <dd className="mt-2 leading-relaxed text-muted">{file.investigation}</dd>
        </div>
        <div data-case-field>
          <dt className={label}>The Solution</dt>
          <dd className="mt-2 leading-relaxed text-muted">{file.solution}</dd>
        </div>
      </dl>
      <div className="mt-10 flex justify-end">
        <span data-case-stamp className="inline-block">
          <CaseStamp />
        </span>
      </div>
    </article>
  );
}
