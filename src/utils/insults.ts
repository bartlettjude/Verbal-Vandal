import cleanInsults from "@/data/insults_clean.json";
import vulgarInsults from "@/data/insults_vulgar.json";

export type InsultMode = "clean" | "adult";

const pools: Record<InsultMode, string[]> = {
  clean: cleanInsults,
  adult: vulgarInsults,
};

export function getRandomInsult(mode: InsultMode): string {
  const pool = pools[mode];

  if (!pool || pool.length === 0) {
    console.warn(`No insults available for mode: ${mode}`);
    return "I'm temporarily out of material. Try again in a sec.";
  }

  const index = Math.floor(Math.random() * pool.length);
  return pool[index];
}

export function getInsultPool(mode: InsultMode): string[] {
  return pools[mode];
}


