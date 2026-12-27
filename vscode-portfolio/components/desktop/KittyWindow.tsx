"use client";

import { useEditorStore } from "@/lib/store";
import { identity } from "@/lib/content/identity";

const HAMMER = `  ▄▄▄▄▄▄▄▄▄▄▄
 ███████████████
 ███████████████
 ███████████████
  ▀▀▀▀███▀▀▀▀
      ███
      ███
      ███
      ███
      ▀█▀`;

const INFO: [string, string][] = [
  ["os", "Ubuntu 25.10"],
  ["host", "Inspiron 13 5310"],
  ["wm", "Hyprland"],
  ["bar", "Waybar"],
  ["shell", "zsh"],
  ["term", "kitty"],
  ["theme", "GitHub Dark Colorblind"],
  ["focus", "ML Research, Software"],
];

const SWATCHES = ["#0d1117", "#30363d", "#8b949e", "#c9d1d9", "#58d0ff", "#58a6ff", "#bc8cff", "#d29922", "#ec8e2c"];

const LINKS: [string, string][] = [
  ["home", "home"],
  ["projects", "projects"],
  ["research", "aes-key-recovery"],
  ["resume", "resume"],
  ["contact", "contact"],
];

function Prompt({ children }: { children?: React.ReactNode }) {
  return (
    <p>
      <span className="text-[#58a6ff]">~</span> <span className="text-[#58d0ff]">❯</span> {children}
    </p>
  );
}

export function KittyWindow({ onOpen }: { onOpen: () => void }) {
  const openFile = useEditorStore((s) => s.openFile);

  return (
    <div className="hypr-window desk-widget absolute inset-x-3 top-3 sm:inset-x-auto sm:left-8 sm:top-8 sm:w-[580px]">
      <div className="hypr-window-body bg-[#0d1117]/95 p-4 text-[12.5px] leading-relaxed text-[#c9d1d9] backdrop-blur sm:p-5">
        <Prompt>fastfetch</Prompt>
        <div className="mt-3 flex gap-7">
          <pre className="desk-ascii hidden leading-[1.15] text-[#58d0ff] sm:block" aria-hidden="true">
            {HAMMER}
          </pre>
          <div className="min-w-0">
            <p className="font-bold text-[#58d0ff]">thorodinson@portfolio</p>
            <p className="text-[#30363d]">{"─".repeat(21)}</p>
            {INFO.map(([k, v]) => (
              <p key={k}>
                <span className="inline-block w-14 text-[#58a6ff]">{k}</span>
                {v}
              </p>
            ))}
            <div className="mt-2 flex" aria-hidden="true">
              {SWATCHES.map((c) => (
                <span key={c} className="h-3.5 w-5" style={{ background: c }} />
              ))}
            </div>
          </div>
        </div>
        <div className="mt-4">
          <Prompt>ls ~/portfolio</Prompt>
        </div>
        <div className="flex flex-wrap gap-x-5">
          {LINKS.map(([label, id]) => (
            <button
              key={id}
              onClick={() => {
                openFile(id);
                onOpen();
              }}
              className="text-[#58a6ff] underline-offset-4 hover:text-[#58d0ff] hover:underline"
            >
              {label}/
            </button>
          ))}
          <a
            href={identity.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#bc8cff] underline-offset-4 hover:underline"
          >
            github
          </a>
        </div>
        <div className="mt-3">
          <Prompt>
            <span className="kitty-cursor inline-block h-[1.1em] w-[0.6em] translate-y-[0.2em] bg-[#58d0ff]" />
          </Prompt>
        </div>
      </div>
    </div>
  );
}
