'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LIVE_EDIT_SKUS = [
  { sku: 'WB-ST-4824-FG', name: 'Science Table 48×24', base: 640, isFg: true },
  { sku: 'WB-CH-1820-FG', name: 'Studio Stool 18×20', base: 310, isFg: true },
  { sku: 'HFDR9636230', name: 'Rhapsody Mobile Storage', base: 1420, isFg: false },
  { sku: 'HFDR9630436', name: 'Rhapsody Credenza 96×30', base: 1180, isFg: false },
  { sku: 'WB-DK-7230-LN', name: 'Executive Desk 72×30', base: 890, isFg: false },
];

const DELIVERABLES = [
  {
    id: 'xml',
    ext: '.XML',
    file: 'WBS_updated.XML',
    title: 'CET-Ready Master XML',
    badge: '108 CHANGES · 0 DOM ERRORS',
    desc: 'Preserves 100% of OFDA 4.0 structure, namespaces, 3D (.cmsym) links, and commercial hierarchy.',
    preview: '<Product sku="WB-ST-4824-FG">\n  <Price list="694.20" previous="640.00" currency="USD" />\n  <Audit certified="100% CET" domErrors="0" />\n</Product>',
  },
  {
    id: 'xlsx',
    ext: '.XLSX',
    file: 'WBS_Price_Matrix_Updated.xlsx',
    title: 'Updated Excel Workbook',
    badge: '68 SKUS × 9 COLUMNS',
    desc: 'Deterministic 9-column workbook ready for internal validation, dealer distribution, or future updates.',
    preview: 'SHEET 1: WBS_PRICE_MATRIX\nSKU            | LIST_OLD  | LIST_NEW  | DELTA\nWB-ST-4824-FG  | $640.00   | $694.20   | +8% +$3',
  },
  {
    id: 'csv',
    ext: '.CSV',
    file: 'WBS_Audit_Discrepancies.csv',
    title: 'Client Diff Log',
    badge: 'CHANGES ONLY',
    desc: 'Machine-readable delta log isolating every modified List Price and Option Price for fast client sign-off.',
    preview: 'sku,field,old_value,new_value,rule\nWB-ST-4824-FG,ListPrice,640.00,694.20,"-FG +8% & >$600 +$3"\nHFDR9636230,ListPrice,1420.00,1423.00,">$600 +$3"',
  },
  {
    id: 'pdf',
    ext: '.PDF',
    file: 'WBS_Client_Audit_Report.pdf',
    title: '8-Page Executive Audit PDF',
    badge: 'ZERO MANUAL REPORTING',
    desc: 'Full before-and-after traceability report generated automatically for clients and engineering leads.',
    preview: 'SERVEX CLIENT AUDIT REPORT — WBS.XML\nSKUs Evaluated: 68  |  Changes Injected: 108  |  DOM Errors: 0\nStatus: CERTIFIED READY FOR CONFIGURA CET DESIGNER',
  },
];

const AUDIT_PAGES = [1, 2, 3, 4, 5, 6, 7, 8];

const VAULT_RUNS = [
  { id: 'PROC #8', file: 'WBS.XML', summary: '68 SKUs · 108 Changes · 4 Deliverables', state: 'ACTIVE · CERTIFIED', active: true },
  { id: 'PROC #7', file: 'DWD.XML', summary: '99 SKUs · 96 Discrepancies Reconciled', state: 'PRICEBOOK MERGED', active: false },
  { id: 'PROC #6', file: 'DWS.XML', summary: '54 SKUs · 44 Natural-Language Bulk Edits', state: 'ROLLBACK READY', active: false },
];

