'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ACRONYM_TOKENS = [
  { lead: '', rest: 'AI', muted: true },
  { lead: 'A', rest: 'UTONOMOUS', muted: false },
  { lead: '', rest: '&', muted: true },
  { lead: 'Y', rest: 'IELD', muted: false },
  { lead: 'S', rest: 'YSTEM', muted: false },
  { lead: 'A', rest: 'RCHITECT', muted: false },
];

const MCP_TOOLS = [
  { id: 'AI-01', fn: 'parseXML()', desc: 'Destructures OFDA 4.0 XML into an indexed in-memory AST with 0 Excel exports.' },
  { id: 'AI-02', fn: 'indexSKUs()', desc: 'Maps every base SKU, <FeatureRef>, zero-dollar finish family, and active surcharge.' },
  { id: 'AI-03', fn: 'reconcilePricebook()', desc: 'Matches multi-page PDF, Excel, or CSV vendor pricebooks against canonical XML SKUs.' },
  { id: 'AI-04', fn: 'auditSchema()', desc: 'Runs deterministic heuristic validation confirming 100% CET safety and 0 DOM errors.' },
  { id: 'AI-05', fn: 'injectXML()', desc: 'Surgically updates only approved price nodes while preserving 3D (.cmsym) & (.gm) links.' },
];

const WORKFLOW_9_STAGES = [
  { code: '00', tag: 'INPUT', title: 'OFDA XML Catalog', detail: 'Original catalog exported straight from Configura CET.', bullets: ['OFDA 4.0 XML schema', 'Original base untouched'] },
  { code: '01', tag: '< 2 SEC', title: 'Automatic deconstruction', detail: 'Upload the .xml and ALYSA deconstructs the entire catalog in RAM in under 2 seconds.', bullets: ['Extracts every SKU, base family ($0), and active surcharges (> $0)', 'Maps full structure without opening Catalogue Creator'] },
  { code: '02', tag: 'AUTO MATRIX', title: 'Live matrix construction', detail: 'Builds a live interactive data grid organized by products, finishes, and options.', bullets: ['Base prices & surcharge columns ready for instant editing', 'Synced in real time with each exact XML node'] },
  { code: '03', tag: 'NATURAL LANGUAGE', title: 'Autonomous filter & detection', detail: 'Type which product group to isolate; ALYSA filters and flags anomalies automatically.', bullets: ['Isolates chairs, tables, -FG finishes, or price thresholds', 'Detects missing prices, weights, or broken references'] },
  { code: '04', tag: 'AI EDITING', title: 'Bulk change execution', detail: 'Describe pricing rules in plain English; ALYSA recalculates hundreds of SKUs in seconds.', bullets: ['Applies % increases, +$ surcharges, adds, and drops in one step', 'Keeps struck-through original values for 1-click verification'] },
  { code: '05', tag: 'AI AUDIT', title: 'Automated schema audit', detail: 'Compares initial matrix vs. updated state before touching the master XML.', bullets: ['Generates exact variance report and flags $0 anomalies', 'Certifies full commercial integrity for CET Designer'] },
  { code: '06', tag: 'SURGICAL DIFF', title: 'Surgical XML injection', detail: 'Injects only approved changes into the original OFDA XML tree.', bullets: ['Preserves 3D models (.cmsym), textures (.gm), and relations intact', 'Line-by-line diff traceability'] },
  { code: '07', tag: 'READY FOR CET', title: 'Certified XML delivery', detail: 'Packages 4 deliverables: CET XML, styled Excel workbook, CSV diff, and 8-page PDF.', bullets: ['Zero manual edits in legacy .db3 tools', 'Instant client-ready executive audit documentation'] },
  { code: '08', tag: 'DEPLOYMENT', title: 'Catalog ready in CET', detail: 'Validated and ready to publish on the Configura Marketplace.', bullets: ['0 DOM or schema errors', 'Updated in minutes instead of weeks'] },
];

const CHAT_PRESETS = [
  {
    prompt: 'What can you do with my CET Designer XML?',
    reply: 'Drop your master OFDA XML (like WBS.XML or DWD.XML). I run a 7-step in-memory destructuring pipeline, build a live matrix, reconcile vendor PDF/Excel/CSV pricebooks, execute natural-language bulk rules, and package 4 certified deliverables.',
  },
  {
    prompt: 'Analyze WBS.XML and open the live matrix',
    reply: 'WBS.XML (393.24 KB) backed up and destructured in 439ms. Indexed 68 base SKUs with 100% CET integrity and 0 Excel exports. Click "Preview XML in Matrix" to inspect or edit live.',
  },
  {
    prompt: 'Filter items ending in -FG and apply +8%',
    reply: 'Matched 11 SKUs ending in -FG. Recalculated List & Option prices (+8.0%) in memory. Pre-Audit Modal is ready for your confirmation before touching the XML.',
  },
];

