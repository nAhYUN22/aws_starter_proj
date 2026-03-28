"use client";

import { LayoutGroup, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

import { PageTransition } from "@/components/layout/page-transition";
import { MysticButton } from "@/components/ui/mystic-button";
import { SoundToggle } from "@/components/ui/sound-toggle";
import { findCardById, getSpreadTransforms } from "@/lib/tarot-utils";
import { playTarotSound } from "@/lib/sound";
import { useTarotStore } from "@/stores/tarot-store";
import { SLOT_LABEL, THREE_CARD_SLOTS } from "@/types/tarot";

import { PickSlots } from "@/features/tarot/components/pick-slots";
import { TarotCard } from "@/features/tarot/components/tarot-card";

const PHASE_COPY = {
  shuffling: "카드를 섞는 중...",
  spreading: "카드를 펼치는 중...",
  picking: "원하는 카드를 직접 선택하세요",
  revealing: "카드의 메시지를 열어보는 중...",
};

export default function ReadingPlayPage() {
  const router = useRouter();
  const didInit = useRef(false);

  const isConfigured = useTarotStore((state) => state.isConfigured);
  const mode = useTarotStore((state) => state.mode);
  const phase = useTarotStore((state) => state.phase);
  const question = useTarotStore((state) => state.question);
  const category = useTarotStore((state) => state.category);
  const spreadCards = useTarotStore((state) => state.spreadCards);
  const selectedCards = useTarotStore((state) => state.selectedCards);
  const currentPickIndex = useTarotStore((state) => state.currentPickIndex);
  const isInteractionLocked = useTarotStore((state) => state.isInteractionLocked);
  const soundEnabled = useTarotStore((state) => state.soundEnabled);
  const error = useTarotStore((state) => state.error);
  const initializePlay = useTarotStore((state) => state.initializePlay);
  const setPhase = useTarotStore((state) => state.setPhase);
  const unlockInteraction = useTarotStore((state) => state.unlockInteraction);
  const pickCard = useTarotStore((state) => state.pickCard);
  const completeRevealStep = useTarotStore((state) => state.completeRevealStep);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px)");
    const handleChange = () => setIsMobile(media.matches);
    handleChange();
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (!isConfigured) {
      router.replace("/reading/setup");
      return;
    }

    if (!didInit.current && spreadCards.length === 0 && selectedCards.length === 0) {
      initializePlay();
      didInit.current = true;
    }
  }, [initializePlay, isConfigured, router, selectedCards.length, spreadCards.length]);

  useEffect(() => {
    if (phase !== "shuffling") {
      return;
    }

    playTarotSound("shuffle", soundEnabled);

    const timer = window.setTimeout(() => {
      setPhase("spreading");
    }, 1450);

    return () => window.clearTimeout(timer);
  }, [phase, setPhase, soundEnabled]);

  useEffect(() => {
    if (phase !== "spreading") {
      return;
    }

    const timer = window.setTimeout(() => {
      setPhase("picking");
      unlockInteraction();
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [phase, setPhase, unlockInteraction]);

  useEffect(() => {
    if (phase !== "revealing") {
      return;
    }

    playTarotSound("reveal", soundEnabled);

    const timer = window.setTimeout(() => {
      const done = completeRevealStep();
      if (done) {
        router.push("/reading/result");
      }
    }, 1100);

    return () => window.clearTimeout(timer);
  }, [completeRevealStep, phase, router, soundEnabled]);

  const spreadTransforms = useMemo(
    () => getSpreadTransforms(spreadCards.length, isMobile),
    [isMobile, spreadCards.length],
  );

  const pickGuide =
    mode === "single"
      ? "카드 1장을 선택해 주세요"
      : `${SLOT_LABEL[THREE_CARD_SLOTS[Math.min(currentPickIndex, 2)]]} 슬롯에 들어갈 카드를 선택하세요`;

  const handlePick = (instanceId: string) => {
    const ok = pickCard(instanceId);
    if (ok) {
      playTarotSound("select", soundEnabled);
    }
  };

  if (!isConfigured) {
    return null;
  }

  if (error) {
    return (
      <PageTransition>
        <div className="mx-auto mt-14 w-full max-w-2xl rounded-3xl border border-rose-200/30 bg-rose-200/10 p-8 text-center">
          <p className="text-rose-100">{error}</p>
          <div className="mt-6 flex justify-center gap-3">
            <MysticButton variant="ghost" onClick={() => router.push("/reading/setup")}>
              설정으로
            </MysticButton>
            <MysticButton onClick={() => router.push("/")}>처음으로</MysticButton>
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs tracking-[0.2em] text-amber-100/70">READING PLAY</p>
          <h1 className="font-display mt-1 text-3xl text-amber-50 sm:text-4xl">카드를 직접 선택하세요</h1>
          {question && <p className="mt-2 text-indigo-100/80">질문: {question}</p>}
          {category && <p className="text-sm text-indigo-100/65">카테고리: {category}</p>}
        </div>

        <div className="flex items-center gap-2">
          <SoundToggle />
          <MysticButton variant="ghost" onClick={() => router.push("/reading/setup")}>설정</MysticButton>
        </div>
      </header>

      <LayoutGroup>
        <section className="mt-8">
          <PickSlots mode={mode} selectedCards={selectedCards} revealing={phase === "revealing"} />
        </section>

        <section className="mt-6 grid justify-items-center gap-3 text-center">
          <motion.p
            key={phase}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-sm tracking-[0.12em] text-indigo-100/82"
          >
            {phase === "picking"
              ? pickGuide
              : PHASE_COPY[phase as keyof typeof PHASE_COPY] ?? "카드를 준비하는 중..."}
          </motion.p>

          <div className="relative h-[300px] w-full max-w-[1020px] overflow-visible sm:h-[360px]">
            {spreadCards.map((item, index) => {
              const card = findCardById(item.cardId);
              const transform = spreadTransforms[index] ?? { x: 0, y: 0, rotate: 0 };
              const interactive = phase === "picking" && !isInteractionLocked;

              return (
                <motion.div
                  key={item.instanceId}
                  className="absolute left-1/2 top-1/2"
                  initial={{ x: 0, y: 0, rotate: 0, opacity: 0 }}
                  animate={
                    phase === "shuffling"
                      ? {
                          x: [0, (index % 2 === 0 ? 1 : -1) * (14 + (index % 5) * 3), 0],
                          y: [0, -5 - (index % 4), 0],
                          rotate: [0, (index % 2 === 0 ? 1 : -1) * (4 + (index % 3) * 1.3), 0],
                          opacity: 1,
                        }
                      : {
                          x: transform.x,
                          y: transform.y,
                          rotate: transform.rotate,
                          opacity: 1,
                        }
                  }
                  transition={
                    phase === "shuffling"
                      ? {
                          duration: 1.2,
                          delay: index * 0.03,
                          ease: [0.34, 1.56, 0.64, 1],
                        }
                      : {
                          type: "spring",
                          stiffness: 130,
                          damping: 18,
                          delay: index * 0.035,
                        }
                  }
                  style={{ transform: "translate(-50%, -50%)" }}
                >
                  <TarotCard
                    card={card}
                    layoutId={`card-${item.instanceId}`}
                    revealed={false}
                    interactive={interactive}
                    disabled={!interactive}
                    dimmed={phase === "revealing"}
                    onClick={() => handlePick(item.instanceId)}
                  />
                </motion.div>
              );
            })}

            {phase === "picking" && spreadCards.length === 0 && (
              <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-100/60">
                뽑을 카드가 없습니다. 다시 시도해 주세요.
              </p>
            )}
          </div>
        </section>
      </LayoutGroup>
    </PageTransition>
  );
}
