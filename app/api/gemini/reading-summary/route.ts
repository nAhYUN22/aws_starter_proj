import { NextResponse } from "next/server";
import { generateGeminiText, parseJsonSafely } from "@/lib/gemini-server";

type SummaryCard = {
  slot: "single" | "past" | "present" | "future";
  name: string;
  orientation: "upright" | "reversed";
  keywords: string[];
  interpretation: string;
};

type ReadingSummaryPayload = {
  mode?: "single" | "three";
  question?: string;
  category?: string | null;
  cards?: SummaryCard[];
};

type SummaryJsonShape = {
  directAnswer?: string;
  flow?: string;
  advice?: string;
  action?: string;
  summary?: string;
};

function fallbackSummary(mode: "single" | "three", cards: SummaryCard[], question: string) {
  if (cards.length === 0) {
    return "카드가 준비되면 종합 해석이 나타납니다.";
  }

  if (mode === "single") {
    const card = cards[0];
    return `${question ? `질문에 대한 답은, ` : ""}${card.name} 카드는 지금 당신에게 ${card.orientation === "upright" ? "흐름을 밀어붙일 기회" : "속도를 조절하며 재정비할 필요"}를 말합니다. ${card.interpretation}`;
  }

  const timeline = cards
    .map((card) => `${card.slot}: ${card.name}(${card.orientation === "upright" ? "정" : "역"})`)
    .join(" → ");

  return `${question ? `질문에 대한 핵심 답은, ` : ""}이번 리딩은 ${timeline}의 흐름입니다. 각 단계에서 감정 반응보다 우선순위를 명확히 정리하면 전체 방향성이 안정적으로 이어집니다.`;
}

function cleanSummaryText(text: string) {
  return text
    .replace(/^```[\s\S]*?\n/, "")
    .replace(/```$/, "")
    .replace(/^["']|["']$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function extractQuestionTerms(question: string) {
  return question
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .map((token) => token.trim())
    .filter((token) => token.length >= 2)
    .slice(0, 6);
}

function isQuestionAware(summary: string, question: string) {
  if (!question) {
    return true;
  }

  const terms = extractQuestionTerms(question);
  if (terms.length === 0) {
    return true;
  }

  return terms.some((term) => summary.includes(term));
}

function composeSummaryFromJson(parts: SummaryJsonShape) {
  const rows = [parts.directAnswer, parts.flow, parts.advice, parts.action]
    .map((item) => cleanSummaryText(item ?? ""))
    .filter(Boolean);

  if (rows.length > 0) {
    return rows.join(" ");
  }

  return cleanSummaryText(parts.summary ?? "");
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as ReadingSummaryPayload;

  const mode = body.mode ?? "single";
  const cards = body.cards ?? [];
  const question = body.question?.trim() ?? "";
  const category = body.category ?? "";
  const questionForPrompt =
    question || (category ? `${category}와 관련해 지금 내가 취해야 할 가장 좋은 선택은?` : "지금 가장 우선해야 할 선택은?");
  const questionTerms = extractQuestionTerms(questionForPrompt);

  const fallback = fallbackSummary(mode, cards, questionForPrompt);

  const cardsText = cards
    .map(
      (card) =>
        `- ${card.slot} | ${card.name} | ${card.orientation} | keywords: ${card.keywords.join(", ")} | interpretation: ${card.interpretation}`,
    )
    .join("\n");

  const strictJsonPrompt = [
    "당신은 질문 해결 중심의 한국어 타로 리더다.",
    "절대 규칙:",
    `1) directAnswer 첫 문장에서 질문 핵심어(${questionTerms.join(", ") || "핵심어 없음"}) 중 최소 1개를 그대로 사용한다.`,
    "2) 카드 나열 금지. 질문의 의사결정에 바로 도움되는 결론을 먼저 제시한다.",
    "3) action은 지금 당장 할 수 있는 단일 행동을 구체적으로 제시한다.",
    "4) 모호한 위로 문장 금지.",
    "반드시 JSON만 출력:",
    `{"directAnswer":"...","flow":"...","advice":"...","action":"..."}`,
    "각 필드는 한국어 한 문장으로 작성.",
    `질문: ${questionForPrompt}`,
    `카테고리: ${category || "(카테고리 없음)"}`,
    `모드: ${mode}`,
    "카드 정보:",
    cardsText,
  ].join("\n");

  const firstTry = await generateGeminiText({
    prompt: strictJsonPrompt,
    responseMimeType: "application/json",
    temperature: 0.35,
    maxOutputTokens: 700,
  });

  let summary = "";
  if (firstTry) {
    const parsed = parseJsonSafely<SummaryJsonShape>(firstTry);
    summary = parsed ? composeSummaryFromJson(parsed) : "";
  }

  if (summary.length < 60 || !isQuestionAware(summary, questionForPrompt)) {
    const rewritePrompt = [
      "아래 초안을 질문 맞춤 해석으로 다시 작성하라.",
      "중요: 첫 문장은 질문에 대한 결론을 직접 말하고, 질문 단어를 그대로 1개 이상 포함.",
      "형식: 한국어 4~6문장, 마지막 문장은 지금 할 행동 1개.",
      "JSON 금지, 마크다운 금지, 순수 텍스트.",
      `질문: ${questionForPrompt}`,
      `카테고리: ${category || "(카테고리 없음)"}`,
      `모드: ${mode}`,
      "카드 정보:",
      cardsText,
      `초안: ${summary || "(없음)"}`,
    ].join("\n");

    const secondTry = await generateGeminiText({
      prompt: rewritePrompt,
      responseMimeType: "text/plain",
      temperature: 0.4,
      maxOutputTokens: 700,
    });

    const rewritten = secondTry ? cleanSummaryText(secondTry) : "";
    if (rewritten.length > summary.length) {
      summary = rewritten;
    }
  }

  if (summary.length < 60 || !isQuestionAware(summary, questionForPrompt)) {
    return NextResponse.json({ summary: fallback, source: "fallback", reason: "low_quality_or_api_error" });
  }

  return NextResponse.json({ summary, source: "gemini" });
}