export default function Act4LiveEditsAndDeliverables() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [ruleFg, setRuleFg] = useState(true);
  const [ruleOver600, setRuleOver600] = useState(true);
  const [activeDeliv, setActiveDeliv] = useState(0);
  const [pdfPage, setPdfPage] = useState(1);

  const mono = "'SF Mono', ui-monospace, Menlo, Monaco, Consolas, monospace";

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.act4-reveal').forEach((el) => {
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

      gsap.fromTo(
        '.philosophy-hairline',
        { scaleX: 0 },
        {
          scaleX: 1,
          transformOrigin: 'center center',
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.philosophy-stage', start: 'top 78%', once: true },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const computePrice = (base: number, isFg: boolean) => {
    let val = base;
    if (ruleFg && isFg) val = val * 1.08;
    if (ruleOver600 && base > 600) val = val + 3;
    return val;
  };

  const totalAffected = (ruleFg ? 11 : 0) + (ruleOver600 ? 35 : 0) - (ruleFg && ruleOver600 ? 2 : 0);

  return (
    <div ref={rootRef} style={{ width: '100%', backgroundColor: '#050507', color: '#FFFFFF' }}>
      {/* ACT 09: INTERACTIVE DUAL-MODE BULK EDIT SIMULATOR & PRE-AUDIT */}
      <section className="act4-reveal" style={{ width: '90vw', maxWidth: '1280px', margin: '0 auto', padding: '104px 0' }}>
        <div style={{ maxWidth: '840px', marginBottom: '48px' }}>
          <div style={{ fontFamily: mono, fontSize: '11px', letterSpacing: '0.18em', color: '#22C55E', textTransform: 'uppercase', fontWeight: 600, marginBottom: '14px' }}>
            09 / SURGICAL CONTROL · EXCEL GRID OR PLAIN ENGLISH
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 50px)', fontWeight: 400, letterSpacing: '-0.03em', lineHeight: 1.1, margin: '0 0 18px 0', color: '#FFFFFF' }}>
            44 rows updated cleanly in seconds—verified before a single byte touches XML.
          </h2>
          <p style={{ fontSize: '16px', fontWeight: 300, color: '#A1A1AA', lineHeight: 1.7, margin: 0 }}>
            Toggle the two live commands from the video below to watch ALYSA recalculate prices in memory with struck-through original values, then inspect the <strong style={{ color: '#FFFFFF', fontWeight: 500 }}>Pre-Audit Confirmation Modal</strong>.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '28px' }}>
          <button
            type="button"
            onClick={() => setRuleFg((v) => !v)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 20px',
              borderRadius: '999px',
              border: ruleFg ? '1px solid #22C55E' : '1px solid rgba(255,255,255,0.14)',
              backgroundColor: ruleFg ? 'rgba(34,197,94,0.12)' : '#111116',
              color: '#FFFFFF',
              fontFamily: mono,
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <span style={{ color: ruleFg ? '#22C55E' : '#52525B' }}>{ruleFg ? '●' : '○'}</span>
            RULE 1: Filter -FG (11 items) → +8%
          </button>

          <button
            type="button"
            onClick={() => setRuleOver600((v) => !v)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 20px',
              borderRadius: '999px',
              border: ruleOver600 ? '1px solid #22C55E' : '1px solid rgba(255,255,255,0.14)',
              backgroundColor: ruleOver600 ? 'rgba(34,197,94,0.12)' : '#111116',
              color: '#FFFFFF',
              fontFamily: mono,
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <span style={{ color: ruleOver600 ? '#22C55E' : '#52525B' }}>{ruleOver600 ? '●' : '○'}</span>
            RULE 2: Products &gt; $600 (35 items) → +$3.00
          </button>
        </div>

        <div className="glynne-grid-2" style={{ alignItems: 'stretch' }}>
          <div style={{ padding: '26px', borderRadius: '22px', backgroundColor: '#0D0D12', border: '1px solid rgba(255,255,255,0.1)', overflowX: 'auto' }}>
            <div style={{ fontFamily: mono, fontSize: '11px', color: '#71717A', marginBottom: '14px' }}>LIVE IN-MEMORY MATRIX PREVIEW</div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: mono, fontSize: '12px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', color: '#71717A', textAlign: 'left' }}>
                  <th style={{ padding: '8px 10px' }}>SKU</th>
                  <th style={{ padding: '8px 10px' }}>ORIGINAL</th>
                  <th style={{ padding: '8px 10px' }}>UPDATED</th>
                </tr>
              </thead>
              <tbody>
                {LIVE_EDIT_SKUS.map((item) => {
                  const next = computePrice(item.base, item.isFg);
                  const changed = next !== item.base;
                  return (
                    <tr key={item.sku} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <td style={{ padding: '12px 10px', fontWeight: 600, color: '#FFFFFF' }}>{item.sku}</td>
                      <td style={{ padding: '12px 10px', color: '#71717A', textDecoration: changed ? 'line-through' : 'none' }}>
                        ${item.base.toFixed(2)}
                      </td>
                      <td style={{ padding: '12px 10px', fontWeight: 700, color: changed ? '#22C55E' : '#FFFFFF' }}>
                        ${next.toFixed(2)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div style={{ padding: '28px', borderRadius: '22px', backgroundColor: '#111116', border: '1px solid rgba(255,255,255,0.12)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '20px' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ fontFamily: mono, fontSize: '11px', fontWeight: 700, color: '#22C55E' }}>PRE-AUDIT CONFIRMATION MODAL</span>
                <span style={{ fontFamily: mono, fontSize: '10px', color: '#71717A' }}>NEVER FLY BLIND</span>
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: 500, margin: '0 0 8px 0', color: '#FFFFFF' }}>
                {totalAffected} unique catalog rows queued for deterministic injection.
              </h3>
              <p style={{ fontSize: '14px', fontWeight: 300, color: '#A1A1AA', lineHeight: 1.6, margin: 0 }}>
                Confirms every moved List Price and Option Price before committing. Once approved, ALYSA certifies structural integrity and injects the final OFDA XML.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontFamily: mono }}>
              <div style={{ padding: '14px', borderRadius: '14px', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ fontSize: '10px', color: '#71717A', marginBottom: '4px' }}>-FG SURCHARGE (+8%)</div>
                <div style={{ fontSize: '20px', fontWeight: 600, color: ruleFg ? '#22C55E' : '#52525B' }}>{ruleFg ? '11 SKUs' : '0 SKUs'}</div>
              </div>
              <div style={{ padding: '14px', borderRadius: '14px', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ fontSize: '10px', color: '#71717A', marginBottom: '4px' }}>&gt; $600 RULE (+$3)</div>
                <div style={{ fontSize: '20px', fontWeight: 600, color: ruleOver600 ? '#22C55E' : '#52525B' }}>{ruleOver600 ? '35 SKUs' : '0 SKUs'}</div>
              </div>
            </div>

            <div style={{ padding: '12px 16px', borderRadius: '12px', backgroundColor: 'rgba(34,197,94,0.14)', border: '1px solid rgba(34,197,94,0.35)', color: '#22C55E', fontFamily: mono, fontSize: '12px', fontWeight: 600, textAlign: 'center' }}>
              ✓ Certify &amp; Inject Final OFDA XML (0 DOM Errors)
            </div>
          </div>
        </div>
      </section>

      {/* ACT 10A: 4 DELIVERABLES, 8-PAGE AUDIT PDF & PROC #8 VAULT */}
      <section
        className="act4-reveal"
        style={{
          width: '100vw',
          marginLeft: 'calc(50% - 50vw)',
          marginRight: 'calc(50% - 50vw)',
          backgroundColor: '#0A0A0E',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          padding: '104px 5vw',
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ maxWidth: '820px', marginBottom: '48px' }}>
            <div style={{ fontFamily: mono, fontSize: '11px', letterSpacing: '0.18em', color: '#22C55E', textTransform: 'uppercase', fontWeight: 600, marginBottom: '14px' }}>
              10 / FOUR CERTIFIED DELIVERABLES · 8-PAGE AUDIT PDF · PROC #8 VAULT
            </div>
            <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 50px)', fontWeight: 400, letterSpacing: '-0.03em', lineHeight: 1.1, margin: '0 0 16px 0', color: '#FFFFFF' }}>
              Every workflow packages the exact same four certified deliverables.
            </h2>
            <p style={{ fontSize: '16px', fontWeight: 300, color: '#A1A1AA', lineHeight: 1.65, margin: 0 }}>
              From raw vendor files to a validated OFDA XML ready to drop straight into CET Designer—with zero surprises and complete executive traceability.
            </p>
          </div>

          <div className="glynne-grid-4" style={{ marginBottom: '20px' }}>
            {DELIVERABLES.map((d, idx) => {
              const active = idx === activeDeliv;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setActiveDeliv(idx)}
                  style={{
                    textAlign: 'left',
                    padding: '22px',
                    borderRadius: '18px',
                    border: active ? '1px solid #22C55E' : '1px solid rgba(255,255,255,0.1)',
                    backgroundColor: active ? 'rgba(34,197,94,0.08)' : '#111116',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                    <span style={{ fontFamily: mono, fontSize: '11px', fontWeight: 700, color: '#22C55E' }}>{d.ext}</span>
                    <span style={{ fontFamily: mono, fontSize: '9.5px', color: '#71717A' }}>{d.badge}</span>
                  </div>
                  <div style={{ fontSize: '16.5px', fontWeight: 500, color: '#FFFFFF' }}>{d.title}</div>
                  <div style={{ fontFamily: mono, fontSize: '11px', color: '#A1A1AA', wordBreak: 'break-all' }}>{d.file}</div>
                </button>
              );
            })}
          </div>

          <div style={{ padding: '24px 28px', borderRadius: '18px', backgroundColor: '#111116', border: '1px solid rgba(255,255,255,0.1)', marginBottom: '64px' }}>
            <div style={{ fontSize: '14px', color: '#A1A1AA', marginBottom: '12px' }}>{DELIVERABLES[activeDeliv].desc}</div>
            <pre style={{ margin: 0, padding: '16px', borderRadius: '12px', backgroundColor: '#07070A', border: '1px solid rgba(255,255,255,0.08)', fontFamily: mono, fontSize: '12px', color: '#E4E4E7', overflowX: 'auto', lineHeight: 1.6 }}>
              {DELIVERABLES[activeDeliv].preview}
            </pre>
          </div>

          {/* 8-Page Executive Audit PDF + PROC #8 Vault */}
          <div className="glynne-grid-2" style={{ alignItems: 'start' }}>
            <div style={{ borderRadius: '22px', backgroundColor: '#111116', border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', padding: '16px 22px', backgroundColor: '#16161D', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <div>
                  <div style={{ fontFamily: mono, fontSize: '10.5px', fontWeight: 700, color: '#22C55E' }}>8-PAGE EXECUTIVE AUDIT PDF</div>
                  <div style={{ fontSize: '15px', fontWeight: 500, color: '#FFFFFF' }}>WBS_Client_Audit_Report.pdf — Page {pdfPage} of 8</div>
                </div>
                <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                  {AUDIT_PAGES.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPdfPage(p)}
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '8px',
                        border: pdfPage === p ? '1px solid #22C55E' : '1px solid rgba(255,255,255,0.14)',
                        backgroundColor: pdfPage === p ? 'rgba(34,197,94,0.2)' : 'transparent',
                        color: pdfPage === p ? '#FFFFFF' : '#A1A1AA',
                        fontFamily: mono,
                        fontSize: '11px',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ padding: '16px', backgroundColor: '#0B0B10' }}>
                <img
                  src={`/audit-report-pages/page-${pdfPage}.png`}
                  alt={`Servex Audit Report Page ${pdfPage}`}
                  style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ padding: '30px', borderRadius: '22px', backgroundColor: '#111116', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ fontFamily: mono, fontSize: '11px', fontWeight: 700, color: '#22C55E', marginBottom: '8px' }}>
                  PROCESS &amp; CATALOG HISTORY VAULT
                </div>
                <h3 style={{ fontSize: '24px', fontWeight: 500, margin: '0 0 10px 0', color: '#FFFFFF' }}>
                  Audit, resume, or roll back any catalog anytime.
                </h3>
                <p style={{ fontSize: '14.5px', fontWeight: 300, color: '#A1A1AA', lineHeight: 1.65, margin: '0 0 22px 0' }}>
                  Every execution—like <strong style={{ color: '#FFFFFF' }}>PROC #8</strong>—is permanently stored with its master XML, vendor pricebooks, diff log, and certified deliverables.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {VAULT_RUNS.map((run) => (
                    <div
                      key={run.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '15px 18px',
                        borderRadius: '14px',
                        backgroundColor: run.active ? 'rgba(34,197,94,0.1)' : 'rgba(255,255,255,0.03)',
                        border: run.active ? '1px solid rgba(34,197,94,0.35)' : '1px solid rgba(255,255,255,0.08)',
                        fontFamily: mono,
                        fontSize: '11.5px',
                      }}
                    >
                      <div>
                        <span style={{ fontWeight: 700, color: run.active ? '#22C55E' : '#FFFFFF', marginRight: '10px' }}>{run.id}</span>
                        <span style={{ color: '#E4E4E7', fontWeight: 600 }}>{run.file}</span>
                        <div style={{ color: '#71717A', fontSize: '10.5px', marginTop: '3px' }}>{run.summary}</div>
                      </div>
                      <span style={{ color: run.active ? '#22C55E' : '#A1A1AA', fontSize: '10px', fontWeight: 600 }}>{run.state}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ padding: '28px', borderRadius: '22px', backgroundColor: '#111116', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ fontFamily: mono, fontSize: '11px', color: '#71717A', marginBottom: '14px' }}>OPERATIONAL BENCHMARK</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div style={{ padding: '16px', borderRadius: '14px', backgroundColor: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.22)' }}>
                    <div style={{ fontFamily: mono, fontSize: '10px', color: '#EF4444', fontWeight: 700, marginBottom: '6px' }}>BEFORE GLYNNE</div>
                    <div style={{ fontSize: '24px', fontWeight: 600, color: '#FFFFFF', marginBottom: '4px' }}>3+ Weeks</div>
                    <div style={{ fontSize: '12.5px', color: '#A1A1AA' }}>Manual .db3 tables &amp; fragile Excel exports</div>
                  </div>
                  <div style={{ padding: '16px', borderRadius: '14px', backgroundColor: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.28)' }}>
                    <div style={{ fontFamily: mono, fontSize: '10px', color: '#22C55E', fontWeight: 700, marginBottom: '6px' }}>WITH ALYSA MCP</div>
                    <div style={{ fontSize: '24px', fontWeight: 600, color: '#FFFFFF', marginBottom: '4px' }}>&lt; 2 Min</div>
                    <div style={{ fontSize: '12.5px', color: '#A1A1AA' }}>Certified XML + 4 deliverables + 0 DOM errors</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACT 10B: CLOSING KEYNOTE PHILOSOPHY & SIGNATURE */}
      <section
        className="philosophy-stage"
        style={{
          width: '90vw',
          maxWidth: '1020px',
          margin: '0 auto',
          padding: '112px 0 80px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div style={{ fontFamily: mono, fontSize: '11px', letterSpacing: '0.2em', color: '#71717A', textTransform: 'uppercase', marginBottom: '22px' }}>
          OUR ENGINEERING PHILOSOPHY
        </div>

        <h2 style={{ fontSize: 'clamp(30px, 4.4vw, 58px)', fontWeight: 400, letterSpacing: '-0.03em', lineHeight: 1.1, margin: '0 0 28px 0', color: '#FFFFFF' }}>
          Not a replacement. Your exclusive copilot.
        </h2>

        <div className="philosophy-hairline" style={{ width: '180px', height: '1px', backgroundColor: 'rgba(255,255,255,0.22)', marginBottom: '28px' }} />

        <p style={{ fontSize: 'clamp(17px, 1.9vw, 22px)', fontWeight: 300, color: '#A1A1AA', lineHeight: 1.6, maxWidth: '760px', margin: '0 0 40px 0' }}>
          At <strong style={{ color: '#FFFFFF', fontWeight: 500 }}>GLYNNE S.A.S.</strong>, we build AI to amplify engineering teams, not replace them. ALYSA absorbs the repetitive XML and pricebook noise so Servex focuses on judgment, speed, and quality.
        </p>

        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link
            href="/servex-specification"
            style={{
              padding: '15px 30px',
              borderRadius: '999px',
              backgroundColor: '#FFFFFF',
              color: '#050507',
              fontSize: '14px',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Explore Full Technical Specification ↗
          </Link>
          <Link
            href="/AX_chat"
            style={{
              padding: '15px 30px',
              borderRadius: '999px',
              backgroundColor: 'transparent',
              color: '#FFFFFF',
              border: '1px solid rgba(255,255,255,0.2)',
              fontSize: '14px',
              fontWeight: 500,
              textDecoration: 'none',
            }}
          >
            Build Your Enterprise Copilot
          </Link>
        </div>
      </section>
    </div>
  );
}
