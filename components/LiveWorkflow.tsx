"use client";

import { Fragment, useEffect, useRef, useState } from "react";

const css = `
.iw{font-family:Pretendard,system-ui,sans-serif;letter-spacing:-0.03em;}
.iw-panel{position:relative;overflow:hidden;border-radius:14px;padding:1.5rem 1.4rem 1.6rem;background:linear-gradient(135deg,#F5EEFF,#ECDDFB 55%,#E3CDF7);}
.iw-beam{position:absolute;left:0;right:0;top:0;height:90px;background:linear-gradient(180deg,rgba(214,88,154,0),rgba(214,88,154,.28),rgba(214,88,154,0));filter:blur(7px);animation:iwbeam 5s linear infinite;pointer-events:none;z-index:0;}
@keyframes iwbeam{0%{transform:translateY(-110px);opacity:0}12%{opacity:1}88%{opacity:1}100%{transform:translateY(470px);opacity:0}}
.iw-head{position:relative;z-index:1;display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;}
.iw-ttl{font-size:13px;font-weight:700;color:#5B3A8A;display:flex;align-items:center;gap:7px;}
.iw-hint{font-size:11px;font-weight:700;color:#A8316F;display:inline-flex;align-items:center;gap:5px;}
.iw-row{position:relative;z-index:1;display:flex;align-items:stretch;gap:0;}
.iw-node{flex:1;min-width:0;background:rgba(255,255,255,.5);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.7);border-radius:12px;padding:12px 5px;text-align:center;cursor:pointer;transition:all .35s;}
.iw-node.active{background:rgba(255,255,255,.96);border-color:#E59CC4;box-shadow:0 0 0 2px rgba(214,88,154,.5),0 10px 22px rgba(124,58,237,.18);transform:translateY(-4px);}
.iw-ico{font-size:23px;color:#8B3DEE;transition:all .35s;display:inline-block;}
.iw-node.active .iw-ico{color:#7C3AED;}
.iw-node.ai.active .iw-ico{color:#AD5AFF;text-shadow:0 0 16px rgba(173,90,255,.95);animation:iwspark 1s ease-in-out infinite;}
@keyframes iwspark{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(1.18) rotate(8deg)}}
.iw-node .t{font-size:11px;font-weight:700;color:#3D2E5C;margin-top:7px;line-height:1.3;}
.iw-node .s{font-size:9.5px;font-weight:500;color:#9180AC;}
.iw-conn{width:20px;align-self:center;height:2px;background:#D9C8F2;border-radius:2px;position:relative;}
.iw-conn .bar{position:absolute;inset:0;width:0;background:linear-gradient(90deg,#AD5AFF,#D6589A);border-radius:2px;transition:width .45s;}
.iw-conn.filled .bar{width:100%;}
.iw-detail{position:relative;z-index:1;margin-top:16px;background:rgba(255,255,255,.66);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.75);border-radius:12px;padding:14px 16px;min-height:176px;}
.iw-dttl{font-size:12px;font-weight:700;color:#7C3AED;margin-bottom:11px;display:flex;align-items:center;gap:6px;}
.iw-msg{display:flex;align-items:center;gap:9px;font-size:12px;color:#3D2E5C;padding:5px 0;}
.iw-msg i{font-size:16px;color:#8B3DEE;flex-shrink:0;}
.iw-ch{font-size:10px;font-weight:700;color:#7A5BA8;background:#F1ECF8;border-radius:5px;padding:2px 7px;flex-shrink:0;}
.iw-dup{font-size:10px;font-weight:700;color:#A8316F;background:#FBE3F1;border-radius:5px;padding:2px 7px;flex-shrink:0;}
.iw-json{font-family:monospace;font-size:11.5px;line-height:1.55;background:#FBFAFE;border:1px solid #ECE3FA;border-radius:8px;padding:10px 12px;color:#5B4B7A;white-space:pre;overflow-x:auto;}
.iw-k{color:#7C3AED;}.iw-v{color:#A8316F;}.iw-b{color:#B0A6BE;}
.iw-grid2{display:grid;grid-template-columns:1fr auto 1.1fr;gap:10px;align-items:center;}
.iw-raw{font-size:11.5px;color:#5B4B7A;line-height:1.6;background:#fff;border:1px solid #ECE3FA;border-radius:8px;padding:10px 12px;}
.iw-tbl{width:100%;border-collapse:collapse;font-size:11.5px;}
.iw-tbl th{background:#F4F1F9;color:#7A6E8C;font-weight:700;text-align:left;padding:6px 10px;}
.iw-tbl td{padding:6px 10px;border-top:1px solid #F0EAF8;color:#3D2E5C;}
.iw-strk{text-decoration:line-through;color:#C58FAE;}
.iw-sheethead{display:flex;align-items:center;justify-content:space-between;background:linear-gradient(135deg,#7C3AED,#5B2A9E);border-radius:7px;padding:6px 11px;margin-bottom:8px;}
.iw-merge{display:flex;align-items:center;gap:10px;flex-wrap:wrap;}
.iw-card{background:#fff;border:1px solid #ECE3FA;border-radius:8px;padding:8px 12px;font-size:11.5px;color:#3D2E5C;font-weight:600;}
.iw-card.dup{border-color:#F2C9DD;color:#A8316F;}
.iw-merged{background:linear-gradient(135deg,#F4EDFE,#EADCFB);border:none;color:#5B2A9E;font-weight:700;}
`;

