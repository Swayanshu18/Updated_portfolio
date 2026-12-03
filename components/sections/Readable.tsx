import { achievements, education, experience, isPlaceholder, projects, research, site, stack } from "@/content/content";

const plain = (s: string) => s.replace(/\*/g, "");

function A({ href, children }: { href: string; children: React.ReactNode }) {
  if (isPlaceholder(href)) return <span>{children} (link coming soon)</span>;
  return (
    <a href={href} className="underline underline-offset-4 hover:text-req">
      {children}
    </a>
  );
}

/** Plain, fast, fully accessible version of everything above, for readers in a hurry. */
export function Readable() {
  const c = site.contact;
  return (
    <section id="read" aria-labelledby="read-title" className="border-t-2 border-ink py-20 text-[15px] leading-relaxed">
      <p className="label-mono mb-3">no animation · no diagrams</p>
      <h2 id="read-title" className="font-display text-5xl">
        The readable version
      </h2>

      <div className="mt-10 grid gap-12 lg:grid-cols-2">
        <div className="space-y-10">
          <section aria-labelledby="r-about">
            <h3 id="r-about" className="mb-2 text-lg font-semibold">
              {site.name}
            </h3>
            <p>{plain(site.tagline)}</p>
            <p className="mt-2">
              Email: <a href={`mailto:${c.email}`} className="underline underline-offset-4">{c.email}</a> · Phone:{" "}
              <a href={c.phoneHref} className="underline underline-offset-4">{c.phone}</a>
            </p>
            <p>
              <A href={c.github.href}>{c.github.label}</A> · <A href={c.linkedin.href}>{c.linkedin.label}</A> ·{" "}
              <A href={c.leetcode.href}>{c.leetcode.label}</A> ·{" "}
              <A href={c.resume}>Resume</A>
            </p>
          </section>

          <section aria-labelledby="r-exp">
            <h3 id="r-exp" className="mb-2 text-lg font-semibold">
              Experience
            </h3>
            {experience.map((j) => (
              <div key={j.org} className="mb-4">
                <p className="font-medium">
                  {j.role}, {j.orgHref && !isPlaceholder(j.orgHref) ? <A href={j.orgHref}>{j.org}</A> : j.org}{" "}
                  <span className="text-muted">({j.period})</span>
                </p>
                <ul className="ml-5 list-disc">
                  {j.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                {j.links && j.links.length > 0 && (
                  <p className="text-muted">
                    {j.links.map((l, i) => (
                      <span key={l.href}>
                        {i > 0 && " · "}
                        <A href={l.href}>{l.label}</A>
                      </span>
                    ))}
                  </p>
                )}
              </div>
            ))}
          </section>

          <section aria-labelledby="r-edu">
            <h3 id="r-edu" className="mb-2 text-lg font-semibold">
              Education
            </h3>
            <p>
              {education.degree}, <A href={education.schoolHref}>{education.school}</A> ({education.note}), {education.period}. CPI {education.cpi}.
            </p>
          </section>

          <section aria-labelledby="r-ach">
            <h3 id="r-ach" className="mb-2 text-lg font-semibold">
              Achievements
            </h3>
            <ul className="ml-5 list-disc">
              {achievements.map((a) => (
                <li key={a.label}>
                  {a.value}: {a.label} ({a.note}){a.link && <> · <A href={a.link.href}>{a.link.label}</A></>}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="r-skills">
            <h3 id="r-skills" className="mb-2 text-lg font-semibold">
              Skills
            </h3>
            <ul className="space-y-1">
              {stack.map((l) => (
                <li key={l.layer}>
                  <span className="font-medium">{l.title}:</span> {l.items.join(", ")}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="space-y-10">
          <section aria-labelledby="r-projects">
            <h3 id="r-projects" className="mb-2 text-lg font-semibold">
              Projects
            </h3>
            {projects.map((p) => (
              <div key={p.id} className="mb-5">
                <p className="font-medium">
                  {p.title}
                  {p.org && <span className="text-muted"> · {p.org}</span>}
                </p>
                <p>{p.summary.join(" ")}</p>
                {p.stats.length > 0 && (
                  <p className="text-muted">{p.stats.map((s) => `${s.value} ${s.label}`).join(" · ")}</p>
                )}
                <p className="text-muted">Stack: {p.stack.join(", ")}</p>
                {p.links.length > 0 && (
                  <p>
                    {p.links.map((l, i) => (
                      <span key={l.href}>
                        {i > 0 && " · "}
                        <A href={l.href}>{l.label}</A>
                      </span>
                    ))}
                  </p>
                )}
              </div>
            ))}
          </section>

          <section aria-labelledby="r-research">
            <h3 id="r-research" className="mb-2 text-lg font-semibold">
              Research
            </h3>
            {research.map((r) => (
              <div key={r.id} className="mb-5">
                <p className="font-medium">
                  <A href={r.link}>{r.title}</A>
                </p>
                <p className="text-muted">
                  {r.venue}. {r.authors}.
                </p>
                <p>{r.summary}</p>
                <p className="text-muted">{r.stats.map((s) => `${s.value} ${s.label}`).join(" · ")}</p>
              </div>
            ))}
          </section>
        </div>
      </div>
    </section>
  );
}
