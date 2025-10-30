"use client";

import { ReactNode } from "react";

import { classNames } from "@/utils/classNames";

type GenerateButtonProps = {
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
};

export function GenerateButton({ onClick, disabled, children }: GenerateButtonProps) {
  const buttonClass = classNames(
    "group relative inline-flex items-center justify-center rounded-full px-10 py-4 text-base font-semibold uppercase tracking-[0.35em]",
    "text-white transition focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-200",
    disabled
      ? "cursor-not-allowed bg-pink-700/40 text-white/70"
      : "bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 shadow-lg shadow-pink-500/40 hover:scale-[1.02]",
  );

  return (
    <button type="button" disabled={disabled} onClick={onClick} className={buttonClass}>
      <span className="relative flex items-center gap-2">{children}</span>
    </button>
  );
}

