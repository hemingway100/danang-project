import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "다낭 - Da Nang Trade & Community",
  description: "다낭 지역 중고거래 & 커뮤니티 플랫폼",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
