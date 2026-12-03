"use client";

import { useState } from "react";
import { isPlaceholder, site, trace } from "@/content/content";

function Val({ href, children }: { href?: string; children: React.ReactNode }) {
  if (!href || isPlaceholder(href)) return <span className="text-muted">{children}</span>;
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className="text-res underline decoration-res/30 underline-offset-4 hover:decoration-res"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export function Response() {
  const c = site.contact;
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(c.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${c.email}`;
    }
  };

  return (
    <section id="contact" data-hop="response" aria-labelledby="contact-title" className="py-24 sm:py-32">
      <div className="mb-5 flex items-center gap-3 font-mono text-xs text-muted">
        <span className="text-res">+{trace.totalMs} ms</span>
        <span aria-hidden="true">·</span>
        <span className="uppercase tracking-[0.12em]">response</span>
        <span aria-hidden="true" className="h-px flex-1 bg-line-strong" />
      </div>

      <h2 id="contact-title" className="font-display text-[5rem] leading-none text-res sm:text-[8rem]">
        200 <em className="italic">OK</em>
      </h2>
      <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink/85">
        Thanks for following the request all the way through. If you&rsquo;re building something agents need to run
        on, I&rsquo;d like to hear about it.
      </p>

      <div className="card mt-12 overflow-hidden font-mono text-[12.5px] leading-7">
        <div className="border-b border-line px-5 py-3 text-muted">
          <p>
            <span className="text-res">HTTP/1.1 200 OK</span>
          </p>
          <p>content-type: application/json</p>
          <p>
            server-timing: total;dur={trace.totalMs} · x-trace-id: {trace.traceId}
          </p>
        </div>
        <pre className="overflow-x-auto px-5 py-4 text-ink">
          {"{\n"}
          {'  "name":     '}
          <span>&quot;{site.name}&quot;</span>
          {",\n"}
          {'  "email":    '}
          <Val href={`mailto:${c.email}`}>&quot;{c.email}&quot;</Val>
          {",\n"}
          {'  "phone":    '}
          <Val href={c.phoneHref}>&quot;{c.phone}&quot;</Val>
          {",\n"}
          {'  "github":   '}
          <Val href={c.github.href}>&quot;{c.github.label}&quot;</Val>
          {",\n"}
          {'  "linkedin": '}
          <Val href={c.linkedin.href}>&quot;{c.linkedin.label}&quot;</Val>
          {",\n"}
          {'  "leetcode": '}
          <Val href={c.leetcode.href}>&quot;{c.leetcode.label}&quot;</Val>
          {"\n}"}
        </pre>
        <div className="flex flex-wrap items-center gap-3 border-t border-line px-5 py-4">
          <a
            href={`mailto:${c.email}`}
            className="rounded-full bg-ink px-4 py-2 font-sans text-sm text-paper transition-colors hover:bg-res"
          >
            Email me
          </a>
          <button
            type="button"
            onClick={copy}
            className="rounded-full border border-ink/25 px-4 py-2 font-sans text-sm transition-colors hover:border-res hover:text-res"
          >
            {copied ? "Copied ✓" : "Copy email"}
          </button>
          {!isPlaceholder(c.resume) && (
            <a
              href={c.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-ink/25 px-4 py-2 font-sans text-sm transition-colors hover:border-res hover:text-res"
            >
              Resume ↗
            </a>
          )}
          <span className="sr-only" aria-live="polite">
            {copied ? "Email address copied" : ""}
          </span>
        </div>
      </div>
    </section>
  );
}
