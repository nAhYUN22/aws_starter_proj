"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { PageTransition } from "@/components/layout/page-transition";
import { MysticButton } from "@/components/ui/mystic-button";
import { SoundToggle } from "@/components/ui/sound-toggle";
import { summarizeThreeCardFlow } from "@/lib/tarot-utils";
import { useTarotStore } from "@/stores/tarot-store";
import { SLOT_LABEL } from "@/types/tarot";

import { ResultCardPanel } from "@/features/tarot/components/result-card-panel";
import { TarotCard } from "@/features/tarot/components/tarot-card";

type SummaryApiResponse = {
  summary?: string;
  source?: "gemini" | "fallback";
  reason?: string;
};

export default function ReadingResultPage() {
  const router = useRouter();

  const isConfigured = useTarotStore((state) => state.isConfigured);
  const mode = useTarotStore((state) => state.mode);
  const question = useTarotStore((state) => state.question);
  const category = useTarotStore((state) => state.category);
  const selectedCards = useTarotStore((state) => state.selectedCards);
  const replayReading = useTarotStore((state) => state.replayReading);
  const resetAll = useTarotStore((state) => state.resetAll);

  const [aiSummary, setAiSummary] = useState<string>("");
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);
  const [summarySource, setSummarySource] = useState<"gemini" | "fallback" | "">("");
  const [summaryRefreshTick, setSummaryRefreshTick] = useState(0);

  useEffect(() => {
    if (!isConfigured) {
      router.replace("/reading/setup");
      return;
    }

    if (mode === "single" && selectedCards.length < 1) {
      router.replace("/reading/play");
      return;
    }

    if (mode === "three" && selectedCards.length < 3) {
      router.replace("/reading/play");
    }
  }, [isConfigured, mode, router, selectedCards.length]);

  const orderedThreeCards = useMemo(() => {
    const order = ["past", "present", "future"];
    return [...selectedCards].sort((a, b) => order.indexOf(a.slot) - order.indexOf(b.slot));
  }, [selectedCards]);

  const localFlowSummary = useMemo(() => summarizeThreeCardFlow(orderedThreeCards), [orderedThreeCards]);

  const localSingleSummary = useMemo(() => {
    const card = selectedCards[0];
    if (!card) {
      return "카드를 뽑으면 맞춤 해석이 나타납니다.";
    }

    return card.orientation === "upright"
      ? card.card.uprightMeaning.interpretation
      : card.card.reversedMeaning.interpretation;
  }, [selectedCards]);

  useEffect(() => {
    if (!isConfigured || selectedCards.length === 0) {
      return;
    }

    let cancelled = false;

    const run = async () => {
      setIsSummaryLoading(true);

      try {
        const response = await fetch("/api/gemini/reading-summary", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            mode,
            question,
            category,
            cards: selectedCards.map((item) => ({
              slot: item.slot,
              name: item.card.name,
              orientation: item.orientation,
              keywords:
                item.orientation === "upright"
                  ? item.card.uprightMeaning.keywords
                  : item.card.reversedMeaning.keywords,
              interpretation:
                item.orientation === "upright"
                  ? item.card.uprightMeaning.interpretation
                  : item.card.reversedMeaning.interpretation,
            })),
          }),
        });

        const data = (await response.json().catch(() => ({}))) as SummaryApiResponse;

        if (cancelled) {
          return;
        }

        setSummarySource(data.source === "gemini" ? "gemini" : "fallback");
        setAiSummary(data.summary?.trim() ?? "");
      } catch {
        if (!cancelled) {
          setAiSummary("");
          setSummarySource("fallback");
        }
      } finally {
        if (!cancelled) {
          setIsSummaryLoading(false);
        }
      }
    };

    run();

    return () => {
      cancelled = true;
    };
  }, [category, isConfigured, mode, question, selectedCards, summaryRefreshTick]);

  if (!isConfigured) {
    return null;
  }

  const singleCard = selectedCards[0];
  const summaryText = aiSummary || (mode === "three" ? localFlowSummary : localSingleSummary);

  return (
    <PageTransition>
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs tracking-[0.2em] text-amber-100/70">READING RESULT</p>
          <h1 className="font-display mt-1 text-3xl text-amber-50 sm:text-4xl">카드가 전한 메시지</h1>
          {question && <p className="mt-2 text-indigo-100/82">질문: {question}</p>}
          {category && <p className="text-sm text-indigo-100/65">카테고리: {category}</p>}
        </div>
        <SoundToggle />
      </header>

      <section className="mt-8 grid gap-5">
        <article className="rounded-3xl border border-amber-200/25 bg-amber-100/8 p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <p className="text-xs tracking-[0.2em] text-amber-100/75">종합 해석</p>
            <div className="flex items-center gap-2">
              <span className="text-xs text-indigo-100/60">
                {isSummaryLoading
                  ? "해석 생성 중..."
                  : summarySource === "gemini"
                    ? "AI 적용됨"
                    : "기본 해석"}
              </span>
              {!isSummaryLoading && summarySource !== "gemini" && (
                <button
                  type="button"
                  onClick={() => setSummaryRefreshTick((prev) => prev + 1)}
                  className="rounded-full border border-amber-200/40 px-3 py-1 text-[11px] text-amber-50/90 transition hover:bg-amber-100/10"
                >
                  AI로 다시 생성
                </button>
              )}
            </div>
          </div>
          <p className="mt-3 leading-relaxed text-indigo-100/88">{summaryText}</p>
        </article>

        {mode === "single" && singleCard && <ResultCardPanel item={singleCard} emphasize />}

        {mode === "three" && (
          <div className="grid gap-4 md:grid-cols-3">
            {orderedThreeCards.map((item) => {
              const meaning =
                item.orientation === "upright" ? item.card.uprightMeaning : item.card.reversedMeaning;

              return (
                <article
                  key={item.instanceId}
                  className="rounded-3xl border border-indigo-100/15 bg-indigo-100/[0.05] p-4"
                >
                  <p className="text-[11px] tracking-[0.18em] text-amber-100/70">{SLOT_LABEL[item.slot]}</p>

                  <div className="mt-3 grid justify-items-center">
                    <TarotCard
                      card={item.card}
                      revealed
                      orientation={item.orientation}
                      size="slot"
                      highlighted
                    />
                  </div>

                  <h3 className="font-display mt-3 text-2xl text-amber-50">{item.card.name}</h3>
                  <p
                    className={
                      item.orientation === "upright"
                        ? "text-xs tracking-[0.16em] text-emerald-200/85"
                        : "text-xs tracking-[0.16em] text-rose-200/85"
                    }
                  >
                    {item.orientation === "upright" ? "정방향" : "역방향"}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {meaning.keywords.map((keyword) => (
                      <span
                        key={keyword}
                        className="rounded-full border border-amber-200/30 bg-amber-100/10 px-3 py-1 text-xs text-amber-50"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-indigo-100/85">{meaning.interpretation}</p>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <footer className="mt-8 flex flex-wrap gap-3">
        <MysticButton
          onClick={() => {
            replayReading();
            router.push("/reading/play");
          }}
        >
          다시 뽑기
        </MysticButton>

        <MysticButton
          variant="ghost"
          onClick={() => {
            resetAll();
            router.push("/");
          }}
        >
          처음으로
        </MysticButton>
      </footer>

      <p className="mt-5 text-xs text-indigo-100/55">
        카드 이미지는 Rider-Waite-Smith 덱(퍼블릭 도메인), Wikimedia Commons 리소스를 사용합니다.
      </p>
    </PageTransition>
  );
}
