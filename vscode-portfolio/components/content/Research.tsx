"use client";

import { researchWork } from "@/lib/content/research";
import { useEditorStore } from "@/lib/store";
import { useReveal } from "@/lib/useReveal";

const secondaryButton =
  "rounded-sm border border-border bg-black/30 px-3 py-1.5 text-[12px] text-text-body transition-colors hover:border-accent-focus hover:text-accent-link";

export function Research() {
  const ref = useReveal();
  const openFile = useEditorStore((s) => s.openFile);

  return (
    <div ref={ref} className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-12">
      <p className="mb-2 font-mono text-[13px] text-text-muted">{"// research.tsx"}</p>
      <h1 className="text-3xl font-semibold text-text-body">Research</h1>
      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-text-muted">
        I work on efficient deep learning and computer vision, with an interest in how models behave outside the
        conditions they were trained in.
      </p>

      <div className="mt-10 space-y-6">
        {researchWork.map((w) => (
          <article key={w.title} className="rounded border border-border bg-sidebar-bg p-5 sm:p-6" data-reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 className="text-[13px] font-semibold text-accent-link">{w.title}</h2>
              <span className="font-mono text-[12px] text-text-muted">{w.period}</span>
            </div>
            <p className="mt-2 text-lg font-medium leading-snug text-text-body">{w.question}</p>
            <p className="mt-1.5 text-[13px] text-text-muted">
              {w.lab} · Advisor: {w.advisor}
            </p>

            <p className="mt-4 text-[14px] leading-relaxed text-text-body">{w.summary}</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-4 text-[13px] leading-relaxed text-text-muted">
              {w.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>

            <p className="mt-4 text-[13px] font-medium text-text-body">{w.status}</p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {w.tags.map((t) => (
                <span
                  key={t}
                  className="sketch-chip rounded-sm border border-border bg-black/30 px-2 py-0.5 text-[11px] text-text-body"
                >
                  {t}
                </span>
              ))}
            </div>

            {(w.tabId || w.links) && (
              <div className="mt-5 flex flex-wrap gap-2">
                {w.tabId && (
                  <button
                    onClick={() => openFile(w.tabId!)}
                    className="rounded-sm bg-accent-focus px-3 py-1.5 text-[12px] font-medium text-white transition-colors hover:bg-accent-hover"
                  >
                    View full page
                  </button>
                )}
                {w.links?.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={secondaryButton}>
                    {l.label}
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>

      <button
        onClick={() => openFile("resume")}
        className="mt-6 text-[13px] text-accent-link hover:underline"
        data-reveal
      >
        See all publications
      </button>
    </div>
  );
}
