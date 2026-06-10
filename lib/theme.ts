// 포트폴리오 디자인 토큰 (파스텔 보라 톤)
import type React from "react";

export const c = {
  // 보라 계열
  purpleVivid: "#AD5AFF",
  purple: "#7C3AED",
  purpleDeep: "#5B2A9E",
  purpleInk: "#2E1065",
  purpleIcon: "#8B3DEE",
  // 텍스트
  ink: "#3D2E5C",
  body: "#4A3A66",
  bodyMuted: "#5B4B7A",
  hint: "#9180AC",
  // 핑크 포인트
  pinkChipBg: "#FBE3F1",
  pinkText: "#A8316F",
  pinkDeep: "#8E2A5C",
  // 면/보더
  paper: "#FFFFFF",
  surface: "#FBFAFE",
  border: "#ECE3FA",
  borderUI: "#E2DCEE",
  // 그라디언트
  gradHero: "linear-gradient(135deg, #F5EEFF 0%, #E7D6FB 55%, #D3B6F7 100%)",
  gradPurple: "linear-gradient(135deg, #AD5AFF, #7C3AED)",
  gradPurpleCard: "linear-gradient(135deg, #F4EDFE, #EADCFB)",
  gradPinkCard: "linear-gradient(135deg, #FBE9F2, #F6DCEC)",
};

export const base: React.CSSProperties = {
  fontFamily:
    "Pretendard, 'Apple SD Gothic Neo', 'Malgun Gothic', system-ui, sans-serif",
  letterSpacing: "-0.03em",
};
