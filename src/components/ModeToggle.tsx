"use client";

import { classNames } from "@/utils/classNames";

type ModeToggleProps = {
  enabled: boolean;
  onToggle: (value: boolean) => void;
};

export function ModeToggle({ enabled, onToggle }: ModeToggleProps) {
  const buttonClass = classNames(
    "inline-flex items-center gap-3 rounded-full border px-4 py-2 text-sm font-semibold text-white transition",
    "backdrop-blur-sm",
    enabled ? "border-red-400/80 bg-red-500/25" : "border-white/20 bg-white/10 hover:bg-white/20",
  );

  const trackClass = classNames(
    "relative flex h-6 w-10 items-center rounded-full transition",
    enabled ? "bg-red-400/90" : "bg-white/30",
  );

  const knobClass = classNames(
    "pointer-events-none h-5 w-5 rounded-full bg-white shadow transition-transform duration-300",
    enabled ? "translate-x-4" : "translate-x-1",
  );

  return (
    <button type="button" onClick={() => onToggle(!enabled)} className={buttonClass} aria-pressed={enabled}>
      <span className={trackClass}>
        <span className={knobClass} />
      </span>
      <span className="uppercase tracking-widest">18+ Mode</span>
    </button>
  );
}

