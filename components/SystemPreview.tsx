import type React from "react";
import { c } from "../lib/theme";

const label: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 700,
  color: "#5B3A8A",
  marginBottom: 10,
};

function Node({
  icon,
  title,
  sub,
}: {
  icon: string;
  title: string;
  sub: string;
}) {
  return (
    <div
      style={{
        background: "#fff",
        border: `0.5px solid ${c.borderUI}`,
        borderLeft: `3px solid ${c.purpleVivid}`,
        borderRadius: 8,
        padding: "9px 11px",
        display: "flex",
        alignItems: "center",
        gap: 8,
        minWidth: 96,
      }}
    >
      <i className={`ti ti-${icon}`} aria-hidden style={{ fontSize: 17, color: c.purpleIcon }} />
      <span style={{ fontSize: 11, fontWeight: 700, color: c.ink }}>
        {title}
        <br />
        <span style={{ fontWeight: 500, color: "#9180AC" }}>{sub}</span>
      </span>
    </div>
  );
}

const connector = (
  <div style={{ flex: 1, height: 2, background: "#C9A8FF", minWidth: 18 }} />
);

const td: React.CSSProperties = { padding: "9px 14px" };
const sheetCell: React.CSSProperties = {
  padding: "6px 10px",
  border: "0.5px solid #ECE6F4",
};

