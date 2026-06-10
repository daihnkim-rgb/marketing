import type React from "react";
import { c } from "../lib/theme";

const sectionLabel: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 700,
  color: "#5B3A8A",
  marginBottom: 12,
};

const metaChip = (bg: string, color: string, weight: number): React.CSSProperties => ({
  fontSize: 12,
  padding: "5px 11px",
  borderRadius: 6,
  background: bg,
  color,
  fontWeight: weight,
});

const stage = (bg: string, color: string, label: string) => (
  <span
    style={{
      fontSize: 13,
      fontWeight: 700,
      padding: "8px 16px",
      borderRadius: 7,
      background: bg,
      color,
    }}
  >
    {label}
  </span>
);

const chevron = (
  <i className="ti ti-chevron-right" aria-hidden style={{ color: "#C9A8FF" }} />
);

const buildItem = (icon: string, label: string) => (
  <div
    style={{
      fontSize: 13,
      color: c.ink,
      fontWeight: 500,
      display: "flex",
      alignItems: "center",
      gap: 9,
    }}
  >
    <i
      className={`ti ti-${icon}`}
      aria-hidden
      style={{ fontSize: 16, color: c.purpleIcon, flexShrink: 0 }}
    />
    {label}
  </div>
);

function FlowStep({
  iconWrap,
  title,
  sub,
}: {
  iconWrap: React.ReactNode;
  title: React.ReactNode;
  sub?: string;
}) {
  return (
    <div style={{ flex: 1, textAlign: "center" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 48,
          color: c.purpleIcon,
        }}
      >
        {iconWrap}
      </div>
      <div style={{ fontSize: 11, fontWeight: 700, color: "#5B3A8A", marginTop: 12 }}>
        {title}
        {sub && (
          <>
            <br />
            <span style={{ fontWeight: 500, color: "#8A78A8" }}>{sub}</span>
          </>
        )}
      </div>
    </div>
  );
}

const flowArrow = (
  <div style={{ display: "flex", alignItems: "center", minHeight: 48, color: "#C9A8FF" }}>
    <i className="ti ti-chevron-right" aria-hidden style={{ fontSize: 18 }} />
  </div>
);