const nodes = [
  { icon: "inbox", t: "멀티 채널 수신", s: "Webhook", ai: false },
  { icon: "brand-openai", t: "AI JSON 매핑", s: "OpenAI", ai: true },
  { icon: "copy-off", t: "중복 정리", s: "Dedupe", ai: false },
  { icon: "database", t: "DB 저장", s: "Supabase", ai: false },
  { icon: "table", t: "시트 동기화", s: "Sheets", ai: false },
];

const jsonBlock = `{
  "company": "㈜한빛소재",
  "contact": "김대리",
  "channel": "email",
  "interest": "생산라인 자동화",
  "intent": "견적 요청"
}`;

export default function LiveWorkflow() {
  const [cur, setCur] = useState(0);
  const autoRef = useRef(true);

  useEffect(() => {
    const id = setInterval(() => {
      if (autoRef.current) setCur((c) => (c + 1) % nodes.length);
    }, 2000);
    return () => clearInterval(id);
  }, []);

  const enterNode = (i: number) => {
    autoRef.current = false;
    setCur(i);
  };

  return (
    <section
      className="iw"
      onMouseLeave={() => {
        autoRef.current = true;
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="iw-panel">
        <div className="iw-beam" />
        <div className="iw-head">
          <span className="iw-ttl">
            <i className="ti ti-share" aria-hidden style={{ fontSize: 15 }} />
            n8n 자동화 워크플로우
          </span>
          <span className="iw-hint">
            <i className="ti ti-hand-finger" aria-hidden style={{ fontSize: 13 }} />
            노드에 마우스를 올려보세요
          </span>
        </div>

        <div className="iw-row">
          {nodes.map((n, i) => (
            <Fragment key={i}>
              {i > 0 && (
                <div className={`iw-conn${i <= cur ? " filled" : ""}`}>
                  <span className="bar" />
                </div>
              )}
              <div
                className={`iw-node${n.ai ? " ai" : ""}${i === cur ? " active" : ""}`}
                onMouseEnter={() => enterNode(i)}
              >
                <i className={`ti ti-${n.icon} iw-ico`} aria-hidden />
                <div className="t">{n.t}</div>
                <div className="s">{n.s}</div>
              </div>
            </Fragment>
          ))}
        </div>

        <div className="iw-detail" onMouseEnter={() => (autoRef.current = false)}>
          {cur === 0 && (
            <div>
              <div className="iw-dttl">
                <i className="ti ti-inbox" aria-hidden style={{ fontSize: 14 }} />
                여러 채널에서 동시에 들어오는 리드
              </div>
              <div className="iw-msg">
                <i className="ti ti-mail" aria-hidden />
                <span className="iw-ch">이메일</span>㈜한빛소재 — “생산라인 자동화 견적
                부탁드려요”
              </div>
              <div className="iw-msg">
                <i className="ti ti-brand-instagram" aria-hidden />
                <span className="iw-ch">인스타 DM</span>대성테크 — “협업 가능할까요?”
              </div>
              <div className="iw-msg">
                <i className="ti ti-brand-instagram" aria-hidden />
                <span className="iw-ch">인스타 DM</span>㈜한빛소재 — “지난 견적 관련 다시
                연락드려요” <span className="iw-dup">중복?</span>
              </div>
              <div className="iw-msg">
                <i className="ti ti-world" aria-hidden />
                <span className="iw-ch">홈페이지</span>미래모빌리티 — “데모 요청합니다”
              </div>
            </div>
          )}

          {cur === 1 && (
            <div>
              <div className="iw-dttl">
                <i className="ti ti-brand-openai" aria-hidden style={{ fontSize: 14 }} />
                raw 메시지를 OpenAI가 JSON으로 매핑
              </div>
              <div className="iw-grid2">
                <div className="iw-raw">
                  “안녕하세요, 한빛소재 김대리입니다. 생산라인 자동화 견적 부탁드려요.”
                </div>
                <i className="ti ti-arrow-right" aria-hidden style={{ fontSize: 20, color: "#AD5AFF" }} />
                <pre className="iw-json">{jsonBlock}</pre>
              </div>
            </div>
          )}

          {cur === 2 && (
            <div>
              <div className="iw-dttl">
                <i className="ti ti-copy-off" aria-hidden style={{ fontSize: 14 }} />
                같은 고객의 중복 문의를 1건으로 병합
              </div>
              <div className="iw-merge">
                <span className="iw-card">㈜한빛소재 · email</span>
                <span className="iw-card dup iw-strk">㈜한빛소재 · DM</span>
                <i className="ti ti-arrow-right" aria-hidden style={{ fontSize: 18, color: "#AD5AFF" }} />
                <span className="iw-card iw-merged">㈜한빛소재 (병합 · 채널 2개 기록)</span>
              </div>
              <div style={{ fontSize: 11, color: "#A8316F", fontWeight: 600, marginTop: 12 }}>
                중복 2건 → 1건 · 이메일과 DM 이력을 한 고객에 통합
              </div>
            </div>
          )}

          {cur === 3 && (
            <div>
              <div className="iw-dttl">
                <i className="ti ti-database" aria-hidden style={{ fontSize: 14 }} />
                정리된 리드를 Supabase CRM DB에 저장
              </div>
              <table className="iw-tbl">
                <thead>
                  <tr>
                    <th>회사</th>
                    <th>채널</th>
                    <th>단계</th>
                    <th>저장</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>㈜한빛소재</td>
                    <td>email · DM</td>
                    <td>Lead</td>
                    <td style={{ color: "#7C3AED", fontWeight: 700 }}>#1042</td>
                  </tr>
                  <tr>
                    <td>대성테크</td>
                    <td>DM</td>
                    <td>Lead</td>
                    <td style={{ color: "#7C3AED", fontWeight: 700 }}>#1043</td>
                  </tr>
                  <tr>
                    <td>미래모빌리티</td>
                    <td>홈페이지</td>
                    <td>Lead</td>
                    <td style={{ color: "#7C3AED", fontWeight: 700 }}>#1044</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {cur === 4 && (
            <div>
              <div className="iw-dttl">
                <i className="ti ti-table" aria-hidden style={{ fontSize: 14 }} />
                Google Sheets 현황판에 실시간 반영
              </div>
              <div className="iw-sheethead">
                <span style={{ color: "#fff", fontSize: 11, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <i className="ti ti-table" aria-hidden />
                  리드 현황판.xlsx
                </span>
                <span style={{ color: "#fff", fontSize: 11, fontWeight: 700, background: "rgba(255,255,255,.22)", padding: "2px 8px", borderRadius: 5 }}>
                  <i className="ti ti-refresh" aria-hidden /> 동기화됨
                </span>
              </div>
              <table className="iw-tbl">
                <thead>
                  <tr>
                    <th>A · 회사</th>
                    <th>B · 채널</th>
                    <th>C · 단계</th>
                    <th>D · 갱신</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>㈜한빛소재</td>
                    <td>email · DM</td>
                    <td>Lead</td>
                    <td style={{ color: "#7C3AED", fontWeight: 700 }}>방금</td>
                  </tr>
                  <tr>
                    <td>대성테크</td>
                    <td>DM</td>
                    <td>Lead</td>
                    <td style={{ color: "#7C3AED", fontWeight: 700 }}>방금</td>
                  </tr>
                  <tr>
                    <td>미래모빌리티</td>
                    <td>홈페이지</td>
                    <td>Lead</td>
                    <td style={{ color: "#9180AC" }}>방금</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
