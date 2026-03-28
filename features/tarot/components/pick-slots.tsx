"use client";

import { motion } from "framer-motion";

import { SLOT_LABEL, SelectedCard, SpreadSlot } from "@/types/tarot";

import { TarotCard } from "./tarot-card";

type PickSlotsProps = {
  mode: "single" | "three";
  selectedCards: SelectedCard[];
  revealing: boolean;
};

const SLOT_ORDER: SpreadSlot[] = ["single", "past", "present", "future"];

export function PickSlots({ mode, selectedCards, revealing }: PickSlotsProps) {
  const targets = mode === "single" ? SLOT_ORDER.slice(0, 1) : SLOT_ORDER.slice(1);

  return (
    <section className="grid w-full gap-3 sm:gap-4">
      <div className={mode === "single" ? "mx-auto" : "mx-auto grid grid-cols-3 gap-3 sm:gap-5"}>
        {targets.map((slot) => {
          const selected = selectedCards.find((item) => item.slot === slot);

          return (
            <div key={slot} className="grid justify-items-center gap-2">
              <p className="text-[11px] tracking-[0.18em] text-indigo-100/70">{SLOT_LABEL[slot]}</p>
              <motion.div
                layout
                className="grid h-[170px] w-[108px] place-items-center rounded-[18px] border border-dashed border-amber-200/25 bg-indigo-200/[0.03] sm:h-[200px] sm:w-[126px]"
              >
                {selected ? (
                  <TarotCard
                    layoutId={`card-${selected.instanceId}`}
                    card={selected.card}
                    revealed
                    orientation={selected.orientation}
                    size="slot"
                    highlighted={revealing}
                  />
                ) : (
                  <span className="text-[10px] tracking-[0.16em] text-indigo-200/40">PENDING</span>
                )}
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
