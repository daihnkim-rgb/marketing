import type React from "react";
import { c } from "../lib/theme";

function Step({
  icon,
  dotColor,
  title,
  tag,
  tagColor,
  titleColor,
  children,
  last,
}: {
  icon: string;
  dotColor: string;
  title: string;
  tag: string;
  tagColor: string;
  titleColor: string;
  children: React.ReactNode;
  last?: boolean;
}) {
  return (
    <div style={{ position: "relative", marginBottom: last ? 0 : 22 }}>
      <span
        style={{
          position: "absolute",
          left: -30,
          top: 1,
          width: 20,
          height: 20,
          borderRadius: "50%",
          background: dotColor,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
        }}
      >
        <i className={`ti ti-${icon}`} aria-hidden style={{ fontSize: 12 }} />
      </span>
      <div style={{ fontSize: 14, fontWeight: 700, color: titleColor }}>
        {title}{" "}
        <span style={{ fontSize: 11, fontWeight: 700, color: tagColor }}>{tag}</span>
      </div>
      <div style={{ fontSize: 12.5, color: c.bodyMuted, lineHeight: 1.6, marginTop: 2 }}>
        {children}
      </div>
    </div>
  );
}

export default function Workflow() {
  return (
    <section style={{ borderRadius: 12, overflow: "hidden" }}>
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          padding: "1.8rem 2rem 1.5rem",
          background: c.gradHero,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            fontSize: 12,
            padding: "6px 12px",
            borderRadius: 6,
            background: c.pinkChipBg,
            color: c.pinkText,
            fontWeight: 700,
            marginBottom: 12,
          }}
        >
          <i className="ti ti-route-2" aria-hidden style={{ fontSize: 14 }} /> WORKFLOW ·
          자동화 흐름
        </div>
        <h2
          style={{
            fontSize: 23,
            lineHeight: 1.3,
            fontWeight: 700,
            margin: "0 0 8px",
            color: c.purpleInk,
            letterSpacing: "-0.04em",
          }}
        >
          리드 유입부터 후속 관리까지, 어디가 자동화되는가
        </h2>
        <p style={{ fontSize: 14, lineHeight: 1.6, color: c.body, margin: 0 }}>
          사람은 <b style={{ color: c.purpleInk }}>상담·제안</b>에만 집중하고, 나머지
          단계는 n8n이 자동으로 처리합니다.
        </p>
        <div style={{ display: "flex", gap: 14, marginTop: 14 }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 12,
              fontWeight: 700,
              color: c.purple,
            }}
          >
            <i className="ti ti-bolt" aria-hidden style={{ fontSize: 15 }} />
            자동 단계
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 12,
              fontWeight: 700,
              color: c.pinkText,
            }}
          >
            <i className="ti ti-user" aria-hidden style={{ fontSize: 15 }} />
            사람이 하는 단계
          </span>
        </div>
      </div>

      <div
        style={{
          background: c.surface,
          border: `0.5px solid ${c.border}`,
          borderTop: "none",
          padding: "1.8rem 2rem 2rem",
        }}
      >
        <div style={{ position: "relative", paddingLeft: 30 }}>
          <div
            style={{
              position: "absolute",
              left: 9,
              top: 6,
              bottom: 6,
              width: 2,
              background: "linear-gradient(#AD5AFF,#D6589A)",
            }}
          />

          <Step icon="bolt" dotColor={c.purple} title="1 · 리드 유입 감지" tag="자동" tagColor={c.purple} titleColor={c.purpleInk}>
            홈페이지 폼·이메일·SNS·명함 문의를{" "}
            <b style={{ color: c.ink }}>Webhook / Gmail API</b>로 실시간 수신
          </Step>
          <Step icon="bolt" dotColor={c.purple} title="2 · 정제 & AI 요약" tag="자동" tagColor={c.purple} titleColor={c.purpleInk}>
            이메일 본문 파싱 → 중복 체크·필드 매핑 →{" "}
            <b style={{ color: c.ink }}>OpenAI</b>로 고객사·상담 내용 자동 요약
          </Step>
          <Step icon="bolt" dotColor={c.purple} title="3 · 통합 저장" tag="자동" tagColor={c.purple} titleColor={c.purpleInk}>
            <b style={{ color: c.ink }}>Supabase CRM DB</b>에 단일 적재, Google Sheets
            현황판에 실시간 동기화
          </Step>
          <Step icon="bolt" dotColor={c.purple} title="4 · 담당자 알림" tag="자동" tagColor={c.purple} titleColor={c.purpleInk}>
            신규 리드 발생 즉시 <b style={{ color: c.ink }}>Slack</b>으로 담당자에게
            요약과 함께 전달
          </Step>
          <Step icon="user" dotColor="#D6589A" title="5 · 상담 & 제안" tag="사람" tagColor={c.pinkText} titleColor={c.pinkDeep}>
            영업 담당자가 요약된 정보를 보고 상담·제안에 집중{" "}
            <span style={{ color: c.pinkText }}>(Lead → Contacted → Proposal → Won)</span>
          </Step>
          <Step icon="refresh" dotColor={c.purple} title="6 · 미연락 리마인드" tag="자동" tagColor={c.purple} titleColor={c.purpleInk} last>
            7일 이상 미연락 리드를 스케줄러가 자동 탐지해 담당자에게 다시 알림 →{" "}
            <b style={{ color: c.ink }}>누락 방지</b>
          </Step>
        </div>
      </div>
    </section>
  );
}
