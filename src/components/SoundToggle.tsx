"use client";

import { classNames } from "@/utils/classNames";

type SoundToggleProps = {
  muted: boolean;
  onToggle: (value: boolean) => void;
};

export function SoundToggle({ muted, onToggle }: SoundToggleProps) {
  const buttonClass = classNames(
    "inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-semibold uppercase tracking-widest text-white transition",
    "backdrop-blur-sm",
    muted ? "border-white/20 bg-white/10 hover:bg-white/20" : "border-emerald-400/60 bg-emerald-500/20 hover:bg-emerald-500/30",
  );

  return (
    <button
      type="button"
      onClick={() => onToggle(!muted)}
      className={buttonClass}
      aria-pressed={!muted}
      aria-label={muted ? "Unmute insults" : "Mute insults"}
    >
      <span aria-hidden>{muted ? "🔇" : "🔊"}</span>
      {muted ? "Muted" : "Sound On"}
    </button>
  );
}

