import { NextResponse } from "next/server";

import { getFallbackQuestions } from "@/lib/fallback-questions";
import { generateGeminiText, parseJsonSafely } from "@/lib/gemini-server";

type SuggestQuestionPayload = {
  category?: string | null;
  mode?: "single" | "three";
};

type SuggestQuestionResponse = {
  questions: string[];
  source: "gemini" | "fallback";
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as SuggestQuestionPayload;
  const category = body.category ?? null;
  const mode = body.mode ?? "single";

  const fallback = getFallbackQuestions(category);

  const prompt = [
    "당신은 한국어 타로 서비스의 질문 큐레이터다.",
    `카테고리: ${category ?? "일반"}`,
    `리딩 모드: ${mode === "three" ? "3장(과거/현재/미래)" : "1장"}`,
    "사용자가 바로 클릭해 고를 수 있는 질문 5개를 만들어라.",
    "너무 추상적이지 않게, 20~40자 내외로 써라.",
    "반드시 JSON만 반환: {\"questions\":[\"...\",\"...\"]}",
  ].join("\n");

  const text = await generateGeminiText({
    prompt,
    responseMimeType: "application/json",
    temperature: 0.8,
    maxOutputTokens: 400,
  });

  if (!text) {
    return NextResponse.json<SuggestQuestionResponse>({ questions: fallback, source: "fallback" });
  }

  const parsed = parseJsonSafely<{ questions?: string[] }>(text);
  const questions = parsed?.questions?.filter((item): item is string => Boolean(item?.trim()));

  if (!questions || questions.length === 0) {
    return NextResponse.json<SuggestQuestionResponse>({ questions: fallback, source: "fallback" });
  }

  return NextResponse.json<SuggestQuestionResponse>({
    questions: questions.slice(0, 5),
    source: "gemini",
  });
}
