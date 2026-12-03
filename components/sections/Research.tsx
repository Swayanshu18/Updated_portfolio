import { flowChemVr, research } from "@/content/content";
import { HopHeader, SmartLink } from "@/components/ui";
import { SystemFlow } from "@/components/system-flow/SystemFlow";
import { Co2Bubbles } from "@/components/toys/Co2Bubbles";
import { ChemLabStrip } from "@/components/toys/ChemLab";

type Paper = (typeof research)[number];

function PaperHead({ paper }: { paper: Paper }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_17rem] lg:gap-14">
      <div>
        <p className="mb-4 font-mono text-xs text-req">{paper.venue}</p>
        <h3 id={`paper-${paper.id}`} className="font-display text-[2rem] sm:text-[2.8rem]">
          {paper.title}
        </h3>
        <p className="mt-3 text-sm text-muted">{paper.authors}</p>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink/85">{paper.summary}</p>
      </div>
      <aside className="flex flex-col gap-6 lg:pt-10">
        <dl className="grid grid-cols-2 gap-5 lg:grid-cols-1">
          {paper.stats.map((s) => (
            <div key={s.label} className="flex flex-col">
              <dt className="label-mono">{s.label}</dt>
              <dd className="font-display order-first text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="font-mono text-xs">
          <SmartLink href={paper.link}>Read on ACM ↗</SmartLink>
        </p>
      </aside>
    </div>
  );
}

export function Research() {
  const [chemvr, co2] = research;
  return (
    <section id="research" data-hop="tools" aria-labelledby="research-title" className="py-24 sm:py-32">
      <HopHeader
        id="research-title"
        hop="tools"
        title="Research, with *people* in the loop"
        kicker="HCI work on augmented and virtual reality: systems first, then a study to see if they actually help."
      />
      <div className="space-y-24">
        <article aria-labelledby={`paper-${chemvr.id}`} className="border-t border-line-strong pt-10">
          <PaperHead paper={chemvr} />
          <div className="mt-10">
            <SystemFlow config={flowChemVr} aside={<ChemLabStrip />} />
          </div>
        </article>
        <article aria-labelledby={`paper-${co2.id}`} className="border-t border-line-strong pt-10">
          <PaperHead paper={co2} />
          <div className="mt-10">
            <Co2Bubbles />
          </div>
        </article>
      </div>
    </section>
  );
}
