"use client";

import { motion } from "framer-motion";

import { SLOT_LABEL, SelectedCard } from "@/types/tarot";

import { TarotCard } from "./tarot-card";

type ResultCardPanelProps = {
  item: SelectedCard;
  emphasize?: boolean;
};

export function ResultCardPanel({ item, emphasize = false }: ResultCardPanelProps) {
  const meaning = item.orientation === "upright" ? item.card.uprightMeaning : item.card.reversedMeaning;

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-3xl border border-indigo-100/15 bg-indigo-100/[0.05] p-4 sm:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="mx-auto sm:mx-0">
          <TarotCard
            card={item.card}
            revealed
            orientation={item.orientation}
            size={emphasize ? "result" : "slot"}
            highlighted
          />
        </div>

        <div className="flex-1 space-y-3">
          <p className="text-[11px] tracking-[0.18em] text-amber-100/70">{SLOT_LABEL[item.slot]}</p>
          <h3 className="font-display text-2xl text-amber-50 sm:text-3xl">{item.card.name}</h3>
          <p
            className={
              item.orientation === "upright"
                ? "text-xs tracking-[0.16em] text-emerald-200/85"
                : "text-xs tracking-[0.16em] text-rose-200/85"
            }
          >
            {item.orientation === "upright" ? "정방향" : "역방향"}
          </p>

          <div className="flex flex-wrap gap-2">
            {meaning.keywords.map((keyword) => (
              <span
                key={keyword}
                className="rounded-full border border-amber-200/30 bg-amber-100/10 px-3 py-1 text-xs text-amber-50"
              >
                {keyword}
              </span>
            ))}
          </div>

          <p className="leading-relaxed text-indigo-100/85">{meaning.interpretation}</p>
        </div>
      </div>
    </motion.article>
  );
}
