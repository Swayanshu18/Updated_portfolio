import { projects, site, type Project } from "@/content/content";
import { Chip, HopHeader, SmartLink } from "@/components/ui";
import { SystemFlow } from "@/components/system-flow/SystemFlow";
import { ProjectToy } from "@/components/toys/toys";

function ProjectBlock({ project }: { project: Project }) {
  const headingId = `project-${project.id}`;
  return (
    <article id={`p-${project.id}`} aria-labelledby={headingId} className="scroll-mt-20 border-t border-line-strong pt-10">
      <div className="grid gap-8 lg:grid-cols-[1fr_17rem] lg:gap-14">
        <div>
          <p className="mb-4 font-mono text-xs text-muted">
            <span className="text-req">{project.letter}</span>
            {project.org && <> · {project.org}</>}
          </p>
          <h3 id={headingId} className="scroll-mt-24 font-display text-[2.1rem] sm:text-5xl">
            {project.title}
          </h3>
          <div className="mt-5 max-w-2xl space-y-3 text-[15px] leading-relaxed text-ink/85">
            {project.summary.map((s) => (
              <p key={s}>{s}</p>
            ))}
          </div>
        </div>

        <aside className="flex flex-col gap-6 lg:pt-10">
          {project.stats.length > 0 && (
            <dl className="grid grid-cols-2 gap-5 lg:grid-cols-1">
              {project.stats.map((s) => (
                <div key={s.label} className="flex flex-col">
                  <dt className="label-mono">{s.label}</dt>
                  <dd className="font-display order-first text-4xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
            {project.stack.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </ul>
          <p className="flex flex-wrap gap-4 font-mono text-xs">
            {project.links.length > 0 ? (
              project.links.map((l) => (
                <SmartLink key={l.label} href={l.href}>
                  {l.label} ↗
                </SmartLink>
              ))
            ) : (
              <span className="text-muted">internal{project.org ? ` · ${project.org}` : ""} · code not public</span>
            )}
          </p>
        </aside>
      </div>

      {project.flow && (
        <div className="mt-10">
          <SystemFlow config={project.flow} aside={project.toy ? <ProjectToy id={project.toy} /> : undefined} />
        </div>
      )}
    </article>
  );
}

export function Systems() {
  return (
    <section id="systems" data-hop="agent" aria-labelledby="systems-title" className="py-24 sm:py-32">
      <HopHeader id="systems-title" hop="agent" title="Systems I've *built*" kicker={site.honesty} />
      <div className="space-y-24">
        {projects.map((p) => (
          <ProjectBlock key={p.id} project={p} />
        ))}
      </div>
    </section>
  );
}
