'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const INGEST_STEPS = [
  { tag: 'CLOUD_BACKUP', name: 'Encrypted Cloud Snapshot · WBS.XML (393.24 KB)', ms: '34ms' },
  { tag: 'XML_PARSER', name: 'OFDA 4.0 DOM & Namespace Extraction', ms: '88ms' },
  { tag: 'SKU_INDEXER', name: 'In-Memory SKU & Base Price Indexing (68 SKUs)', ms: '112ms' },
  { tag: 'EXCEL_MAPPER', name: 'Canonical 9-Column Matrix Mapping', ms: '54ms' },
  { tag: 'FINISH_FAMILIES', name: 'Zero-Dollar Finish Families & Surcharge Extraction', ms: '61ms' },
  { tag: 'GRAPH_SYNTH', name: 'SKU → FeatureRef → Option Relational Graph', ms: '68ms' },
  { tag: 'VALIDATOR', name: '100% CET In-Memory Integrity Certification', ms: '22ms' },
];

const MATRIX_ITEMS = [
  { sku: 'HFDR9636230', desc: 'Rhapsody Mobile Storage Cabinet 96×36', list: '$1,420.00', opt: '$45.00', finish: 'FG-OAK' },
  { sku: 'HFDR9630436', desc: 'Rhapsody Modular Credenza 96×30', list: '$1,180.00', opt: '$38.00', finish: 'FG-WAL' },
  { sku: 'WB-ST-4824-FG', desc: 'Science Lab Table 48×24 Fiberglass', list: '$640.00', opt: '$25.00', finish: 'FG-BLK' },
  { sku: 'WB-DK-7230-LN', desc: 'Executive Teaching Desk 72×30 Laminate', list: '$890.00', opt: '$52.00', finish: 'LN-ASH' },
  { sku: 'WB-CH-1820-FG', desc: 'Ergonomic Studio Stool 18×20', list: '$310.00', opt: '$18.00', finish: 'FG-SLV' },
];

const RECONCILE_ITEMS = [
  { sku: 'HFDR9636230', xml: '$1,420.00', vendor: '$1,491.00', delta: '+5.0%', type: 'updated' as const, label: 'MATCHED · UPDATE' },
  { sku: 'HFDR9630436', xml: '$1,180.00', vendor: '$1,239.00', delta: '+5.0%', type: 'updated' as const, label: 'MATCHED · UPDATE' },
  { sku: 'WB-ST-4824-FG', xml: '$640.00', vendor: '$691.20', delta: '+8.0%', type: 'updated' as const, label: 'MATCHED · UPDATE' },
  { sku: 'WB-DK-7230-LN', xml: '$890.00', vendor: '$890.00', delta: '0.0%', type: 'unchanged' as const, label: 'VERIFIED UNCHANGED' },
  { sku: 'WB-CH-1820-FG', xml: '$310.00', vendor: '$334.80', delta: '+8.0%', type: 'updated' as const, label: 'MATCHED · UPDATE' },
];