export default function CaseStudy() {
  return (
    <section style={{ borderRadius: 12, overflow: "hidden" }}>
      {/* 헤더 */}
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          padding: "2rem 2rem 1.6rem",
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
            marginBottom: 14,
          }}
        >
          <i className="ti ti-folder" aria-hidden style={{ fontSize: 14 }} /> CASE STUDY 01 ·
          마케팅 자동화
        </div>
        <h2
          style={{
            fontSize: 25,
            lineHeight: 1.3,
            fontWeight: 700,
            margin: "0 0 12px",
            color: c.purpleInk,
            letterSpacing: "-0.04em",
          }}
        >
          B2B 잠재고객 자동 수집 &amp; 영업관리 시스템 구축
        </h2>
        <p
          style={{
            fontSize: 15,
            lineHeight: 1.65,
            color: c.body,
            margin: "0 0 16px",
            maxWidth: 600,
          }}
        >
          흩어져 있던 B2B 리드 채널을 하나로 통합하고 n8n·AI로 자동화해, 리드 등록
          시간 <b style={{ color: c.purpleInk, fontWeight: 700 }}>10분→1분 미만</b>, 수작업{" "}
          <b style={{ color: c.purpleInk, fontWeight: 700 }}>80% 감소</b>를 달성했습니다.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
          <span style={metaChip("rgba(255,255,255,0.7)", "#5B3A8A", 500)}>
            <i className="ti ti-user" aria-hidden style={{ fontSize: 13, marginRight: 4 }} />
            1인 설계·구축
          </span>
          <span style={metaChip("rgba(255,255,255,0.7)", "#5B3A8A", 500)}>
            <i className="ti ti-clock" aria-hidden style={{ fontSize: 13, marginRight: 4 }} />약
            2주
          </span>
          {["n8n", "Supabase", "Gmail API", "OpenAI API"].map((t) => (
            <span key={t} style={metaChip("#fff", c.purple, 700)}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* 본문 */}
      <div
        style={{
          background: c.surface,
          border: `0.5px solid ${c.border}`,
          borderTop: "none",
          padding: "1.6rem 2rem 2rem",
        }}
      >
        {/* 문제 / 목표 */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 28,
            marginBottom: 44,
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                fontSize: 13,
                fontWeight: 700,
                color: c.pinkText,
                marginBottom: 10,
              }}
            >
              <i className="ti ti-alert-triangle" aria-hidden style={{ fontSize: 16 }} />
              문제
            </div>
            <ul style={{ margin: 0, paddingLeft: 16, fontSize: 13, lineHeight: 1.85, color: c.ink }}>
              <li>홈페이지·이메일·명함·SNS 문의가 따로 관리</li>
              <li>리드 정보를 수작업으로 수집·입력</li>
              <li>이력 추적 불가 → 중복 연락 발생</li>
              <li>후속 연락 누락으로 리드 손실</li>
            </ul>
          </div>
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                fontSize: 13,
                fontWeight: 700,
                color: c.purple,
                marginBottom: 10,
              }}
            >
              <i className="ti ti-target" aria-hidden style={{ fontSize: 16 }} />
              목표
            </div>
            <ul style={{ margin: 0, paddingLeft: 16, fontSize: 13, lineHeight: 1.85, color: c.ink }}>
              <li>흩어진 고객 데이터 단일 DB로 통합</li>
              <li>리드 수집·후속 관리 자동화</li>
              <li>영업 단계가 보이는 관리 체계 구축</li>
            </ul>
          </div>
        </div>

        {/* 솔루션 플로우 (박스 없이 텍스트형) */}
        <div style={{ marginBottom: 44 }}>
          <div style={sectionLabel}>
            <i className="ti ti-bolt" aria-hidden style={{ fontSize: 15, marginRight: 6 }} />
            솔루션 — 한 흐름으로 자동화
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 6 }}>
            <div style={{ flex: 1.3, textAlign: "center" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  minHeight: 48,
                  color: c.purpleIcon,
                }}
              >
                <i className="ti ti-world" aria-hidden style={{ fontSize: 26 }} />
                <i className="ti ti-mail" aria-hidden style={{ fontSize: 26 }} />
                <i className="ti ti-id" aria-hidden style={{ fontSize: 26 }} />
                <i className="ti ti-brand-instagram" aria-hidden style={{ fontSize: 26 }} />
              </div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#5B3A8A", marginTop: 12 }}>
                흩어진 채널
              </div>
            </div>
            {flowArrow}
            <FlowStep
              iconWrap={<i className="ti ti-database" aria-hidden style={{ fontSize: 30 }} />}
              title="통합 CRM DB"
              sub="취합·정규화"
            />
            {flowArrow}
            <FlowStep
              iconWrap={<i className="ti ti-filter-check" aria-hidden style={{ fontSize: 30 }} />}
              title="리드 자동 수집"
              sub="중복체크·AI요약"
            />
            {flowArrow}
            <FlowStep
              iconWrap={<i className="ti ti-bell-ringing" aria-hidden style={{ fontSize: 30 }} />}
              title="후속 관리 자동화"
              sub="알림·리마인드"
            />
          </div>
        </div>

        {/* 구축 내용 (텍스트형) */}
        <div style={sectionLabel}>
          <i className="ti ti-stack-2" aria-hidden style={{ fontSize: 15, marginRight: 6 }} />
          구축 내용
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "7px 28px",
            marginBottom: 44,
          }}
        >
          {buildItem("forms", "폼 제출 → CRM 자동 등록")}
          {buildItem("mail-opened", "이메일 문의 자동 파싱")}
          {buildItem("sparkles", "고객사·상담 AI 요약")}
          {buildItem("brand-slack", "담당자 Slack 알림")}
          {buildItem("clock-hour-7", "7일 미연락 자동 리마인드")}
          {buildItem("database", "단계별 상태 관리 + 현황판")}
        </div>

        {/* 파이프라인 */}
        <div style={sectionLabel}>
          <i className="ti ti-route" aria-hidden style={{ fontSize: 15, marginRight: 6 }} />
          영업 파이프라인
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            flexWrap: "wrap",
          }}
        >
          {stage("#F4EDFE", "#5B2A9E", "Lead")}
          {chevron}
          {stage("#EDE0FC", "#5B2A9E", "Contacted")}
          {chevron}
          {stage("#F6DCEC", c.pinkText, "Proposal")}
          {chevron}
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              padding: "8px 16px",
              borderRadius: 7,
              background: c.gradPurple,
              color: "#fff",
            }}
          >
            Won
          </span>
        </div>
      </div>
    </section>
  );
}
