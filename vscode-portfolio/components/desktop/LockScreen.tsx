"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";

// hyprlock: dimmed wallpaper, big clock, and a ring that lights a segment per
// keypress. It never reads or stores what is typed; Enter or a click unlocks.
export function LockScreen({ onUnlock }: { onUnlock: () => void }) {
  const [now, setNow] = useState(() => new Date());
  const [presses, setPresses] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      e.preventDefault();
      e.stopPropagation();
      if (e.key === "Enter" || e.key === "Escape") onUnlock();
      else setPresses((p) => p + 1);
    }
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [onUnlock]);

  return (
    <button
      onClick={onUnlock}
      aria-label="Unlock"
      className="hypr-lock absolute inset-0 z-50 flex cursor-default flex-col items-center justify-center overflow-hidden text-[#c9d1d9]"
    >
      <span className="hypr-lock-bg absolute inset-0" aria-hidden="true" />
      <span className="relative text-7xl font-extrabold tabular-nums text-[#e9edf3] [text-shadow:0_4px_18px_rgba(0,0,0,0.55)] sm:text-9xl">
        {now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}
      </span>
      <span className="relative mt-3 text-lg sm:text-xl">
        {now.toLocaleDateString("en-GB", { weekday: "long", day: "2-digit", month: "long" }).replace(/^(\w+) /, "$1, ")}
      </span>
      <span className="relative mt-14 flex items-center gap-3 text-[15px] text-[#c9d1d9]/85">
        <Icon name="account" size={16} /> thorodinson
      </span>
      <svg width="150" height="150" viewBox="0 0 150 150" className="relative mt-6" aria-hidden="true">
        <circle cx="75" cy="75" r="70" fill="rgba(13,17,23,0.45)" stroke="rgba(88,208,255,0.95)" strokeWidth="6" />
        {presses > 0 && (
          <circle
            cx="75"
            cy="75"
            r="70"
            fill="none"
            stroke={`hsl(${(196 + presses * 47) % 360} 90% 70%)`}
            strokeWidth="6"
            strokeDasharray="70 370"
            transform={`rotate(${presses * 83} 75 75)`}
          />
        )}
      </svg>
      <span className="relative mt-8 text-[12px] text-[#8b949e]">Press Enter or click to unlock</span>
    </button>
  );
}