export default function Act3IngestionAndPricebook() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [matrixQuery, setMatrixQuery] = useState('');
  const [vendorFormat, setVendorFormat] = useState<'PDF' | 'XLSX' | 'CSV'>('PDF');
  const [diffFilter, setDiffFilter] = useState<'all' | 'updated' | 'unchanged'>('all');

  const mono = "'SF Mono', ui-monospace, Menlo, Monaco, Consolas, monospace";

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.act3-reveal').forEach((el) => {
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
        '.ingest-row-anim',
        { opacity: 0, x: -26 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.ingest-console-box', start: 'top 80%', once: true },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const filteredMatrix = MATRIX_ITEMS.filter(
    (item) =>
      item.sku.toLowerCase().includes(matrixQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(matrixQuery.toLowerCase()) ||
      item.finish.toLowerCase().includes(matrixQuery.toLowerCase())
  );

  const filteredDiffs = RECONCILE_ITEMS.filter((d) => (diffFilter === 'all' ? true : d.type === diffFilter));

  return (
    <div ref={rootRef} style={{ width: '100%', backgroundColor: '#050507', color: '#FFFFFF' }}>
      {/* ACT 07: 7-STEP IN-MEMORY XML INGESTION & LIVE MATRIX */}
      <section
        className="act3-reveal"
        style={{
          width: '90vw',
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '88px 0 104px',
          borderTop: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div className="glynne-grid-2" style={{ alignItems: 'start', marginBottom: '56px' }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: '11px', letterSpacing: '0.18em', color: '#22C55E', textTransform: 'uppercase', fontWeight: 600, marginBottom: '14px' }}>
              07 / IN-MEMORY DESTRUCTURING · ZERO EXCEL EXPORTS
            </div>
            <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 48px)', fontWeight: 400, letterSpacing: '-0.03em', lineHeight: 1.1, margin: '0 0 18px 0', color: '#FFFFFF' }}>
              7 deterministic steps in 439ms. Certified 100% CET.
            </h2>
            <p style={{ fontSize: '16px', fontWeight: 300, color: '#A1A1AA', lineHeight: 1.7, margin: '0 0 28px 0' }}>
              Drop your master <code style={{ fontFamily: mono, color: '#FFFFFF' }}>WBS.XML</code> into the chat. Every structural layer—from SKU counts and Excel column mappings to zero-dollar finish families and product trees—is unpacked directly in RAM.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '24px' }}>
              {[
                { val: '68', label: 'INDEXED BASE SKUS' },
                { val: '100%', label: 'CET DATA INTEGRITY' },
                { val: '0', label: 'EXCEL EXPORTS' },
              ].map((m) => (
                <div key={m.label}>
                  <div style={{ fontSize: 'clamp(26px, 2.8vw, 36px)', fontWeight: 500, letterSpacing: '-0.03em', color: '#FFFFFF' }}>{m.val}</div>
                  <div style={{ fontFamily: mono, fontSize: '10px', color: '#71717A', letterSpacing: '0.08em', marginTop: '4px' }}>{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="ingest-console-box"
            style={{
              padding: '24px',
              borderRadius: '22px',
              backgroundColor: '#0B0B10',
              border: '1px solid rgba(255,255,255,0.1)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '12px', marginBottom: '4px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <span style={{ fontFamily: mono, fontSize: '11px', color: '#A1A1AA', fontWeight: 600 }}>WBS.XML · 393.24 KB</span>
              <span style={{ fontFamily: mono, fontSize: '10.5px', color: '#22C55E', fontWeight: 700 }}>7/7 COMPLETED · 439ms</span>
            </div>
            {INGEST_STEPS.map((s) => (
              <div
                key={s.tag}
                className="ingest-row-anim"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  backgroundColor: '#121218',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                  <span style={{ color: '#22C55E', fontFamily: mono, fontWeight: 700, fontSize: '12px' }}>✓</span>
                  <span style={{ fontFamily: mono, fontSize: '10px', color: '#71717A', minWidth: '96px' }}>{s.tag}</span>
                  <span style={{ fontSize: '12.5px', color: '#F4F4F5', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.name}</span>
                </div>
                <span style={{ fontFamily: mono, fontSize: '10.5px', color: '#71717A', flexShrink: 0 }}>{s.ms}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Preview XML in Matrix */}
        <div style={{ padding: '32px', borderRadius: '24px', backgroundColor: '#0D0D12', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px', marginBottom: '22px' }}>
            <div>
              <div style={{ fontFamily: mono, fontSize: '10.5px', color: '#22C55E', fontWeight: 700, letterSpacing: '0.12em', marginBottom: '4px' }}>
                ⊞ PREVIEW XML IN MATRIX · LIVE RAM GRID
              </div>
              <div style={{ fontSize: '20px', fontWeight: 500, color: '#FFFFFF' }}>
                One click loads the entire XML schema into a live searchable data grid.
              </div>
            </div>
            <input
              type="text"
              value={matrixQuery}
              onChange={(e) => setMatrixQuery(e.target.value)}
              placeholder="Filter SKU, description or -FG..."
              style={{
                padding: '10px 16px',
                borderRadius: '999px',
                border: '1px solid rgba(255,255,255,0.14)',
                backgroundColor: '#14141B',
                fontFamily: mono,
                fontSize: '12px',
                color: '#FFFFFF',
                minWidth: '250px',
                outline: 'none',
              }}
            />
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: mono, fontSize: '12px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', color: '#71717A', textAlign: 'left' }}>
                  <th style={{ padding: '10px 12px' }}>SKU</th>
                  <th style={{ padding: '10px 12px' }}>DESCRIPTION</th>
                  <th style={{ padding: '10px 12px' }}>LIST PRICE</th>
                  <th style={{ padding: '10px 12px' }}>OPTION SURCHARGE</th>
                  <th style={{ padding: '10px 12px' }}>FINISH FAMILY</th>
                </tr>
              </thead>
              <tbody>
                {filteredMatrix.map((row) => (
                  <tr key={row.sku} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '13px 12px', fontWeight: 600, color: '#FFFFFF' }}>{row.sku}</td>
                    <td style={{ padding: '13px 12px', color: '#A1A1AA' }}>{row.desc}</td>
                    <td style={{ padding: '13px 12px', color: '#FFFFFF', fontWeight: 500 }}>{row.list}</td>
                    <td style={{ padding: '13px 12px', color: '#E4E4E7' }}>{row.opt}</td>
                    <td style={{ padding: '13px 12px', color: '#22C55E', fontWeight: 600 }}>{row.finish}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ACT 08: AUTOMATED PRICEBOOK RECONCILER & /executeProcess */}
      <section
        className="act3-reveal"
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
          <div className="glynne-grid-2" style={{ alignItems: 'start', marginBottom: '52px' }}>
            <div>
              <div style={{ fontFamily: mono, fontSize: '11px', letterSpacing: '0.18em', color: '#22C55E', textTransform: 'uppercase', fontWeight: 600, marginBottom: '14px' }}>
                08 / CET PRICEBOOK COMPILER &amp; /executeProcess
              </div>
              <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 48px)', fontWeight: 400, letterSpacing: '-0.03em', lineHeight: 1.1, margin: '0 0 18px 0', color: '#FFFFFF' }}>
                Upload vendor price lists exactly as the client sends them—even split across files.
              </h2>
              <p style={{ fontSize: '16px', fontWeight: 300, color: '#A1A1AA', lineHeight: 1.7, margin: '0 0 24px 0' }}>
                Stack multiple complementary addendums in <strong style={{ color: '#FFFFFF', fontWeight: 500 }}>PDF, Excel, or CSV</strong>. ALYSA matches all <strong style={{ color: '#FFFFFF', fontWeight: 500 }}>99 canonical SKUs</strong>, compares all <strong style={{ color: '#FFFFFF', fontWeight: 500 }}>96 discrepancies</strong> cell-by-cell, and certifies a 100% safe catalog before injecting <code style={{ fontFamily: mono, color: '#FFFFFF' }}>DWD.XML</code>.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {(['PDF', 'XLSX', 'CSV'] as const).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setVendorFormat(fmt)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '999px',
                      border: vendorFormat === fmt ? '1px solid #FFFFFF' : '1px solid rgba(255,255,255,0.14)',
                      backgroundColor: vendorFormat === fmt ? '#FFFFFF' : '#121218',
                      color: vendorFormat === fmt ? '#050507' : '#A1A1AA',
                      fontFamily: mono,
                      fontSize: '11px',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    .{fmt} COMPILER
                  </button>
                ))}
              </div>
            </div>

            <div style={{ padding: '28px', borderRadius: '22px', backgroundColor: '#111116', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span style={{ fontFamily: mono, fontSize: '12px', fontWeight: 700, color: '#FFFFFF' }}>CET Pricebook Compiler &amp; Matcher</span>
                <span style={{ fontFamily: mono, fontSize: '10.5px', color: '#71717A' }}>Base XML: 99 SKUs</span>
              </div>
              <div style={{ padding: '22px', borderRadius: '16px', border: '1px dashed rgba(34,197,94,0.45)', backgroundColor: 'rgba(34,197,94,0.06)', marginBottom: '18px' }}>
                <div style={{ fontFamily: mono, fontSize: '11px', fontWeight: 700, color: '#22C55E', marginBottom: '6px' }}>
                  {vendorFormat === 'PDF' && 'SPATIAL MULTI-PAGE PDF TABLE EXTRACTION'}
                  {vendorFormat === 'XLSX' && 'MULTI-SHEET EXCEL & % SURCHARGE UNPIVOTING'}
                  {vendorFormat === 'CSV' && 'ADDENDUM CSV SCHEMA RECONCILIATION'}
                </div>
                <p style={{ fontSize: '13.5px', color: '#D4D4D8', lineHeight: 1.55, margin: 0 }}>
                  XML-guided expansion converts raw manufacturer files into a Canonical Matrix and executes a 6-view CET audit.
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {['DWD.XML', 'DWG.XML', 'DWS.XML', 'DWT.XML', 'DWW.XML', 'DWX.XML'].map((f) => (
                  <span key={f} style={{ fontFamily: mono, fontSize: '10.5px', padding: '5px 10px', borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: '#D4D4D8' }}>
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div style={{ padding: '30px', borderRadius: '24px', backgroundColor: 'rgba(9, 18, 13, 0.72)', border: '1px solid rgba(34,197,94,0.28)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px', marginBottom: '22px' }}>
              <div>
                <div style={{ fontFamily: mono, fontSize: '11px', fontWeight: 700, color: '#22C55E', marginBottom: '4px' }}>
                  COMMAND: /executeProcess · 96 DISCREPANCIES COMPARED CELL-BY-CELL
                </div>
                <div style={{ fontSize: '19px', fontWeight: 500, color: '#FFFFFF' }}>
                  Heuristic Integrity Audit Passed (100% Safe) — Ready to Inject DWD.XML
                </div>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                {(['all', 'updated', 'unchanged'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setDiffFilter(tab)}
                    style={{
                      padding: '6px 14px',
                      borderRadius: '999px',
                      border: diffFilter === tab ? '1px solid #22C55E' : '1px solid rgba(255,255,255,0.12)',
                      backgroundColor: diffFilter === tab ? 'rgba(34,197,94,0.16)' : 'rgba(255,255,255,0.04)',
                      color: diffFilter === tab ? '#FFFFFF' : '#A1A1AA',
                      fontFamily: mono,
                      fontSize: '11px',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                    }}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: mono, fontSize: '12px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', color: '#A1A1AA', textAlign: 'left' }}>
                    <th style={{ padding: '10px 12px' }}>SKU</th>
                    <th style={{ padding: '10px 12px' }}>BASE XML</th>
                    <th style={{ padding: '10px 12px' }}>VENDOR LIST</th>
                    <th style={{ padding: '10px 12px' }}>DELTA</th>
                    <th style={{ padding: '10px 12px' }}>AUDIT STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDiffs.map((d) => (
                    <tr key={d.sku} style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                      <td style={{ padding: '13px 12px', fontWeight: 600, color: '#FFFFFF' }}>{d.sku}</td>
                      <td style={{ padding: '13px 12px', color: '#A1A1AA' }}>{d.xml}</td>
                      <td style={{ padding: '13px 12px', color: '#22C55E', fontWeight: 600 }}>{d.vendor}</td>
                      <td style={{ padding: '13px 12px', color: '#E4E4E7' }}>{d.delta}</td>
                      <td style={{ padding: '13px 12px', color: d.type === 'updated' ? '#22C55E' : '#A1A1AA', fontWeight: 600 }}>{d.label}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
