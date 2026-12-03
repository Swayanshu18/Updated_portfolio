import { Hero } from "@/components/sections/Hero";
import { Education, Experience } from "@/components/sections/Experience";
import { Systems } from "@/components/sections/Systems";
import { Research } from "@/components/sections/Research";
import { DataLayer } from "@/components/sections/DataLayer";
import { Response } from "@/components/sections/Response";
import { Readable } from "@/components/sections/Readable";
import { TraceRail } from "@/components/trace/TraceRail";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Providers } from "@/components/Providers";
import { site, trace } from "@/content/content";

export default function Home() {
  return (
    <Providers>
      <a href="#read" className="skip-link">
        Skip to the readable version
      </a>
      <TraceRail />

      <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 xl:pl-64 2xl:pl-8">
        <header className="flex items-center justify-between py-4">
          <a href="#top" className="font-mono text-xs text-muted hover:text-ink">
            {site.name.toLowerCase().replace(" ", ".")}
          </a>
          <div className="flex items-center gap-4">
            <a href="#read" className="hidden font-mono text-xs text-muted hover:text-ink sm:inline">
              readable version
            </a>
            <ThemeToggle />
          </div>
        </header>

        <main>
          <Hero />
          <Experience />
          <Education />
          <Systems />
          <Research />
          <DataLayer />
          <Response />
          <Readable />
        </main>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-line py-8 font-mono text-[11px] text-muted">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <span>
            trace {trace.traceId} · completed in {trace.totalMs} ms
          </span>
        </footer>
      </div>
    </Providers>
  );
}
