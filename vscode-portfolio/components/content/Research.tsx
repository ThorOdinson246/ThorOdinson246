"use client";

import { paperGroups, type Paper } from "@/lib/content/research";
import { useEditorStore } from "@/lib/store";
import { useReveal } from "@/lib/useReveal";

function Authors({ names }: { names: string[] }) {
  return (
    <p className="mt-2 text-[14px] text-text-muted">
      {names.map((name, i) => (
        <span key={name}>
          {i > 0 && ", "}
          {name.startsWith("M. Poudel") ? <strong className="font-semibold text-text-body">{name}</strong> : name}
        </span>
      ))}
    </p>
  );
}

function PaperEntry({ paper }: { paper: Paper }) {
  const openFile = useEditorStore((s) => s.openFile);
  const linkClass = "text-[13px] text-accent-link hover:underline";

  return (
    <article data-reveal>
      <h3 className="text-[17px] font-semibold leading-snug text-text-body">{paper.title}</h3>
      {paper.authors && <Authors names={paper.authors} />}
      <p className="mt-1 text-[14px] italic text-text-muted">{paper.venue}</p>
      <p className="mt-1 text-[13px] text-text-muted">
        {paper.lab} · {paper.period}
      </p>

      <p className="mt-4 text-[14px] leading-relaxed text-text-body">{paper.explanation}</p>
      <ul className="mt-3 list-disc space-y-1.5 pl-4 text-[13px] leading-relaxed text-text-muted">
        {paper.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>

      {(paper.tabId || paper.links) && (
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {paper.tabId && (
            <button onClick={() => openFile(paper.tabId!)} className={linkClass}>
              Full write-up
            </button>
          )}
          {paper.links?.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

export function Research() {
  const ref = useReveal();

  return (
    <div ref={ref} className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-12">
      <p className="mb-2 font-mono text-[13px] text-text-muted">{"// research.tsx"}</p>
      <h1 className="text-3xl font-semibold text-text-body">Research</h1>
      <p className="mt-2 text-[14px] leading-relaxed text-text-muted">
        I work on efficient deep learning and computer vision, with an interest in how models behave outside the
        conditions they were trained in.
      </p>

      {paperGroups.map((g) => (
        <section key={g.heading} className="mt-12">
          <h2
            className="mb-6 border-b border-border pb-1.5 text-sm font-semibold uppercase tracking-widest text-text-muted"
            data-reveal
          >
            {g.heading}
          </h2>
          <div className="space-y-12">
            {g.papers.map((p) => (
              <PaperEntry key={p.title} paper={p} />
            ))}
          </div>
        </section>
      ))}

      <p className="mt-12 text-[12px] text-text-muted">* Equal contribution</p>
    </div>
  );
}
