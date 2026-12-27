"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { useEditorStore } from "@/lib/store";
import { identity } from "@/lib/content/identity";
import { useMusic } from "@/lib/audio";
import type { MdiName } from "@/lib/mdi";
import { Icon } from "./Icon";

export type Workspace = 1 | 2 | 3;

const iconButton = "flex h-full items-center px-[9px] transition-colors hover:text-[#58d0ff]";

// The readings are for show, but they move like the real bar does.
function useStats() {
  const [stats, setStats] = useState({ cpu: 12, ghz: 2.4, mem: 6.9, temp: 52 });
  useEffect(() => {
    const id = setInterval(() => {
      const cpu = 6 + Math.floor(Math.random() * 26);
      setStats({
        cpu,
        ghz: 1.8 + cpu / 24,
        mem: 6.6 + Math.random() * 0.7,
        temp: 47 + Math.floor(cpu / 2),
      });
    }, 5000);
    return () => clearInterval(id);
  }, []);
  return stats;
}

// Matches the Waybar format "{:%a %d %b   %H:%M}".
function useClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 5000);
    return () => clearInterval(id);
  }, []);
  if (!now) return { date: "", time: "" };
  const part = (o: Intl.DateTimeFormatOptions) => now.toLocaleDateString("en-GB", o);
  return {
    date: `${part({ weekday: "short" })} ${part({ day: "2-digit" })} ${part({ month: "short" })}`,
    time: now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }),
  };
}

function Stat({ icon, children, className }: { icon: MdiName; children: React.ReactNode; className?: string }) {
  return (
    <span className={clsx("hidden items-center gap-2 whitespace-nowrap px-[5px] tabular-nums xl:flex", className)}>
      <Icon name={icon} size={15} />
      {children}
    </span>
  );
}

export function TopBar({
  workspace,
  onWorkspace,
  onLauncher,
  onPower,
}: {
  workspace: Workspace;
  onWorkspace: (w: Workspace) => void;
  onLauncher: () => void;
  onPower: () => void;
}) {
  const openFile = useEditorStore((s) => s.openFile);
  const toggleTerminal = useEditorStore((s) => s.toggleTerminal);
  const { musicOn, toggle: toggleMusic } = useMusic();
  const [awake, setAwake] = useState(false);
  const { cpu, ghz, mem, temp } = useStats();
  const { date, time } = useClock();

  return (
    <div className="desk-topbar relative z-30 flex h-11 shrink-0 items-center justify-between border-b border-[#30363d] bg-[#0d1117] text-[13px] text-[#c9d1d9]">
      <div className="flex h-full items-center">
        <button
          onClick={onLauncher}
          title="Applications (Ctrl+Space)"
          aria-label="Applications"
          className="flex h-full items-center pl-4 pr-3.5 text-[#58d0ff] transition-colors hover:text-white"
        >
          <Icon name="hammer" size={20} />
        </button>
        {([1, 2, 3] as const).map((w) => (
          <button
            key={w}
            onClick={() => onWorkspace(w)}
            aria-label={`Workspace ${w}`}
            aria-current={w === workspace ? "true" : undefined}
            className={clsx(
              "desk-workspace mx-[3px] rounded px-2.5 py-1 leading-tight transition-colors",
              w === workspace
                ? "bg-[#58d0ff] font-bold text-[#010409]"
                : "font-semibold text-[#6e7681] hover:bg-[#161b22] hover:text-[#c9d1d9]"
            )}
          >
            {w}
          </button>
        ))}
        <div className="ml-1 hidden h-full items-center sm:flex">
          <a
            href={identity.github}
            target="_blank"
            rel="noopener noreferrer"
            title="Browser: GitHub"
            aria-label="Open GitHub"
            className={iconButton}
          >
            <Icon name="browser" />
          </a>
          <button
            onClick={() => {
              openFile("projects");
              onWorkspace(1);
            }}
            title="Files: projects"
            aria-label="Open projects"
            className={iconButton}
          >
            <Icon name="folder" />
          </button>
          <button
            onClick={() => {
              toggleTerminal(true);
              onWorkspace(1);
            }}
            title="Terminal"
            aria-label="Open terminal"
            className={iconButton}
          >
            <Icon name="console" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2.5 whitespace-nowrap font-semibold tabular-nums md:absolute md:left-1/2 md:-translate-x-1/2">
        <Icon name="clock" size={15} className="hidden sm:block" />
        <span className="hidden sm:inline">{date}</span>
        <span>{time}</span>
      </div>

      <div className="flex h-full items-center">
        <Stat icon="cpu">
          {cpu}% {ghz.toFixed(1)}GHz
        </Stat>
        <Stat icon="memory">{mem.toFixed(1)}/15.3GB</Stat>
        <Stat icon="thermometer" className="mr-2.5">
          {temp}°C
        </Stat>
        {(["wifi", "clipboard", "cloud", "bluetooth"] as const).map((n) => (
          <span key={n} className={clsx("hidden px-[9px] lg:block", n === "cloud" && "text-[#58d0ff]")}>
            <Icon name={n} />
          </span>
        ))}
        <button
          onClick={toggleMusic}
          title={musicOn ? "Lo-fi: on (click to mute)" : "Lo-fi coding music: click to play"}
          aria-label={musicOn ? "Mute music" : "Play music"}
          className={iconButton}
        >
          <Icon name={musicOn ? "volume" : "volumeMute"} />
        </button>
        <span className="mr-1 hidden h-1.5 w-[58px] overflow-hidden rounded bg-[#161b22] md:block">
          <span
            className="desk-fill block h-full rounded bg-[#58d0ff] transition-[width] duration-300"
            style={{ width: musicOn ? "62%" : "0%" }}
          />
        </span>
        <span className="ml-2 hidden items-center gap-1.5 px-[5px] tabular-nums sm:flex">
          <Icon name="battery" size={16} />
          76%
        </span>
        <button
          onClick={() => setAwake((a) => !a)}
          title={awake ? "Staying awake" : "Normal (locks when idle)"}
          aria-label="Stay awake"
          aria-pressed={awake}
          className={clsx(iconButton, "hidden md:flex", awake && "text-[#d29922]")}
        >
          <Icon name={awake ? "coffee" : "coffeeOutline"} />
        </button>
        <button
          onClick={onPower}
          title="Power menu"
          aria-label="Power menu"
          className="flex h-full items-center pl-[9px] pr-3.5 transition-colors hover:text-[#ec8e2c]"
        >
          <Icon name="power" />
        </button>
      </div>
    </div>
  );
}
