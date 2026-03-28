"use client";

import { useTarotStore } from "@/stores/tarot-store";

export function SoundToggle() {
  const soundEnabled = useTarotStore((state) => state.soundEnabled);
  const toggleSound = useTarotStore((state) => state.toggleSound);

  return (
    <button
      type="button"
      onClick={toggleSound}
      className="inline-flex items-center gap-2 rounded-full border border-indigo-200/25 bg-indigo-100/5 px-3 py-1.5 text-xs tracking-[0.08em] text-indigo-100 transition hover:border-amber-200/40 hover:text-amber-50"
      aria-label="사운드 토글"
    >
      <span className="text-[10px]">SOUND</span>
      <span className={soundEnabled ? "text-amber-200" : "text-indigo-300/70"}>
        {soundEnabled ? "ON" : "OFF"}
      </span>
    </button>
  );
}
