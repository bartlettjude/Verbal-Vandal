"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { AdultModeModal } from "@/components/AdultModeModal";
import { GenerateButton } from "@/components/GenerateButton";
import { InsultBot } from "@/components/InsultBot";
import { InsultDisplay } from "@/components/InsultDisplay";
import { ModeToggle } from "@/components/ModeToggle";
import { SoundToggle } from "@/components/SoundToggle";
import { InsultMode, getRandomInsult } from "@/utils/insults";
import { cancelSpeech, speakInsult, VoicePreference } from "@/utils/voice";
import { VoiceSelect } from "@/components/VoiceSelect";

const DEFAULT_PROMPT = "Tap the button to unleash a savage roast.";
const STORAGE_KEYS = {
  mode: "insulter.adultMode",
  acknowledgement: "insulter.adultModeAcknowledged",
  mute: "insulter.muted",
  voice: "insulter.voicePreference",
} as const;

function isBrowser() {
  return typeof window !== "undefined";
}

function readBooleanSetting(key: string): boolean | null {
  if (!isBrowser()) {
    return null;
  }

  const value = window.localStorage.getItem(key);
  if (value === null) {
    return null;
  }

  return value === "true";
}

function writeBooleanSetting(key: string, value: boolean) {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.setItem(key, String(value));
}

function readVoicePreference(): VoicePreference | null {
  if (!isBrowser()) {
    return null;
  }

  const value = window.localStorage.getItem(STORAGE_KEYS.voice);
  return value === "male" || value === "female" ? value : null;
}

function writeVoicePreference(value: VoicePreference) {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.setItem(STORAGE_KEYS.voice, value);
}

