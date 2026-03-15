import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "오래가게 - 세월이 증명한 맛집을 발견하세요",
  description:
    "내 주변의 오래된 맛집을 찾아보세요. 10년, 30년, 50년... 세월이 증명한 진짜 맛집을 발견하는 경험.",
  keywords: "맛집, 노포, 오래된 맛집, 전통 맛집, 숨은 맛집",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">{children}</body>
    </html>
  );
}
