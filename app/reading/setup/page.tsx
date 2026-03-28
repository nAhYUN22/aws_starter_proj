"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { PageTransition } from "@/components/layout/page-transition";
import { MysticButton } from "@/components/ui/mystic-button";
import { SoundToggle } from "@/components/ui/sound-toggle";
import { READING_CATEGORIES } from "@/data/tarot-cards";
import { cn } from "@/lib/cn";
import { getFallbackQuestions } from "@/lib/fallback-questions";
import { useTarotStore } from "@/stores/tarot-store";
import { ReadingMode } from "@/types/tarot";

const MODE_OPTIONS: Array<{ mode: ReadingMode; title: string; subtitle: string }> = [
  {
    mode: "single",
    title: "1장 뽑기",
    subtitle: "지금 가장 중요한 메시지 하나를 선명하게",
  },
  {
    mode: "three",
    title: "3장 뽑기",
    subtitle: "과거 · 현재 · 미래 흐름을 입체적으로 확인",
  },
];

type SuggestResponse = {
  questions?: string[];
  source?: "gemini" | "fallback";
};

export default function ReadingSetupPage() {
  const router = useRouter();

  const modeFromStore = useTarotStore((state) => state.mode);
  const questionFromStore = useTarotStore((state) => state.question);
  const categoryFromStore = useTarotStore((state) => state.category);
  const enterSetup = useTarotStore((state) => state.enterSetup);
  const configureReading = useTarotStore((state) => state.configureReading);

  const initialCategory = categoryFromStore ?? READING_CATEGORIES[0] ?? null;

  const [category, setCategory] = useState<string | null>(initialCategory);
  const [mode, setMode] = useState<ReadingMode>(modeFromStore);
  const [generatedQuestions, setGeneratedQuestions] = useState<string[]>(
    getFallbackQuestions(initialCategory),
  );
  const [selectedQuestion, setSelectedQuestion] = useState<string>(
    questionFromStore || getFallbackQuestions(initialCategory)[0] || "",
  );
  const [customQuestion, setCustomQuestion] = useState("");
  const [questionSource, setQuestionSource] = useState<"gemini" | "fallback">("fallback");
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    enterSetup();
  }, [enterSetup]);

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      setIsGenerating(true);

      try {
        const response = await fetch("/api/gemini/suggest-questions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ category, mode }),
        });

        const data = (await response.json().catch(() => ({}))) as SuggestResponse;
        const questions = (data.questions ?? []).filter((item) => item.trim().length > 0);

        if (cancelled) {
          return;
        }

        if (questions.length > 0) {
          setGeneratedQuestions(questions);
          setQuestionSource(data.source === "gemini" ? "gemini" : "fallback");
          setSelectedQuestion((prev) => (prev && questions.includes(prev) ? prev : questions[0] ?? ""));
        } else {
          const fallback = getFallbackQuestions(category);
          setGeneratedQuestions(fallback);
          setQuestionSource("fallback");
          setSelectedQuestion((prev) => (prev && fallback.includes(prev) ? prev : fallback[0] ?? ""));
        }
      } catch {
        if (cancelled) {
          return;
        }
        const fallback = getFallbackQuestions(category);
        setGeneratedQuestions(fallback);
        setQuestionSource("fallback");
        setSelectedQuestion((prev) => (prev && fallback.includes(prev) ? prev : fallback[0] ?? ""));
      } finally {
        if (!cancelled) {
          setIsGenerating(false);
        }
      }
    };

    run();

    return () => {
      cancelled = true;
    };
  }, [category, mode]);

  const finalQuestion = useMemo(
    () => customQuestion.trim() || selectedQuestion.trim() || "",
    [customQuestion, selectedQuestion],
  );

  const startReading = () => {
    const safeQuestion = finalQuestion || generatedQuestions[0] || "";

    configureReading({
      question: safeQuestion,
      category,
      mode,
    });
    router.push("/reading/play");
  };

  return (
    <PageTransition>
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs tracking-[0.2em] text-amber-100/70">READING SETUP</p>
          <h1 className="font-display mt-2 text-3xl text-amber-50 sm:text-4xl">질문 유형을 고르고 시작하세요</h1>
        </div>
        <SoundToggle />
      </header>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <article className="glass-panel rounded-3xl p-5 sm:p-7">
          <h2 className="font-display text-2xl text-amber-50">1. 유형 선택</h2>
          <p className="mt-2 text-indigo-100/75">유형을 고르면 AI가 질문 후보를 자동으로 추천합니다.</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {READING_CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setCategory(item);
                  setCustomQuestion("");
                }}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm transition",
                  category === item
                    ? "border-amber-200/55 bg-amber-100/15 text-amber-50"
                    : "border-indigo-100/20 bg-indigo-100/5 text-indigo-100/75 hover:border-indigo-100/40",
                )}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mt-8">
            <div className="flex items-center justify-between">
              <p className="text-xs tracking-[0.2em] text-indigo-100/70">2. 추천 질문</p>
              <span className="text-xs text-indigo-100/60">
                {isGenerating ? "질문 생성 중..." : questionSource === "gemini" ? "AI 추천" : "기본 추천"}
              </span>
            </div>

            <div className="mt-3 grid gap-2">
              {generatedQuestions.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setSelectedQuestion(item);
                    setCustomQuestion("");
                  }}
                  className={cn(
                    "rounded-2xl border px-4 py-3 text-left text-[15px] leading-snug transition",
                    customQuestion.trim().length === 0 && selectedQuestion === item
                      ? "border-amber-200/55 bg-amber-100/12 text-amber-50"
                      : "border-indigo-100/20 bg-indigo-100/5 text-indigo-100/85 hover:border-indigo-100/40",
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="text-xs tracking-[0.2em] text-indigo-100/70">3. 기타 질문 (선택)</p>
            <input
              value={customQuestion}
              onChange={(event) => setCustomQuestion(event.target.value)}
              placeholder="직접 쓰고 싶다면 여기에 짧게 입력"
              className="mt-2 h-11 w-full rounded-xl border border-indigo-100/20 bg-indigo-100/5 px-3 text-base text-indigo-50 outline-none transition placeholder:text-indigo-200/40 focus:border-amber-200/35"
            />
          </div>

          <div className="mt-5 rounded-2xl border border-indigo-100/15 bg-indigo-100/[0.04] px-4 py-3">
            <p className="text-xs tracking-[0.18em] text-indigo-100/60">선택된 질문</p>
            <p className="mt-1 text-indigo-100/88">{finalQuestion || "질문 없이 진행"}</p>
          </div>
        </article>

        <article className="glass-panel rounded-3xl p-5 sm:p-7">
          <h2 className="font-display text-2xl text-amber-50">리딩 모드</h2>

          <div className="mt-4 grid gap-3">
            {MODE_OPTIONS.map((item) => (
              <button
                key={item.mode}
                type="button"
                onClick={() => setMode(item.mode)}
                className={cn(
                  "rounded-2xl border px-4 py-4 text-left transition",
                  mode === item.mode
                    ? "border-amber-200/55 bg-amber-100/10 shadow-[0_0_30px_rgba(214,177,111,0.16)]"
                    : "border-indigo-100/20 bg-indigo-100/[0.04] hover:border-indigo-100/40",
                )}
              >
                <p className="font-display text-xl text-amber-50">{item.title}</p>
                <p className="mt-1 text-sm text-indigo-100/75">{item.subtitle}</p>
              </button>
            ))}
          </div>

          <div className="mt-8">
            <MysticButton full onClick={startReading}>
              카드 펼치기
            </MysticButton>
          </div>
        </article>
      </section>
    </PageTransition>
  );
}
