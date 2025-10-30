"use client";

import { useEffect, useState } from "react";

type InsultDisplayProps = {
  text: string;
  modeLabel: string;
};

export function InsultDisplay({ text, modeLabel }: InsultDisplayProps) {
  const [renderKey, setRenderKey] = useState(0);

  useEffect(() => {
    setRenderKey((prev) => prev + 1);
  }, [text]);

  return (
    <section className="relative flex w-full max-w-3xl flex-col items-center">
      <span className="mb-3 rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.35em] text-white/70 backdrop-blur">
        {modeLabel}
      </span>
      <div className="insult-bubble w-full rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-[3px] shadow-xl">
        <div className="rounded-[calc(theme(borderRadius.3xl)-3px)] bg-stone-900/80 p-8 text-center font-semibold text-3xl leading-tight text-white md:text-4xl">
          <p key={renderKey} className="insult-text">
            {text}
          </p>
        </div>
      </div>
    </section>
  );
}


