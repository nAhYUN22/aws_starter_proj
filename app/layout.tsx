import type { Metadata } from "next";
import { Gowun_Batang, Noto_Serif_KR } from "next/font/google";

import { MysticBackground } from "@/components/layout/mystic-background";

import "./globals.css";

const gowunBatang = Gowun_Batang({
  variable: "--font-gowun-batang",
  weight: ["400", "700"],
});

const notoSerifKr = Noto_Serif_KR({
  variable: "--font-noto-serif-kr",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Arcana Chamber",
  description: "몰입형 온라인 타로 리딩 경험",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${gowunBatang.variable} ${notoSerifKr.variable}`}>
      <body className="min-h-dvh bg-midnight text-indigo-50 antialiased">
        <MysticBackground />
        {children}
      </body>
    </html>
  );
}