export default function SystemPreview() {
  return (
    <section style={{ display: "flex", flexDirection: "column" }}>
      {/* 헤더 */}
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          borderRadius: 10,
          padding: "1.8rem 2rem 1.6rem",
          background: c.gradHero,
          marginBottom: 18,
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
          <i className="ti ti-device-desktop" aria-hidden style={{ fontSize: 14 }} /> UI
          미리보기 · 실제 동작 화면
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
          데이터가 어떻게 저장되고 정리되는가
        </h2>
        <p style={{ fontSize: 14, lineHeight: 1.6, color: c.body, margin: 0 }}>
          n8n이 리드를 받아 CRM DB에 적재하고, 구글 시트 현황판까지 실시간으로
          동기화됩니다.
        </p>
      </div>

      {/* ① n8n 캔버스 */}
      <div style={label}>
        <i className="ti ti-share" aria-hidden style={{ fontSize: 15, marginRight: 6 }} />①
        n8n 자동화 워크플로우
      </div>
      <div
        style={{
          background: "#F3F1F7",
          border: `0.5px solid ${c.borderUI}`,
          borderRadius: 10,
          padding: "18px 16px",
          marginBottom: 24,
          overflowX: "auto",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", minWidth: 560 }}>
          <Node icon="webhook" title="문의 수신" sub="Webhook" />
          {connector}
          <Node icon="mail-opened" title="파싱·중복체크" sub="Function" />
          {connector}
          <Node icon="sparkles" title="AI 요약" sub="OpenAI" />
          {connector}
          <Node icon="database" title="DB 저장" sub="Supabase" />
          {connector}
          <Node icon="table" title="시트 동기화" sub="Sheets" />
        </div>
      </div>

      {/* ② CRM DB */}
      <div style={label}>
        <i className="ti ti-database" aria-hidden style={{ fontSize: 15, marginRight: 6 }} />②
        통합 CRM DB — 리드 자동 적재
      </div>
      <div
        style={{
          background: "#fff",
          border: `0.5px solid ${c.borderUI}`,
          borderRadius: 10,
          overflow: "hidden",
          marginBottom: 24,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            padding: "10px 14px",
            borderBottom: `0.5px solid ${c.border}`,
            background: c.surface,
          }}
        >
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#F58FC2" }} />
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#D4A8FF" }} />
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#AD5AFF" }} />
          <span style={{ fontSize: 11, color: "#9180AC", marginLeft: 4 }}>leads · Supabase</span>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
          <thead>
            <tr style={{ background: "#F7F4FC", color: "#7A5BA8", textAlign: "left" }}>
              <th style={{ padding: "8px 14px", fontWeight: 700 }}>회사명</th>
              <th style={{ padding: "8px 14px", fontWeight: 700 }}>채널</th>
              <th style={{ padding: "8px 14px", fontWeight: 700 }}>등록</th>
            </tr>
          </thead>
          <tbody style={{ color: c.ink }}>
            {[
              ["㈜한빛소재", "홈페이지", "#7C3AED"],
              ["대성테크", "이메일", "#9B5DE0"],
              ["미래모빌리티", "전시회", "#C0568F"],
              ["코어솔루션", "SNS", "#5B2A9E"],
            ].map(([co, ch, color], i) => (
              <tr key={i} style={{ borderTop: "0.5px solid #F0EAF8" }}>
                <td style={{ ...td, fontWeight: 500 }}>{co}</td>
                <td style={{ ...td, fontWeight: 700, color }}>{ch}</td>
                <td style={{ ...td, color: "#9180AC" }}>자동 &lt;1분</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ③ Google Sheets */}
      <div style={label}>
        <i className="ti ti-table" aria-hidden style={{ fontSize: 15, marginRight: 6 }} />③
        Google Sheets 현황판 — 실시간 동기화
      </div>
      <div
        style={{
          background: "#fff",
          border: `0.5px solid ${c.borderUI}`,
          borderRadius: 10,
          overflow: "hidden",
          marginBottom: 24,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "9px 14px",
            background: "linear-gradient(135deg,#7C3AED,#5B2A9E)",
          }}
        >
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              fontSize: 12,
              fontWeight: 700,
              color: "#fff",
            }}
          >
            <i className="ti ti-table" aria-hidden style={{ fontSize: 15 }} />
            리드 현황판.xlsx
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              fontSize: 11,
              fontWeight: 700,
              color: "#fff",
              background: "rgba(255,255,255,0.22)",
              padding: "3px 9px",
              borderRadius: 6,
            }}
          >
            <i className="ti ti-refresh" aria-hidden style={{ fontSize: 12 }} />
            동기화됨
          </span>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
          <thead>
            <tr style={{ background: "#F4F1F9", color: "#7A6E8C" }}>
              <th style={{ ...sheetCell, width: 28, fontWeight: 500 }} />
              <th style={{ ...sheetCell, fontWeight: 500, textAlign: "left" }}>A · 회사</th>
              <th style={{ ...sheetCell, fontWeight: 500, textAlign: "left" }}>B · 단계</th>
              <th style={{ ...sheetCell, fontWeight: 500, textAlign: "left" }}>C · 담당</th>
              <th style={{ ...sheetCell, fontWeight: 500, textAlign: "left" }}>D · 갱신</th>
            </tr>
          </thead>
          <tbody style={{ color: "#3C3243" }}>
            {[
              ["1", "㈜한빛소재", "Lead", "김영업", "방금", true],
              ["2", "대성테크", "Contacted", "박세일즈", "방금", true],
              ["3", "미래모빌리티", "Proposal", "김영업", "2분 전", false],
            ].map((r, i) => (
              <tr key={i}>
                <td style={{ ...sheetCell, color: "#B0A6BE", textAlign: "center" }}>{r[0]}</td>
                <td style={sheetCell}>{r[1]}</td>
                <td style={sheetCell}>{r[2]}</td>
                <td style={sheetCell}>{r[3]}</td>
                <td
                  style={{
                    ...sheetCell,
                    color: r[5] ? c.purple : "#9180AC",
                    fontWeight: r[5] ? 700 : 400,
                  }}
                >
                  {r[4]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ④ Slack */}
      <div style={label}>
        <i className="ti ti-brand-slack" aria-hidden style={{ fontSize: 15, marginRight: 6 }} />④
        Slack 자동 알림
      </div>
      <div
        style={{
          background: "#fff",
          border: `0.5px solid ${c.borderUI}`,
          borderRadius: 10,
          padding: "14px 16px",
          display: "flex",
          gap: 11,
        }}
      >
        <span
          style={{
            width: 36,
            height: 36,
            borderRadius: 8,
            background: "#4A154B",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            flexShrink: 0,
          }}
        >
          <i className="ti ti-brand-slack" aria-hidden style={{ fontSize: 21 }} />
        </span>
        <div>
          <div style={{ fontSize: 13, marginBottom: 3 }}>
            <b style={{ fontWeight: 700, color: c.purpleInk }}>Lead Bot</b>{" "}
            <span style={{ fontSize: 11, color: "#9180AC" }}>앱 · 방금</span>
          </div>
          <div style={{ fontSize: 13, color: c.ink, lineHeight: 1.6 }}>
            <b style={{ fontWeight: 700 }}>새 리드 · ㈜한빛소재</b> (홈페이지 문의)
            <br />
            요약: 생산라인 자동화 솔루션 도입 검토, 예산 협의 희망.{" "}
            <span style={{ color: c.purple, fontWeight: 700 }}>@김영업</span> 확인
            부탁드려요.
          </div>
        </div>
      </div>
    </section>
  );
}
