export type SpeechCallbacks = {
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (error: Error) => void;
};

// ElevenLabs voice IDs - these are some popular pre-made voices
export type ElevenLabsVoice = {
  id: string;
  name: string;
  description: string;
  gender: "male" | "female";
};

export const ELEVENLABS_VOICES: ElevenLabsVoice[] = [
  {
    id: "21m00Tcm4TlvDq8ikWAM",
    name: "Rachel",
    description: "Calm & composed",
    gender: "female",
  },
  {
    id: "EXAVITQu4vr4xnSDxMaL",
    name: "Bella",
    description: "Soft & gentle",
    gender: "female",
  },
  {
    id: "MF3mGyEYCl7XYWbV9V6O",
    name: "Elli",
    description: "Emotional & expressive",
    gender: "female",
  },
  {
    id: "pNInz6obpgDQGcFmaJgB",
    name: "Adam",
    description: "Deep & confident",
    gender: "male",
  },
  {
    id: "VR6AewLTigWG4xSOukaG",
    name: "Arnold",
    description: "Crisp & bold",
    gender: "male",
  },
  {
    id: "ErXwobaYiN019PkySvjV",
    name: "Antoni",
    description: "Well-rounded & smooth",
    gender: "male",
  },
];

export type VoicePreference = string; // Now stores the ElevenLabs voice ID

type SpeakOptions = {
  callbacks?: SpeechCallbacks;
  voiceId?: string;
};

let currentAudio: HTMLAudioElement | null = null;

export async function speakInsult(text: string, options: SpeakOptions = {}) {
  if (typeof window === "undefined") {
    return;
  }

  const { callbacks = {}, voiceId = ELEVENLABS_VOICES[0].id } = options;

  // Cancel any currently playing audio
  cancelSpeech();

  try {
    const response = await fetch("/api/tts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text,
        voiceId,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || "Failed to generate speech");
    }

    const audioBlob = await response.blob();
    const audioUrl = URL.createObjectURL(audioBlob);

    const audio = new Audio(audioUrl);
    currentAudio = audio;

    audio.onplay = () => {
      callbacks.onStart?.();
    };

    audio.onended = () => {
      URL.revokeObjectURL(audioUrl);
      currentAudio = null;
      callbacks.onEnd?.();
    };

    audio.onerror = () => {
      URL.revokeObjectURL(audioUrl);
      currentAudio = null;
      callbacks.onError?.(new Error("Audio playback failed"));
    };

    await audio.play();
  } catch (error) {
    callbacks.onError?.(error instanceof Error ? error : new Error("Unknown error"));
  }
}

export function cancelSpeech() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
}

export function getDefaultVoiceId(): string {
  return ELEVENLABS_VOICES[0].id;
}
