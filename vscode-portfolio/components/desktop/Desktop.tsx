"use client";

import { useCallback, useEffect, useState } from "react";
import clsx from "clsx";
import { useEditorStore } from "@/lib/store";
import { useIsMobile } from "@/lib/useViewport";
import { EditorShell } from "../shell/EditorShell";
import { TopBar, type Workspace } from "./TopBar";
import { KittyWindow } from "./KittyWindow";
import { Launcher, PowerMenu } from "./Menus";
import { LockScreen } from "./LockScreen";
import { UrlSync } from "../UrlSync";
import { SketchFilters } from "../easter/SketchFilters";

const WALLPAPER = "#0d1117 url(/images/wallpaper.webp) center / cover no-repeat";

// Paper wallpaper so the desktop behind the window also turns to sketch.
const DESKTOP_BG_SKETCH =
  "repeating-linear-gradient(48deg, rgba(58,47,16,0.035) 0 1px, transparent 1px 6px), radial-gradient(ellipse at 80% 85%, rgba(150,110,55,0.12) 0%, transparent 55%), linear-gradient(135deg, #efe6cf 0%, #e7dbbd 60%, #e0d2af 100%)";

// My Hyprland desktop. Workspace 1 holds the portfolio window, 2 a kitty
// terminal, and 3 is empty so the wallpaper shows.
export function Desktop() {
  const windowState = useEditorStore((s) => s.windowState);
  const setWindowState = useEditorStore((s) => s.setWindowState);
  const sketchMode = useEditorStore((s) => s.sketchMode);
  const isMobile = useIsMobile();
  const [desk, setDesk] = useState<2 | 3>(2);
  const [overlay, setOverlay] = useState<"launcher" | "power" | "lock" | null>(null);

  const visible = windowState === "normal" || windowState === "maximized";
  const floating = windowState === "normal" && !isMobile;
  const workspace: Workspace = visible ? 1 : desk;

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

  const goTo = useCallback(
    (w: Workspace) => {
      if (w === 1) {
        if (!visible) setWindowState("maximized");
      } else {
        setDesk(w);
        setWindowState("minimized");
      }
    },
    [visible, setWindowState]
  );
  const openWindow = useCallback(() => goTo(1), [goTo]);
  const showDesktop = useCallback(() => goTo(2), [goTo]);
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
          workspace={workspace}
          onWorkspace={goTo}
          onLauncher={() => setOverlay("launcher")}
          onPower={() => setOverlay("power")}
        />
      )}

      <div className="relative flex-1 overflow-hidden">
        {workspace === 2 && <KittyWindow onOpen={openWindow} />}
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
