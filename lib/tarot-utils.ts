import { MAJOR_ARCANA } from "@/data/tarot-cards";
import {
  CardOrientation,
  ReadingMode,
  SelectedCard,
  SpreadCard,
  SpreadSlot,
  THREE_CARD_SLOTS,
  TarotCard,
} from "@/types/tarot";

export const CARD_POOL_FALLBACK_COUNT = 10;

export function shuffleCards(cards: TarotCard[]) {
  const next = [...cards];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

export function createDeck() {
  if (MAJOR_ARCANA.length === 0) {
    return [];
  }
  return shuffleCards(MAJOR_ARCANA);
}

export function spreadCardCount(mode: ReadingMode) {
  return mode === "single" ? 9 : 12;
}

export function createSpreadCards(deck: TarotCard[], mode: ReadingMode): SpreadCard[] {
  const count = Math.min(spreadCardCount(mode), deck.length || CARD_POOL_FALLBACK_COUNT);
  return deck.slice(0, count).map((card, index) => ({
    instanceId: `${card.id}-${Date.now()}-${index}-${Math.random().toString(16).slice(2, 8)}`,
    cardId: card.id,
  }));
}

export function cardOrientation(): CardOrientation {
  return Math.random() > 0.5 ? "upright" : "reversed";
}

export function getPickSlot(mode: ReadingMode, currentPickIndex: number): SpreadSlot {
  if (mode === "single") {
    return "single";
  }
  return THREE_CARD_SLOTS[Math.min(currentPickIndex, THREE_CARD_SLOTS.length - 1)];
}

export function getSpreadTransforms(count: number, mobile: boolean) {
  const center = (count - 1) / 2;
  return Array.from({ length: count }, (_, index) => {
    const offset = index - center;
    if (mobile) {
      return {
        x: offset * 34,
        y: Math.abs(offset) * 2.4,
        rotate: offset * 2.4,
      };
    }
    return {
      x: offset * 58,
      y: Math.abs(offset) * 4.5,
      rotate: offset * 5.2,
    };
  });
}

export function summarizeThreeCardFlow(cards: SelectedCard[]) {
  const past = cards.find((item) => item.slot === "past");
  const present = cards.find((item) => item.slot === "present");
  const future = cards.find((item) => item.slot === "future");

  if (!past || !present || !future) {
    return "카드가 모두 모이면 흐름 요약이 나타납니다.";
  }

  const pastTone =
    past.orientation === "upright"
      ? "과거에는 중요한 기반이 만들어졌고"
      : "과거의 미해결 감정이 아직 흔적으로 남아 있고";

  const presentTone =
    present.orientation === "upright"
      ? "현재는 중심을 잡아 흐름을 정리할 수 있는 시기이며"
      : "현재는 속도를 조절하며 우선순위를 재정비할 필요가 있으며";

  const futureTone =
    future.orientation === "upright"
      ? "앞으로는 점진적이지만 안정적인 확장이 기대됩니다."
      : "앞으로는 조급함을 낮출수록 더 좋은 결과로 수렴합니다.";

  return `${pastTone} ${presentTone} ${futureTone}`;
}

export function findCardById(cardId: string) {
  return MAJOR_ARCANA.find((card) => card.id === cardId);
}
