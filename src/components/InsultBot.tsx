"use client";

import { classNames } from "@/utils/classNames";

type InsultBotProps = {
  isTalking: boolean;
  isAdultMode: boolean;
};

export function InsultBot({ isTalking, isAdultMode }: InsultBotProps) {
  const botClass = classNames(
    "insult-bot",
    isTalking && "insult-bot--talking",
    isAdultMode && "insult-bot--adult",
  );

  return (
    <div className={botClass} role="presentation" aria-hidden>
      <div className="insult-bot__shadow" />
      <div className="insult-bot__body">
        <div className="insult-bot__hood" />
        <div className="insult-bot__face">
          <span className="insult-bot__eye insult-bot__eye--left" />
          <span className="insult-bot__eye insult-bot__eye--right" />
          <span className="insult-bot__brow insult-bot__brow--left" />
          <span className="insult-bot__brow insult-bot__brow--right" />
          <span className="insult-bot__mouth" />
          <span className="insult-bot__teeth" />
        </div>
        <div className="insult-bot__jacket">
          <span className="insult-bot__lapel insult-bot__lapel--left" />
          <span className="insult-bot__lapel insult-bot__lapel--right" />
        </div>
        <div className="insult-bot__badges">
          <span className="insult-bot__badge insult-bot__badge--one" />
          <span className="insult-bot__badge insult-bot__badge--two" />
        </div>
      </div>
    </div>
  );
}

