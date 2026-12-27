"use client";

import { researchThreads } from "@/lib/content/research";
import { useEditorStore } from "@/lib/store";

const linkClass = "text-[13px] text-accent-link hover:underline";

export function ResearchFocus() {
  const openFile = useEditorStore((s) => s.openFile);

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-3">
        {researchThreads.map((t) => (
          <article key={t.title} className="flex flex-col rounded border border-border bg-sidebar-bg p-5" data-reveal>
            <h3 className="text-[13px] font-semibold text-accent-link">{t.title}</h3>
            <p className="mt-2 text-[15px] font-medium leading-snug text-text-body">{t.question}</p>
            <p className="mt-3 flex-1 text-[13px] leading-relaxed text-text-muted">{t.summary}</p>
            <p className="mt-4 text-[12px] text-text-body">{t.venue}</p>
            {t.link && (
              <a href={t.link.href} target="_blank" rel="noopener noreferrer" className={`mt-1 ${linkClass}`}>
                {t.link.label}
              </a>
            )}
            {t.tabId && (
              <button onClick={() => openFile(t.tabId!)} className={`mt-1 self-start ${linkClass}`}>
                Read the write-up
              </button>
            )}
          </article>
        ))}
      </div>
      <button onClick={() => openFile("resume")} className={`mt-5 ${linkClass}`} data-reveal>
        See all publications
      </button>
    </>
  );
}
