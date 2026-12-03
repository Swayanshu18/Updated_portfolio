import { education, traceView } from "@/content/content";
import { HopHeader, SmartLink } from "@/components/ui";
import { TraceView } from "@/components/trace-view/TraceView";
import { monthsNow } from "@/components/trace-view/model";

/** career as a distributed trace (replaces the old experience list) */
export function Experience() {
  return (
    <section id="experience" data-hop="gateway" aria-labelledby="experience-title" className="py-24 sm:py-32">
      <HopHeader id="experience-title" hop="gateway" title={traceView.title} kicker={traceView.kicker} />
      <TraceView initialNow={monthsNow()} />
    </section>
  );
}

export function Education() {
  return (
    <section id="education" data-hop="auth" aria-labelledby="education-title" className="py-24 sm:py-32">
      <HopHeader id="education-title" hop="auth" title="Credentials, *verified*" />
      <div className="card grid gap-6 p-6 sm:grid-cols-[1fr_auto] sm:items-end sm:p-8">
        <div>
          <p className="mb-3 font-mono text-xs text-res">✓ token valid · issuer: RGIPT</p>
          <h3 className="font-display text-3xl sm:text-4xl">{education.degree}</h3>
          <p className="mt-2 text-[15px] text-ink/85">
            {education.schoolHref ? <SmartLink href={education.schoolHref}>{education.school}</SmartLink> : education.school}{" "}
            <span className="text-muted">· {education.note}</span>
          </p>
          <p className="mt-1 font-mono text-xs text-muted">{education.period}</p>
        </div>
        <div className="sm:text-right">
          <p className="font-display text-6xl">{education.cpi}</p>
          <p className="label-mono mt-1">CPI</p>
        </div>
      </div>
    </section>
  );
}
