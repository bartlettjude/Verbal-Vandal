"use client";

type AdultModeModalProps = {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function AdultModeModal({ open, onConfirm, onCancel }: AdultModeModalProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm px-6">
      <div className="w-full max-w-md rounded-3xl border border-white/20 bg-stone-900/95 p-8 text-white shadow-[0_20px_60px_rgba(0,0,0,0.65)]">
        <h2 className="text-2xl font-bold uppercase tracking-[0.35em] text-red-400">Warning</h2>
        <p className="mt-4 text-sm text-white/80">
          You&apos;re about to unleash the explicit arsenal. Expect strong language, savage burns, and zero mercy.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-white transition hover:bg-white/10"
          >
            Maybe Not
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-red-500 via-fuchsia-500 to-purple-500 px-5 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-white shadow-[0_10px_40px_rgba(244,63,94,0.4)] transition hover:scale-[1.02]"
          >
            Bring It On
          </button>
        </div>
      </div>
    </div>
  );
}


