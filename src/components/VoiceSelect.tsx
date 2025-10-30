"use client";

import { classNames } from "@/utils/classNames";
import { VoicePreference } from "@/utils/voice";

type VoiceSelectProps = {
  value: VoicePreference;
  onChange: (value: VoicePreference) => void;
};

const options: Array<{ value: VoicePreference; label: string; description: string }> = [
  {
    value: "female",
    label: "Female Voice",
    description: "Sharper, sarcastic bite",
  },
  {
    value: "male",
    label: "Male Voice",
    description: "Gravelly comeback",
  },
];

export function VoiceSelect({ value, onChange }: VoiceSelectProps) {
  return (
    <fieldset className="flex w-full flex-col gap-3 text-white">
      <legend className="text-xs uppercase tracking-[0.25em] text-white/60">Voice</legend>
      <div className="flex flex-wrap gap-3">
        {options.map((option) => {
          const active = option.value === value;
          const cardClass = classNames(
            "flex min-w-[11rem] flex-1 flex-col gap-1 rounded-2xl border px-4 py-3 text-left transition",
            "backdrop-blur-sm",
            active ? "border-pink-400/70 bg-pink-500/15" : "border-white/15 bg-white/5 hover:border-white/30",
          );

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              className={cardClass}
              aria-pressed={active}
            >
              <span className="text-sm font-semibold uppercase tracking-[0.2em]">{option.label}</span>
              <span className="text-[0.7rem] uppercase tracking-[0.2em] text-white/60">
                {option.description}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

