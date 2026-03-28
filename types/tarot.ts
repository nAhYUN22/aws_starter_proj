export type ArcanaType = "major" | "minor";

export type ReadingMode = "single" | "three";

export type ReadingPhase =
  | "landing"
  | "setup"
  | "shuffling"
  | "spreading"
  | "picking"
  | "revealing"
  | "result";

export type CardOrientation = "upright" | "reversed";

export type SpreadSlot = "single" | "past" | "present" | "future";

export type TarotCard = {
  id: string;
  number: number;
  name: string;
  arcanaType: ArcanaType;
  symbol: string;
  imageUrl?: string;
  uprightMeaning: {
    keywords: string[];
    interpretation: string;
  };
  reversedMeaning: {
    keywords: string[];
    interpretation: string;
  };
};

export type SpreadCard = {
  instanceId: string;
  cardId: string;
};

export type SelectedCard = {
  instanceId: string;
  slot: SpreadSlot;
  card: TarotCard;
  orientation: CardOrientation;
  pickedAt: number;
};

export const THREE_CARD_SLOTS: SpreadSlot[] = ["past", "present", "future"];

export const SLOT_LABEL: Record<SpreadSlot, string> = {
  single: "오늘의 카드",
  past: "과거",
  present: "현재",
  future: "미래",
};
