import Image from "next/image";

import { CardOrientation, TarotCard } from "@/types/tarot";

const ROMAN = [
  "0",
  "I",
  "II",
  "III",
  "IV",
  "V",
  "VI",
  "VII",
  "VIII",
  "IX",
  "X",
  "XI",
  "XII",
  "XIII",
  "XIV",
  "XV",
  "XVI",
  "XVII",
  "XVIII",
  "XIX",
  "XX",
  "XXI",
];

export function TarotCardFront({
  card,
  orientation,
}: {
  card: TarotCard;
  orientation: CardOrientation;
}) {
  const numberText = ROMAN[card.number] ?? String(card.number);
  const hasImage = Boolean(card.imageUrl);

  if (hasImage) {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-[18px] border border-amber-100/35 bg-[linear-gradient(155deg,rgba(37,32,55,0.96),rgba(14,15,32,0.98))] p-2 text-amber-50">
        <div className="absolute inset-[7px] rounded-[13px] border border-amber-200/30" />
        <div className="relative h-full w-full overflow-hidden rounded-[12px] border border-amber-100/15 bg-black/20">
          <Image
            src={card.imageUrl!}
            alt={`${card.name} card`}
            fill
            sizes="(max-width: 768px) 132px, 150px"
            className="object-contain object-center"
            unoptimized
            priority={false}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden rounded-[18px] border border-amber-100/35 bg-[linear-gradient(155deg,rgba(37,32,55,0.96),rgba(14,15,32,0.98))] p-2 text-amber-50">
      <div className="absolute inset-[7px] rounded-[13px] border border-amber-200/30" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(238,218,173,0.24),transparent_35%),radial-gradient(circle_at_75%_80%,rgba(111,88,159,0.22),transparent_40%)]" />
      <div className="relative flex h-full flex-col items-center justify-between rounded-[13px] border border-amber-100/10 px-3 py-4 text-center">
        <div className="space-y-1">
          <p className="text-[10px] tracking-[0.2em] text-amber-100/70">{numberText}</p>
          <p className="text-xs tracking-[0.08em] text-amber-50/90">{card.name}</p>
        </div>

        <div className="grid place-items-center gap-2">
          <span className="text-4xl leading-none text-amber-100/85">{card.symbol}</span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-indigo-100/80">major arcana</span>
        </div>

        <div className="space-y-1">
          <div className="h-px w-14 bg-gradient-to-r from-transparent via-amber-200/50 to-transparent" />
          <p
            className={
              orientation === "upright"
                ? "text-[10px] tracking-[0.16em] text-emerald-200/85"
                : "text-[10px] tracking-[0.16em] text-rose-200/85"
            }
          >
            {orientation === "upright" ? "UPRIGHT" : "REVERSED"}
          </p>
        </div>
      </div>
    </div>
  );
}
