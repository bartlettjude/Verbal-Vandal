"use client";

import { classNames } from "@/utils/classNames";
import { ELEVENLABS_VOICES, VoicePreference } from "@/utils/voice";

type VoiceSelectProps = {
  value: VoicePreference;
  onChange: (value: VoicePreference) => void;
};

export function VoiceSelect({ value, onChange }: VoiceSelectProps) {
  return (
    <fieldset className="flex w-full flex-col gap-3 text-white">
      <legend className="text-xs uppercase tracking-[0.25em] text-white/60">
        Voice <span className="text-pink-400/80">powered by ElevenLabs</span>
      </legend>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {ELEVENLABS_VOICES.map((voice) => {
          const active = voice.id === value;
          const cardClass = classNames(
            "flex flex-col gap-0.5 rounded-xl border px-3 py-2 text-left transition",
            "backdrop-blur-sm cursor-pointer",
            active
              ? "border-pink-400/70 bg-pink-500/15"
              : "border-white/15 bg-white/5 hover:border-white/30",
          );

          return (
            <button
              key={voice.id}
              type="button"
              onClick={() => onChange(voice.id)}
              className={cardClass}
              aria-pressed={active}
            >
              <span className="flex items-center gap-1.5">
                <span
                  className={classNames(
                    "h-1.5 w-1.5 rounded-full",
                    voice.gender === "female" ? "bg-pink-400" : "bg-blue-400",
                  )}
                />
                <span className="text-sm font-semibold">{voice.name}</span>
              </span>
              <span className="text-[0.65rem] uppercase tracking-[0.15em] text-white/50">
                {voice.description}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
