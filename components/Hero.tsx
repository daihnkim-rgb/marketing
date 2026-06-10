import type React from "react";
import { c } from "../lib/theme";

const chip: React.CSSProperties = {
  fontSize: 12,
  padding: "5px 11px",
  borderRadius: 6,
  background: c.pinkChipBg,
  color: c.pinkText,
  fontWeight: 500,
};

const flowRow = (
  icon: string,
  iconBg: string,
  iconColor: string,
  label: string
) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12 }}>
    <span
      style={{
        width: 30,
        height: 30,
        borderRadius: 8,
        background: iconBg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: iconColor,
        flexShrink: 0,
      }}
    >
      <i className={`ti ti-${icon}`} aria-hidden style={{ fontSize: 16 }} />
    </span>
    <span style={{ color: c.purpleInk, fontWeight: 500 }}>{label}</span>
  </div>
);

const arrow = (
  <div style={{ display: "flex" }}>
    <span
      style={{
        width: 30,
        display: "flex",
        justifyContent: "center",
        color: "#C9A8FF",
      }}
    >
      <i className="ti ti-arrow-down" aria-hidden />
    </span>
  </div>
);

export default function Hero() {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 12,
        padding: "2.4rem 2rem",
        background: c.gradHero,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 22 }}>
        <span
          style={{
            width: 22,
            height: 22,
            borderRadius: 6,
            background: c.gradPurple,
            display: "inline-block",
          }}
        />
        <span style={{ fontSize: 14, fontWeight: 700, color: "#3D1F6E" }}>
          daihn.kim
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.15fr 0.85fr",
          gap: 26,
          alignItems: "center",
        }}
      >
        <div>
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
              marginBottom: 16,
            }}
          >
            <i className="ti ti-sparkles" aria-hidden style={{ fontSize: 14 }} /> CRM ·
            퍼포먼스 마케팅 자동화 엔지니어
          </div>
          <h1
            style={{
              fontSize: 31,
              lineHeight: 1.25,
              fontWeight: 700,
              margin: "0 0 14px",
              color: c.purpleInk,
              letterSpacing: "-0.04em",
            }}
          >
            마케터의 아이디어를
            <br />
            <span style={{ color: c.purple }}>자동으로 굴러가게</span> 만듭니다
          </h1>
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.65,
              color: c.body,
              margin: "0 0 22px",
              maxWidth: 370,
            }}
          >
            노코드부터 API·AI 연동까지, 손이 가던 마케팅 운영과 리드 관리를
            자동화로 바꿉니다.
          </p>

          <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
            <button
              style={{
                border: "none",
                background: c.gradPurple,
                color: "#fff",
                fontSize: 14,
                fontWeight: 700,
                padding: "11px 20px",
                borderRadius: 8,
                cursor: "pointer",
                letterSpacing: "-0.03em",
              }}
            >
              프로젝트 보기
            </button>
            <button
              style={{
                border: "0.5px solid #B98DF0",
                background: "#fff",
                color: c.purple,
                fontSize: 14,
                fontWeight: 700,
                padding: "11px 20px",
                borderRadius: 8,
                cursor: "pointer",
                letterSpacing: "-0.03em",
              }}
            >
              이력서 PDF
            </button>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
            {["n8n", "Supabase", "OpenAI API", "GA4", "Braze"].map((t) => (
              <span key={t} style={chip}>
                {t}
              </span>
            ))}
          </div>
        </div>

        <div
          style={{
            background: "#fff",
            borderRadius: 10,
            padding: 16,
            boxShadow: "0 10px 34px rgba(124,58,237,0.18)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14 }}>
            <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#F58FC2" }} />
            <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#D4A8FF" }} />
            <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#AD5AFF" }} />
            <span style={{ fontSize: 11, color: "#9B8AB5", marginLeft: 6 }}>
              lead-automation.flow
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {flowRow("mail", "#F4EDFE", c.purpleIcon, "문의 유입 · 폼/이메일/SNS")}
            {arrow}
            {flowRow("filter", "#F4EDFE", c.purpleIcon, "중복 체크 · AI 요약")}
            {arrow}
            {flowRow("bell", c.pinkChipBg, c.pinkText, "Slack 알림 · 자동 리마인드")}
          </div>
        </div>
      </div>
    </section>
  );
}