export default function Home() {
  const [insult, setInsult] = useState(DEFAULT_PROMPT);
  const [isAdultMode, setIsAdultMode] = useState<boolean>(false);
  const [adultAcknowledged, setAdultAcknowledged] = useState(false);
  const [showAdultModal, setShowAdultModal] = useState(false);
  const [isTalking, setIsTalking] = useState(false);
  const [muted, setMuted] = useState(false);
  const [voicePreference, setVoicePreference] = useState<VoicePreference>("female");

  const modeLabel = useMemo(() => (isAdultMode ? "18+ Mode" : "Classic Snark"), [isAdultMode]);

  const currentMode: InsultMode = isAdultMode ? "adult" : "clean";

  useEffect(() => {
    const storedMode = readBooleanSetting(STORAGE_KEYS.mode);
    if (storedMode !== null) {
      setIsAdultMode(storedMode);
    }

    const storedAck = readBooleanSetting(STORAGE_KEYS.acknowledgement);
    if (storedAck !== null) {
      setAdultAcknowledged(storedAck);
    }

    const storedMute = readBooleanSetting(STORAGE_KEYS.mute);
    if (storedMute !== null) {
      setMuted(storedMute);
    }

    const storedVoice = readVoicePreference();
    if (storedVoice) {
      setVoicePreference(storedVoice);
    }
  }, []);

  useEffect(() => {
    return () => {
      cancelSpeech();
    };
  }, []);

  const applyAdultMode = useCallback((value: boolean) => {
    setIsAdultMode(value);
    writeBooleanSetting(STORAGE_KEYS.mode, value);
  }, []);

  const applyAcknowledgement = useCallback((value: boolean) => {
    setAdultAcknowledged(value);
    writeBooleanSetting(STORAGE_KEYS.acknowledgement, value);
  }, []);

  const applyMute = useCallback((value: boolean) => {
    setMuted(value);
    writeBooleanSetting(STORAGE_KEYS.mute, value);
  }, []);

  const applyVoicePreference = useCallback((value: VoicePreference) => {
    setVoicePreference(value);
    writeVoicePreference(value);
  }, []);

  const triggerSpeech = useCallback(
    (line: string, voiceOverride?: VoicePreference) => {
      if (muted || line === DEFAULT_PROMPT) {
        cancelSpeech();
        setIsTalking(false);
        return;
      }

      setIsTalking(true);
      const preference = voiceOverride ?? voicePreference;
      void speakInsult(line, {
        callbacks: {
          onStart: () => setIsTalking(true),
          onEnd: () => setIsTalking(false),
          onError: () => setIsTalking(false),
        },
        voicePreference: preference,
      }).catch(() => setIsTalking(false));
    },
    [muted, voicePreference],
  );

  const handleGenerate = useCallback(() => {
    const nextInsult = getRandomInsult(currentMode);
    setInsult(nextInsult);
    triggerSpeech(nextInsult);
  }, [currentMode, triggerSpeech]);

  const handleModeToggle = useCallback(
    (next: boolean) => {
      if (next && !adultAcknowledged) {
        setShowAdultModal(true);
        return;
      }
      applyAdultMode(next);
    },
    [adultAcknowledged, applyAdultMode],
  );

  const handleMuteToggle = useCallback(
    (nextMuted: boolean) => {
      applyMute(nextMuted);
      if (nextMuted) {
        cancelSpeech();
        setIsTalking(false);
      } else if (insult && insult !== DEFAULT_PROMPT) {
        triggerSpeech(insult);
      }
    },
    [applyMute, insult, triggerSpeech],
  );

  const handleVoiceChange = useCallback(
    (next: VoicePreference) => {
      applyVoicePreference(next);
      if (insult && insult !== DEFAULT_PROMPT && !muted) {
        triggerSpeech(insult, next);
      }
    },
    [applyVoicePreference, insult, muted, triggerSpeech],
  );

  const confirmAdultMode = useCallback(() => {
    applyAcknowledgement(true);
    applyAdultMode(true);
    setShowAdultModal(false);
  }, [applyAcknowledgement, applyAdultMode]);

  const cancelAdultMode = useCallback(() => {
    setShowAdultModal(false);
  }, []);

  const containerClass = "relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-10 text-white sm:px-10";

  return (
    <div className={containerClass}>
      <AdultModeModal open={showAdultModal} onConfirm={confirmAdultMode} onCancel={cancelAdultMode} />

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-fuchsia-500/30 blur-[120px]" />
        <div className="absolute -right-16 bottom-24 h-64 w-64 rounded-full bg-violet-500/30 blur-[120px]" />
        <div className="absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 rounded-full bg-rose-500/25 blur-[90px]" />
        {isAdultMode ? (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(248,113,113,0.22),_transparent_65%)]" />
        ) : null}
      </div>

      <header className="flex w-full max-w-5xl flex-col items-center gap-4 text-center">
        <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-white/70">
          Insult Automaton 3000
        </span>
        <h1 className="text-4xl font-extrabold uppercase tracking-[0.28em] text-white sm:text-5xl">
          Verbal Vandal
        </h1>
        <p className="max-w-2xl text-sm text-white/70 sm:text-base">
          Tap the big red button to let our disgruntled AI conjure a savage roast. Flip on 18+ mode when you&apos;re
          ready for the truly unhinged verbal beatdown.
        </p>
      </header>

      <main className="mt-12 grid w-full max-w-6xl flex-1 grid-cols-1 gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col items-center justify-between gap-10">
          <InsultDisplay text={insult} modeLabel={modeLabel} />
          <div className="flex flex-col items-center gap-6">
            <GenerateButton onClick={handleGenerate}>Generate Insult</GenerateButton>
            <div className="insult-controls">
              <ModeToggle enabled={isAdultMode} onToggle={handleModeToggle} />
              <SoundToggle muted={muted} onToggle={handleMuteToggle} />
            </div>
            <VoiceSelect value={voicePreference} onChange={handleVoiceChange} />
          </div>
        </div>

        <div className="flex flex-col items-center justify-end gap-6">
          <InsultBot isTalking={isTalking} isAdultMode={isAdultMode} />
          <div className="rounded-3xl border border-white/10 bg-white/10 px-6 py-4 text-center text-xs uppercase tracking-[0.25em] text-white/70 backdrop-blur">
            {isTalking ? "Delivering devastation..." : "Awaiting your command."}
          </div>
        </div>
      </main>

      <footer className="mt-16 flex w-full max-w-5xl flex-col items-center gap-4 text-center text-xs uppercase tracking-[0.25em] text-white/60">
        <p>
          Built for laughs. Please roast responsibly.
        </p>
      </footer>
    </div>
  );
}
