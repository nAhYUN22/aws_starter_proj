"use client";

import { create } from "zustand";

import { findCardById } from "@/lib/tarot-utils";
import {
  cardOrientation,
  createDeck,
  createSpreadCards,
  getPickSlot,
} from "@/lib/tarot-utils";
import {
  ReadingMode,
  ReadingPhase,
  SelectedCard,
  SpreadCard,
  TarotCard,
} from "@/types/tarot";

type ConfigurePayload = {
  question: string;
  category: string | null;
  mode: ReadingMode;
};

type TarotStore = {
  phase: ReadingPhase;
  question: string;
  category: string | null;
  mode: ReadingMode;
  isConfigured: boolean;
  deck: TarotCard[];
  spreadCards: SpreadCard[];
  selectedCards: SelectedCard[];
  currentPickIndex: number;
  soundEnabled: boolean;
  isInteractionLocked: boolean;
  activePickInstanceId: string | null;
  error: string | null;
  enterLanding: () => void;
  enterSetup: () => void;
  configureReading: (payload: ConfigurePayload) => void;
  initializePlay: () => void;
  setPhase: (phase: ReadingPhase) => void;
  unlockInteraction: () => void;
  lockInteraction: () => void;
  toggleSound: () => void;
  pickCard: (instanceId: string) => boolean;
  completeRevealStep: () => boolean;
  replayReading: () => void;
  resetAll: () => void;
};

const baseState = {
  phase: "landing" as ReadingPhase,
  question: "",
  category: null as string | null,
  mode: "single" as ReadingMode,
  isConfigured: false,
  deck: [] as TarotCard[],
  spreadCards: [] as SpreadCard[],
  selectedCards: [] as SelectedCard[],
  currentPickIndex: 0,
  soundEnabled: false,
  isInteractionLocked: false,
  activePickInstanceId: null as string | null,
  error: null as string | null,
};

export const useTarotStore = create<TarotStore>((set, get) => ({
  ...baseState,

  enterLanding: () => {
    set({ phase: "landing" });
  },

  enterSetup: () => {
    set({ phase: "setup" });
  },

  configureReading: ({ question, category, mode }) => {
    set({
      question,
      category,
      mode,
      isConfigured: true,
      phase: "setup",
      currentPickIndex: 0,
      deck: [],
      spreadCards: [],
      selectedCards: [],
      activePickInstanceId: null,
      isInteractionLocked: false,
      error: null,
    });
  },

  initializePlay: () => {
    const { isConfigured, mode } = get();
    if (!isConfigured) {
      return;
    }

    const deck = createDeck();
    if (deck.length === 0) {
      set({
        deck: [],
        spreadCards: [],
        selectedCards: [],
        currentPickIndex: 0,
        phase: "picking",
        isInteractionLocked: true,
        error: "카드 데이터를 불러오지 못했습니다.",
      });
      return;
    }

    set({
      phase: "shuffling",
      deck,
      spreadCards: createSpreadCards(deck, mode),
      selectedCards: [],
      currentPickIndex: 0,
      isInteractionLocked: true,
      activePickInstanceId: null,
      error: null,
    });
  },

  setPhase: (phase) => {
    set({ phase });
  },

  unlockInteraction: () => {
    set({ isInteractionLocked: false });
  },

  lockInteraction: () => {
    set({ isInteractionLocked: true });
  },

  toggleSound: () => {
    set((state) => ({ soundEnabled: !state.soundEnabled }));
  },

  pickCard: (instanceId) => {
    const {
      spreadCards,
      selectedCards,
      deck,
      mode,
      currentPickIndex,
      phase,
      isInteractionLocked,
    } = get();

    if (phase !== "picking" || isInteractionLocked) {
      return false;
    }

    const spreadCard = spreadCards.find((item) => item.instanceId === instanceId);
    if (!spreadCard) {
      return false;
    }

    const card = deck.find((item) => item.id === spreadCard.cardId) ?? findCardById(spreadCard.cardId);

    if (!card) {
      return false;
    }

    const nextCard: SelectedCard = {
      instanceId,
      slot: getPickSlot(mode, currentPickIndex),
      card,
      orientation: cardOrientation(),
      pickedAt: Date.now(),
    };

    set({
      selectedCards: [...selectedCards, nextCard],
      spreadCards: spreadCards.filter((item) => item.instanceId !== instanceId),
      deck: deck.filter((item) => item.id !== card.id),
      currentPickIndex: mode === "three" ? Math.min(currentPickIndex + 1, 2) : 0,
      phase: "revealing",
      activePickInstanceId: instanceId,
      isInteractionLocked: true,
    });

    return true;
  },

  completeRevealStep: () => {
    const { selectedCards, mode } = get();
    const done = selectedCards.length >= (mode === "single" ? 1 : 3);

    set({
      phase: done ? "result" : "picking",
      activePickInstanceId: null,
      isInteractionLocked: false,
    });

    return done;
  },

  replayReading: () => {
    const { isConfigured, mode } = get();
    if (!isConfigured) {
      return;
    }

    const deck = createDeck();
    if (deck.length === 0) {
      set({
        deck: [],
        spreadCards: [],
        selectedCards: [],
        currentPickIndex: 0,
        phase: "picking",
        isInteractionLocked: true,
        error: "카드 데이터가 없어 다시 뽑기를 시작할 수 없습니다.",
      });
      return;
    }

    set({
      mode,
      phase: "shuffling",
      deck,
      spreadCards: createSpreadCards(deck, mode),
      selectedCards: [],
      currentPickIndex: 0,
      isInteractionLocked: true,
      activePickInstanceId: null,
      error: null,
    });
  },

  resetAll: () => {
    const { soundEnabled } = get();
    set({ ...baseState, soundEnabled });
  },
}));
