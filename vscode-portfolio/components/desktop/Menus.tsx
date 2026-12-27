"use client";

import { useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import { useEditorStore } from "@/lib/store";
import { identity } from "@/lib/content/identity";
import type { MdiName } from "@/lib/mdi";
import { Icon } from "./Icon";

interface MenuItem {
  label: string;
  hint?: string;
  icon: MdiName;
  run: () => void;
}

// Lowercase and drop accents, so "resume" finds "Résumé".
const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function MenuList({
  items,
  selected,
  onSelect,
  onRun,
}: {
  items: MenuItem[];
  selected: number;
  onSelect: (i: number) => void;
  onRun: (item: MenuItem) => void;
}) {
  return (
    <ul>
      {items.map((item, i) => (
        <li key={item.label}>
          <button
            onClick={() => onRun(item)}
            onMouseEnter={() => onSelect(i)}
            className={clsx(
              "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-[13px]",
              i === selected ? "bg-[#58d0ff]/15 text-white" : "text-[#c9d1d9]"
            )}
          >
            <Icon name={item.icon} size={17} className="shrink-0 text-[#58d0ff]" />
            <span className="flex-1 truncate">{item.label}</span>
            {item.hint && <span className="text-[11px] text-[#8b949e]">{item.hint}</span>}
          </button>
        </li>
      ))}
    </ul>
  );
}

// Arrow keys, Enter and Escape for whichever menu is open.
function useMenuKeys(items: MenuItem[], onClose: () => void) {
  const [index, setIndex] = useState(0);
  const selected = Math.min(index, Math.max(0, items.length - 1));

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      } else if ((e.key === "ArrowDown" || e.key === "ArrowUp") && items.length) {
        e.preventDefault();
        const step = e.key === "ArrowDown" ? 1 : -1;
        setIndex((selected + step + items.length) % items.length);
      } else if (e.key === "Enter" && items[selected]) {
        e.preventDefault();
        onClose();
        items[selected].run();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [items, selected, onClose]);

  return { selected, setIndex };
}

export function Launcher({ onClose, onOpen, onLock }: { onClose: () => void; onOpen: () => void; onLock: () => void }) {
  const openFile = useEditorStore((s) => s.openFile);
  const toggleTerminal = useEditorStore((s) => s.toggleTerminal);
  const [query, setQuery] = useState("");

  const items = useMemo<MenuItem[]>(() => {
    const file = (label: string, id: string, icon: MdiName, hint = "Open"): MenuItem => ({
      label,
      hint,
      icon,
      run: () => {
        openFile(id);
        onOpen();
      },
    });
    const all: MenuItem[] = [
      file("Home", "home", "account"),
      file("Projects", "projects", "folder"),
      file("AES Key Recovery", "aes-key-recovery", "lock", "Research"),
      file("Résumé", "resume", "clipboard"),
      file("Open Source", "open-source", "hammer"),
      file("Contact", "contact", "account"),
      {
        label: "Terminal",
        hint: "kitty",
        icon: "console",
        run: () => {
          toggleTerminal(true);
          onOpen();
        },
      },
      {
        label: "GitHub",
        hint: "Browser",
        icon: "browser",
        run: () => window.open(identity.github, "_blank", "noopener,noreferrer"),
      },
      { label: "Lock Screen", hint: "Command", icon: "lock", run: onLock },
    ];
    const q = fold(query.trim());
    return q ? all.filter((i) => fold(`${i.label} ${i.hint ?? ""}`).includes(q)) : all;
  }, [query, openFile, toggleTerminal, onOpen, onLock]);

  const { selected, setIndex } = useMenuKeys(items, onClose);

  return (
    <div className="absolute inset-0 z-40 flex items-start justify-center px-3 pt-[14vh]" onClick={onClose}>
      <div
        role="dialog"
        aria-label="Applications"
        onClick={(e) => e.stopPropagation()}
        className="desk-menu w-full max-w-xl overflow-hidden rounded-xl border border-[#58d0ff]/35 bg-[#0d1117]/95 shadow-2xl backdrop-blur-md"
      >
        <div className="flex items-center gap-3 border-b border-[#30363d] px-4 py-3">
          <Icon name="search" className="text-[#8b949e]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
            }}
            placeholder="Search for anything..."
            aria-label="Search applications"
            className="w-full bg-transparent text-[14px] text-[#c9d1d9] outline-none placeholder:text-[#6e7681]"
          />
        </div>
        <div className="max-h-[50vh] overflow-y-auto p-2">
          {items.length ? (
            <MenuList
              items={items}
              selected={selected}
              onSelect={setIndex}
              onRun={(item) => {
                onClose();
                item.run();
              }}
            />
          ) : (
            <p className="px-3 py-4 text-[13px] text-[#8b949e]">No results</p>
          )}
        </div>
      </div>
    </div>
  );
}

export function PowerMenu({
  onClose,
  onLock,
  onDesktop,
}: {
  onClose: () => void;
  onLock: () => void;
  onDesktop: () => void;
}) {
  const items = useMemo<MenuItem[]>(
    () => [
      { label: "Lock", icon: "lock", run: onLock },
      { label: "Suspend", icon: "suspend", run: onLock },
      { label: "Logout", icon: "logout", run: onDesktop },
      { label: "Reboot", icon: "restart", run: () => window.location.reload() },
    ],
    [onLock, onDesktop]
  );
  const { selected, setIndex } = useMenuKeys(items, onClose);

  return (
    <div className="absolute inset-0 z-40" onClick={onClose}>
      <div
        role="dialog"
        aria-label="Power menu"
        onClick={(e) => e.stopPropagation()}
        className="desk-menu absolute right-2 top-[52px] w-52 rounded-[10px] border border-[#58d0ff]/35 bg-[#0d1117]/95 p-1.5 shadow-2xl backdrop-blur-md"
      >
        <MenuList
          items={items}
          selected={selected}
          onSelect={setIndex}
          onRun={(item) => {
            onClose();
            item.run();
          }}
        />
      </div>
    </div>
  );
}
