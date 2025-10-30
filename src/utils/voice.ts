export type SpeechCallbacks = {
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (event: SpeechSynthesisErrorEvent) => void;
};

export type VoicePreference = "male" | "female";

type SpeakOptions = {
  callbacks?: SpeechCallbacks;
  volume?: number;
  voicePreference?: VoicePreference;
};

let cachedVoices: SpeechSynthesisVoice[] | null = null;

function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  if (typeof window === "undefined") {
    return Promise.resolve([]);
  }

  if (cachedVoices && cachedVoices.length > 0) {
    return Promise.resolve(cachedVoices);
  }

  const synth = window.speechSynthesis;

  return new Promise((resolve) => {
    const voices = synth.getVoices();
    if (voices.length > 0) {
      cachedVoices = voices;
      resolve(voices);
      return;
    }

    const handleVoicesChanged = () => {
      const loaded = synth.getVoices();
      cachedVoices = loaded;
      resolve(loaded);
      synth.removeEventListener("voiceschanged", handleVoicesChanged);
    };

    synth.addEventListener("voiceschanged", handleVoicesChanged);
  });
}

const maleKeywords = ["male", "daniel", "rishi", "brian", "matt", "john", "george", "alex", "henry", "ben"];
const femaleKeywords = ["female", "zira", "karen", "samantha", "joanna", "amy", "olivia", "luna", "ava", "emma", "sara"];

function normalize(value: string | undefined): string {
  return (value ?? "").toLowerCase();
}

function matchesPreference(voice: SpeechSynthesisVoice, preference: VoicePreference) {
  const keywords = preference === "male" ? maleKeywords : femaleKeywords;
  const name = normalize(voice.name);
  const uri = normalize(voice.voiceURI);

  return keywords.some((keyword) => name.includes(keyword) || uri.includes(keyword));
}

function selectVoice(voices: SpeechSynthesisVoice[], preference: VoicePreference): SpeechSynthesisVoice | null {
  if (voices.length === 0) {
    return null;
  }

  const preferredVoice = voices.find((voice) => matchesPreference(voice, preference));
  if (preferredVoice) {
    return preferredVoice;
  }

  const englishFallback = voices.find((voice) => normalize(voice.lang).startsWith("en"));
  if (englishFallback) {
    return englishFallback;
  }

  return voices[0];
}

export async function speakInsult(text: string, options: SpeakOptions = {}) {
  if (typeof window === "undefined") {
    return;
  }

  const { callbacks = {}, volume = 1, voicePreference = "female" } = options;

  const synth = window.speechSynthesis;
  synth.cancel();

  const voices = await loadVoices();
  const voice = selectVoice(voices, voicePreference);

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.pitch = voicePreference === "male" ? 0.6 : 0.8;
  utterance.rate = 0.95;
  utterance.volume = Math.max(0, Math.min(volume, 1));

  if (voice) {
    utterance.voice = voice;
  }

  utterance.onstart = () => callbacks.onStart?.();
  utterance.onend = () => callbacks.onEnd?.();
  utterance.onerror = (event) => callbacks.onError?.(event as SpeechSynthesisErrorEvent);

  synth.speak(utterance);
}

export function cancelSpeech() {
  if (typeof window === "undefined") {
    return;
  }

  window.speechSynthesis.cancel();
}

