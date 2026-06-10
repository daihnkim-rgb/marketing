import type React from "react";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "daihn.kim · CRM·퍼포먼스 마케팅 자동화 엔지니어",
  description:
    "노코드부터 API·AI 연동까지, 마케팅 운영과 리드 관리를 자동화로 바꾸는 엔지니어 포트폴리오.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
