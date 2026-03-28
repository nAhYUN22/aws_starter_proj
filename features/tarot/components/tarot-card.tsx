"use client";

import { motion } from "framer-motion";

import { cn } from "@/lib/cn";
import { CardOrientation, TarotCard as TarotCardType } from "@/types/tarot";

import { TarotCardBack } from "./tarot-card-back";
import { TarotCardFront } from "./tarot-card-front";

type TarotCardProps = {
  card?: TarotCardType;
  revealed?: boolean;
  orientation?: CardOrientation;
  interactive?: boolean;
  disabled?: boolean;
  dimmed?: boolean;
  highlighted?: boolean;
  size?: "spread" | "slot" | "result";
  layoutId?: string;
  onClick?: () => void;
};

const sizeClass: Record<NonNullable<TarotCardProps["size"]>, string> = {
  spread: "h-[182px] w-[116px] sm:h-[210px] sm:w-[132px] md:h-[238px] md:w-[150px]",
  slot: "h-[170px] w-[108px] sm:h-[200px] sm:w-[126px]",
  result: "h-[258px] w-[165px] sm:h-[300px] sm:w-[192px]",
};

export function TarotCard({
  card,
  revealed = false,
  orientation = "upright",
  interactive = false,
  disabled = false,
  dimmed = false,
  highlighted = false,
  size = "spread",
  layoutId,
  onClick,
}: TarotCardProps) {
  return (
    <motion.button
      type="button"
      layout
      layoutId={layoutId}
      onClick={onClick}
      disabled={disabled}
      whileHover={interactive ? { y: -9, scale: 1.03 } : undefined}
      whileTap={interactive ? { scale: 0.98, y: -2 } : undefined}
      transition={{ type: "spring", stiffness: 220, damping: 24 }}
      className={cn(
        "relative rounded-[18px] transition duration-300 [perspective:1200px]",
        sizeClass[size],
        interactive && "cursor-pointer",
        dimmed && "opacity-25 blur-[0.5px] saturate-50",
        highlighted && "drop-shadow-[0_0_28px_rgba(233,200,133,0.5)]",
        !interactive && !disabled && "cursor-default",
      )}
      aria-label={card ? `${card.name} 카드` : "타로 카드"}
    >
      <motion.div
        animate={{ rotateY: revealed ? 180 : 0 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-full w-full [transform-style:preserve-3d]"
      >
        <div className="absolute inset-0 [backface-visibility:hidden]">
          <TarotCardBack />
        </div>

        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div
            className={cn(
              "h-full w-full transition-transform duration-700",
              orientation === "reversed" && "rotate-180",
            )}
          >
            {card ? (
              <TarotCardFront card={card} orientation={orientation} />
            ) : (
              <TarotCardBack />
            )}
          </div>
        </div>
      </motion.div>
    </motion.button>
  );
}
