"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { PageTransition } from "@/components/layout/page-transition";
import { MysticButton } from "@/components/ui/mystic-button";
import { useTarotStore } from "@/stores/tarot-store";

export default function LandingPage() {
  const router = useRouter();
  const enterLanding = useTarotStore((state) => state.enterLanding);

  useEffect(() => {
    enterLanding();
  }, [enterLanding]);

  return (
    <PageTransition>
      <div className="mx-auto flex max-w-4xl flex-1 flex-col items-center justify-center text-center">
        <div className="glass-panel w-full rounded-3xl px-6 py-12 sm:px-12 sm:py-16">
          <p className="text-xs tracking-[0.22em] text-amber-100/70">ARCANA CHAMBER</p>
          <h1 className="font-display mt-4 text-4xl leading-tight text-amber-50 sm:text-6xl">
            손끝으로 뽑는
            <br />
            진짜 타로 리딩
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-indigo-100/82">
            결과를 읽는 서비스가 아니라 카드를 직접 선택하고 뒤집는 순간의 몰입을 설계했습니다.
            셔플부터 리빌까지, 리듬감 있는 한 장면으로 이어집니다.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <MysticButton className="min-w-[220px]" onClick={() => router.push("/reading/setup")}>
              리딩 시작하기
            </MysticButton>
            <span className="rounded-full border border-indigo-100/15 bg-indigo-100/5 px-4 py-2 text-xs tracking-[0.14em] text-indigo-100/70">
              SINGLE / THREE CARD
            </span>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
