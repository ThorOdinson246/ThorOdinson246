"use client";

import { useCallback, useEffect, useState } from "react";
import clsx from "clsx";
import { useEditorStore } from "@/lib/store";
import { useIsMobile } from "@/lib/useViewport";
import { EditorShell } from "../shell/EditorShell";
import { TopBar } from "./TopBar";
import { KittyWindow } from "./KittyWindow";
import { Launcher, PowerMenu } from "./Menus";
import { LockScreen } from "./LockScreen";
import { UrlSync } from "../UrlSync";
import { SketchFilters } from "../easter/SketchFilters";

const WALLPAPER = "#0d1117 url(/images/wallpaper.webp) center / cover no-repeat";

// Paper wallpaper so the desktop behind the window also turns to sketch.
const DESKTOP_BG_SKETCH =
  "repeating-linear-gradient(48deg, rgba(58,47,16,0.035) 0 1px, transparent 1px 6px), radial-gradient(ellipse at 80% 85%, rgba(150,110,55,0.12) 0%, transparent 55%), linear-gradient(135deg, #efe6cf 0%, #e7dbbd 60%, #e0d2af 100%)";

// My Hyprland desktop: the portfolio window, or a kitty terminal when it is
// minimized.
export function Desktop() {
  const windowState = useEditorStore((s) => s.windowState);
  const setWindowState = useEditorStore((s) => s.setWindowState);
  const sketchMode = useEditorStore((s) => s.sketchMode);
  const isMobile = useIsMobile();
  const [overlay, setOverlay] = useState<"launcher" | "power" | "lock" | null>(null);

  const visible = windowState === "normal" || windowState === "maximized";
  const floating = windowState === "normal" && !isMobile;

  useEffect(() => {
    if (isMobile && windowState === "normal") setWindowState("maximized");
  }, [isMobile, windowState, setWindowState]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey && e.code === "Space") {
        e.preventDefault();
        setOverlay((o) => (o === "lock" ? o : o === "launcher" ? null : "launcher"));
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openWindow = useCallback(() => {
    if (!visible) setWindowState("maximized");
  }, [visible, setWindowState]);
  const showDesktop = useCallback(() => setWindowState("minimized"), [setWindowState]);
  const close = useCallback(() => setOverlay(null), []);
  const lock = useCallback(() => setOverlay("lock"), []);

  return (
    <div
      className="hypr-desktop relative flex h-full flex-col overflow-hidden"
      style={{ background: sketchMode ? DESKTOP_BG_SKETCH : WALLPAPER }}
    >
      <UrlSync />
      <SketchFilters />
      {(!visible || floating) && (
        <TopBar
          onOpen={openWindow}
          onLauncher={() => setOverlay("launcher")}
          onPower={() => setOverlay("power")}
        />
      )}

      <div className="relative flex-1 overflow-hidden">
        {!sketchMode && windowState !== "maximized" && (
          <a
            href="https://www.behance.net/gallery/87602523/Chill-Mario"
            target="_blank"
            rel="noopener noreferrer"
            className="wallpaper-credit absolute bottom-2 right-3 text-[11px] text-[#8b949e] hover:text-[#c9d1d9]"
          >
            Wallpaper: &ldquo;Chill Mario&rdquo; by Pixel Jeff (recolored)
          </a>
        )}
        {!visible && <KittyWindow onOpen={openWindow} />}
        {visible && (
          <div
            className={clsx(
              "absolute transition-all duration-300",
              floating ? "hypr-window inset-x-[4%] inset-y-[5%]" : "inset-0"
            )}
          >
            <div className={clsx("h-full overflow-hidden bg-editor-bg", floating && "hypr-window-body")}>
              <EditorShell rounded={floating} />
            </div>
          </div>
        )}
      </div>

      {overlay === "launcher" && <Launcher onClose={close} onOpen={openWindow} onLock={lock} />}
      {overlay === "power" && <PowerMenu onClose={close} onLock={lock} onDesktop={showDesktop} />}
      {overlay === "lock" && <LockScreen onUnlock={close} />}
    </div>
  );
}