export default function Act2AlysaMcpAndWorkspace() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeTool, setActiveTool] = useState(0);
  const [activeStage, setActiveStage] = useState(1);
  const [workspaceTab, setWorkspaceTab] = useState<'chat' | 'sso'>('chat');
  const [activePreset, setActivePreset] = useState(0);

  const mono = "'SF Mono', ui-monospace, Menlo, Monaco, Consolas, monospace";

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.alysa-hairline',
        { scaleX: 0 },
        {
          scaleX: 1,
          transformOrigin: 'center center',
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.alysa-reveal-stage', start: 'top 76%', once: true },
        }
      );

      gsap.fromTo(
        '.alysa-acronym-token',
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.alysa-reveal-stage', start: 'top 74%', once: true },
        }
      );

      gsap.fromTo(
        '.mcp-pulse-bar',
        { xPercent: -100 },
        { xPercent: 220, duration: 2.2, repeat: -1, ease: 'none' }
      );

      gsap.utils.toArray<HTMLElement>('.act2-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 38 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 84%', once: true },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const currentStage = WORKFLOW_9_STAGES[activeStage];

  return (
    <div ref={rootRef} style={{ width: '100%', backgroundColor: '#050507', color: '#FFFFFF' }}>
      {/* ACT 05A: ALYSA REVEAL */}
      <section
        className="alysa-reveal-stage"
        style={{
          width: '100vw',
          marginLeft: 'calc(50% - 50vw)',
          marginRight: 'calc(50% - 50vw)',
          padding: '112px 5vw 88px',
          backgroundColor: '#050507',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ fontFamily: mono, fontSize: '11px', letterSpacing: '0.2em', color: '#22C55E', textTransform: 'uppercase', fontWeight: 600, marginBottom: '26px' }}>
            04 / INTRODUCING OUR NEW ENGINE · BUILT BY GLYNNE S.A.S.
          </div>

          <img
            src="/alysa_wordmark_white.svg"
            alt="ALYSA"
            style={{ height: 'clamp(42px, 5.5vw, 68px)', marginBottom: '26px' }}
          />

          <div
            className="alysa-hairline"
            style={{ width: '220px', height: '1px', backgroundColor: 'rgba(255,255,255,0.22)', marginBottom: '24px' }}
          />

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px 18px', fontFamily: mono, fontSize: 'clamp(12px, 1.3vw, 15px)', letterSpacing: '0.16em', marginBottom: '36px' }}>
            {ACRONYM_TOKENS.map((t, idx) => (
              <span key={idx} className="alysa-acronym-token" style={{ color: t.muted ? '#71717A' : '#FFFFFF' }}>
                {t.lead && <strong style={{ color: '#22C55E', fontWeight: 700 }}>{t.lead}</strong>}
                {t.rest}
              </span>
            ))}
          </div>

          <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 48px)', fontWeight: 400, letterSpacing: '-0.03em', lineHeight: 1.12, maxWidth: '820px', margin: '0 0 18px 0', color: '#FFFFFF' }}>
            She never guesses a price. She executes exact code over your real production files.
          </h2>
          <p style={{ fontSize: '16.5px', fontWeight: 300, color: '#A1A1AA', maxWidth: '720px', lineHeight: 1.7, margin: 0 }}>
            Under the hood, ALYSA runs on <strong style={{ color: '#FFFFFF', fontWeight: 500 }}>Model Context Protocol (MCP)</strong>—wiring AI reasoning directly into deterministic XML parsers, math engines, and schema validators.
          </p>
        </div>
      </section>

      {/* ACT 05B: BORDERLESS MCP ARCHITECTURE RAIL */}
      <section className="act2-reveal" style={{ width: '90vw', maxWidth: '1280px', margin: '0 auto', padding: '0 0 96px' }}>
        <div
          className="glynne-grid-3"
          style={{
            gridTemplateColumns: '1fr 0.65fr 1.45fr',
            alignItems: 'center',
            padding: '36px',
            borderRadius: '28px',
            backgroundColor: '#0B0B10',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <div style={{ padding: '26px', borderRadius: '20px', backgroundColor: '#111116', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ fontFamily: mono, fontSize: '10px', color: '#A1A1AA', letterSpacing: '0.14em', marginBottom: '8px' }}>COGNITIVE REASONING</div>
            <div style={{ fontSize: '22px', fontWeight: 500, marginBottom: '8px', color: '#FFFFFF' }}>ALYSA Agent</div>
            <p style={{ fontSize: '13.5px', fontWeight: 300, color: '#A1A1AA', lineHeight: 1.6, margin: 0 }}>
              Understands vendor pricebooks, plain-English pricing rules, and catalog intents—without ever blindly editing raw XML text.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', padding: '0 8px' }}>
            <span style={{ fontFamily: mono, fontSize: '10px', fontWeight: 700, color: '#22C55E', letterSpacing: '0.14em' }}>MCP PROTOCOL</span>
            <div style={{ width: '100%', height: '3px', borderRadius: '999px', backgroundColor: 'rgba(255,255,255,0.1)', overflow: 'hidden', position: 'relative' }}>
              <div className="mcp-pulse-bar" style={{ width: '44%', height: '100%', background: 'linear-gradient(90deg, transparent, #22C55E, transparent)' }} />
            </div>
            <span style={{ fontFamily: mono, fontSize: '10px', color: '#71717A' }}>EXACT TOOL INVOCATION</span>
          </div>

          <div style={{ padding: '26px', borderRadius: '20px', backgroundColor: '#111116', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ fontFamily: mono, fontSize: '10px', color: '#A1A1AA', letterSpacing: '0.14em', marginBottom: '12px' }}>SERVEXCOPILOT HARNESS · EXACT SOFTWARE</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
              {MCP_TOOLS.map((tool, i) => (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => setActiveTool(i)}
                  style={{
                    padding: '7px 12px',
                    borderRadius: '999px',
                    border: activeTool === i ? '1px solid #22C55E' : '1px solid rgba(255,255,255,0.12)',
                    backgroundColor: activeTool === i ? 'rgba(34,197,94,0.14)' : 'rgba(255,255,255,0.04)',
                    color: activeTool === i ? '#FFFFFF' : '#A1A1AA',
                    fontFamily: mono,
                    fontSize: '11px',
                    fontWeight: activeTool === i ? 600 : 400,
                    cursor: 'pointer',
                  }}
                >
                  {tool.fn}
                </button>
              ))}
            </div>
            <div style={{ fontFamily: mono, fontSize: '12px', color: '#D4D4D8', lineHeight: 1.55 }}>
              <strong style={{ color: '#22C55E' }}>{MCP_TOOLS[activeTool].id}:</strong> {MCP_TOOLS[activeTool].desc}
            </div>
          </div>
        </div>
      </section>

      {/* ACT 05C: 9-STAGE AUTONOMOUS WORKFLOW (00 -> 08) */}
      <section
        className="act2-reveal"
        style={{
          width: '100vw',
          marginLeft: 'calc(50% - 50vw)',
          marginRight: 'calc(50% - 50vw)',
          backgroundColor: '#0A0A0E',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          padding: '96px 5vw',
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px', marginBottom: '40px' }}>
            <div style={{ maxWidth: '680px' }}>
              <div style={{ fontFamily: mono, fontSize: '11px', letterSpacing: '0.18em', color: '#A1A1AA', textTransform: 'uppercase', marginBottom: '12px' }}>
                05 / END-TO-END AUTONOMOUS PIPELINE (00 → 08)
              </div>
              <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 46px)', fontWeight: 400, letterSpacing: '-0.03em', lineHeight: 1.1, margin: 0, color: '#FFFFFF' }}>
                Drop your files, review the audit, compile a certified CET XML.
              </h2>
            </div>
            <div style={{ fontFamily: mono, fontSize: '11px', color: '#71717A' }}>
              SELECT ANY STAGE TO INSPECT
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
            {WORKFLOW_9_STAGES.map((st, idx) => {
              const active = idx === activeStage;
              return (
                <button
                  key={st.code}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  style={{
                    padding: '10px 16px',
                    borderRadius: '999px',
                    border: active ? '1px solid #FFFFFF' : '1px solid rgba(255,255,255,0.12)',
                    backgroundColor: active ? '#FFFFFF' : '#111116',
                    color: active ? '#050507' : '#A1A1AA',
                    fontFamily: mono,
                    fontSize: '11px',
                    fontWeight: active ? 600 : 400,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {st.code} · {st.title}
                </button>
              );
            })}
          </div>

          <div
            style={{
              padding: '36px 40px',
              borderRadius: '24px',
              backgroundColor: '#111116',
              border: '1px solid rgba(255,255,255,0.1)',
              display: 'grid',
              gridTemplateColumns: '1.2fr 1fr',
              gap: '36px',
              alignItems: 'center',
            }}
            className="glynne-grid-2"
          >
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <span style={{ fontFamily: mono, fontSize: '12px', fontWeight: 700, color: '#22C55E' }}>STAGE {currentStage.code}</span>
                <span style={{ fontFamily: mono, fontSize: '10px', padding: '4px 10px', borderRadius: '999px', backgroundColor: 'rgba(34,197,94,0.12)', color: '#22C55E', fontWeight: 600 }}>
                  {currentStage.tag}
                </span>
              </div>
              <h3 style={{ fontSize: 'clamp(24px, 2.8vw, 34px)', fontWeight: 500, letterSpacing: '-0.025em', margin: '0 0 12px 0', color: '#FFFFFF' }}>
                {currentStage.title}
              </h3>
              <p style={{ fontSize: '15.5px', fontWeight: 300, color: '#A1A1AA', lineHeight: 1.65, margin: 0 }}>
                {currentStage.detail}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {currentStage.bullets.map((b) => (
                <div
                  key={b}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                    padding: '14px 16px',
                    borderRadius: '14px',
                    backgroundColor: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    fontSize: '13.5px',
                    color: '#E4E4E7',
                    lineHeight: 1.5,
                  }}
                >
                  <span style={{ color: '#22C55E', fontWeight: 700, fontFamily: mono }}>✓</span>
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ACT 06: SERVEX COPILOT WORKSPACE, MICROSOFT SSO & LIVE CHAT */}
      <section className="act2-reveal" style={{ width: '90vw', maxWidth: '1280px', margin: '0 auto', padding: '104px 0' }}>
        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 48px' }}>
          <div style={{ fontFamily: mono, fontSize: '11px', letterSpacing: '0.18em', color: '#A1A1AA', textTransform: 'uppercase', marginBottom: '14px' }}>
            06 / SERVEX COPILOT · UNIFIED AI WORKSPACE
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 50px)', fontWeight: 400, letterSpacing: '-0.03em', lineHeight: 1.1, margin: '0 0 16px 0', color: '#FFFFFF' }}>
            Not a black box. Full conversational control behind @servex-us.com SSO.
          </h2>
          <p style={{ fontSize: '16px', fontWeight: 300, color: '#A1A1AA', lineHeight: 1.65, margin: 0 }}>
            Every catalog tool lives in one unified workspace isolated inside Servex&apos;s enterprise Microsoft Entra ID environment—zero extra passwords, complete visibility at every step.
          </p>
        </div>

        <div
          style={{
            borderRadius: '26px',
            border: '1px solid rgba(255,255,255,0.12)',
            backgroundColor: '#0D0D12',
            boxShadow: '0 32px 90px rgba(0,0,0,0.6)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '16px',
              padding: '16px 24px',
              backgroundColor: '#13131A',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '7px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#27272A' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#27272A' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#27272A' }} />
              </div>
              <img src="/servex_logo.svg" alt="Servex Copilot" style={{ height: '18px', filter: 'invert(1) brightness(1.08)' }} />
              <span style={{ fontFamily: mono, fontSize: '10.5px', color: '#71717A' }}>servexcopilot.com</span>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                onClick={() => setWorkspaceTab('chat')}
                style={{
                  padding: '7px 14px',
                  borderRadius: '999px',
                  border: workspaceTab === 'chat' ? '1px solid #FFFFFF' : '1px solid rgba(255,255,255,0.12)',
                  backgroundColor: workspaceTab === 'chat' ? '#FFFFFF' : 'transparent',
                  color: workspaceTab === 'chat' ? '#050507' : '#A1A1AA',
                  fontFamily: mono,
                  fontSize: '11px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                ALYSA Workspace Chat
              </button>
              <button
                type="button"
                onClick={() => setWorkspaceTab('sso')}
                style={{
                  padding: '7px 14px',
                  borderRadius: '999px',
                  border: workspaceTab === 'sso' ? '1px solid #FFFFFF' : '1px solid rgba(255,255,255,0.12)',
                  backgroundColor: workspaceTab === 'sso' ? '#FFFFFF' : 'transparent',
                  color: workspaceTab === 'sso' ? '#050507' : '#A1A1AA',
                  fontFamily: mono,
                  fontSize: '11px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Microsoft SSO Gate
              </button>
            </div>
          </div>

          {workspaceTab === 'chat' ? (
            <div style={{ padding: '32px', display: 'grid', gridTemplateColumns: '0.9fr 1.4fr', gap: '32px' }} className="glynne-grid-2">
              <div>
                <div style={{ fontFamily: mono, fontSize: '10.5px', color: '#71717A', letterSpacing: '0.12em', marginBottom: '12px' }}>
                  TRY A LIVE WORKSPACE PROMPT
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {CHAT_PRESETS.map((p, idx) => (
                    <button
                      key={p.prompt}
                      type="button"
                      onClick={() => setActivePreset(idx)}
                      style={{
                        textAlign: 'left',
                        padding: '14px 16px',
                        borderRadius: '14px',
                        border: activePreset === idx ? '1px solid #22C55E' : '1px solid rgba(255,255,255,0.08)',
                        backgroundColor: activePreset === idx ? 'rgba(34,197,94,0.1)' : '#14141B',
                        color: '#FFFFFF',
                        fontSize: '13.5px',
                        fontWeight: activePreset === idx ? 500 : 400,
                        cursor: 'pointer',
                      }}
                    >
                      &ldquo;{p.prompt}&rdquo;
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ padding: '24px', borderRadius: '18px', backgroundColor: '#13131A', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', gap: '16px', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div style={{ alignSelf: 'flex-end', maxWidth: '82%', padding: '12px 16px', borderRadius: '16px 16px 4px 16px', backgroundColor: '#FFFFFF', color: '#050507', fontSize: '13.5px', fontWeight: 500, lineHeight: 1.5 }}>
                    {CHAT_PRESETS[activePreset].prompt}
                  </div>
                  <div style={{ alignSelf: 'flex-start', maxWidth: '92%', padding: '16px 18px', borderRadius: '16px 16px 16px 4px', backgroundColor: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.28)', fontSize: '13.5px', color: '#E4E4E7', lineHeight: 1.6 }}>
                    <div style={{ fontFamily: mono, fontSize: '10px', fontWeight: 700, color: '#22C55E', marginBottom: '6px' }}>
                      ALYSA · MCP ORCHESTRATOR
                    </div>
                    {CHAT_PRESETS[activePreset].reply}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.08)', fontFamily: mono, fontSize: '11px', color: '#71717A' }}>
                  <span>TENANT: @servex-us.com · ISOLATED</span>
                  <span style={{ color: '#22C55E', fontWeight: 600 }}>● LIVE IN MEMORY</span>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ padding: '56px 24px', display: 'flex', justifyContent: 'center' }}>
              <div style={{ width: 'min(440px, 100%)', padding: '32px', borderRadius: '20px', backgroundColor: '#13131A', border: '1px solid rgba(255,255,255,0.1)', textAlign: 'center' }}>
                <img src="/servex_logo.svg" alt="Servex" style={{ height: '24px', filter: 'invert(1) brightness(1.08)', marginBottom: '18px' }} />
                <div style={{ fontSize: '20px', fontWeight: 500, marginBottom: '8px', color: '#FFFFFF' }}>Enterprise Microsoft SSO</div>
                <p style={{ fontSize: '13.5px', fontWeight: 300, color: '#A1A1AA', marginBottom: '20px', lineHeight: 1.55 }}>
                  Sign straight in with your corporate <strong style={{ color: '#FFFFFF' }}>@servex-us.com</strong> account. Zero extra passwords.
                </p>
                <div style={{ padding: '12px 14px', borderRadius: '12px', backgroundColor: '#0A0A0E', border: '1px solid rgba(255,255,255,0.12)', fontFamily: mono, fontSize: '12px', color: '#FFFFFF', marginBottom: '12px' }}>
                  catalog.engineer@servex-us.com
                </div>
                <div style={{ padding: '13px', borderRadius: '12px', backgroundColor: '#FFFFFF', color: '#050507', fontSize: '13.5px', fontWeight: 600 }}>
                  Continue with Microsoft Entra ID
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
