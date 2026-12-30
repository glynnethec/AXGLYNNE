'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Topography from '../servex_alysa_video/effects/Topography';

gsap.registerPlugin(ScrollTrigger);

const ORBIT_NODES = [
  { tag: 'CET', label: 'CET Extensions', metric: '+45', angle: -90 },
  { tag: 'XML', label: 'OFDA XML', metric: '100%', angle: -18 },
  { tag: 'BIM', label: 'Revit & CAD', metric: '3D', angle: 54 },
  { tag: 'SPEC', label: 'Specification', metric: '20+ YRS', angle: 126 },
  { tag: 'TECH', label: 'Automation', metric: 'NEXT', angle: 198 },
];

const CREDENTIALS = [
  {
    num: '+20',
    unit: 'YEARS',
    label: 'Design & specification DNA',
    detail: 'Empowering manufacturers and dealers since 2004 with top-tier brand standards.',
  },
  {
    num: '+45',
    unit: 'CET',
    label: 'Official Configura partner',
    detail: 'Extensions and libraries published on the Marketplace for office and K-12.',
  },
  {
    num: '360°',
    unit: 'BIM · XML',
    label: 'Cross-platform ecosystem',
    detail: 'CET Designer, Revit, SketchUp, OFDA XML, and 3D visualization under one roof.',
  },
];

const FLOW_STAGES = [
  {
    num: '01',
    title: 'Manufacturers',
    sub: 'Price books, 3D models & finishes',
    detail: 'Deliver product lines, list pricing, and updates every quarter.',
  },
  {
    num: '02',
    title: 'Servex · CET Partner',
    sub: 'Engineering, validation & maintenance',
    detail: 'Builds and maintains 45+ extensions, CIL libraries, and quoting rules.',
  },
  {
    num: '03',
    title: 'Configura Marketplace',
    sub: 'Thousands of designers & dealers',
    detail: 'Design spaces in 3D and quote every piece to the cent inside CET.',
  },
];

const XML_TOUR_LINES = [
  { num: '01', code: '<Catalog xmlns="http://www.ofda.org/xml/4.0" code="WBS">', note: 'OFDA 4.0 namespace & root catalog schema.' },
  { num: '02', code: '  <Manufacturer code="WBS" name="WB Manufacturing" />', note: 'Manufacturer identity binding for Configura Marketplace.' },
  { num: '03', code: '  <Product sku="HFDR9636230" status="Active">', note: 'Base SKU node — one of 68+ parametric product models.' },
  { num: '04', code: '    <Description>Rhapsody Mobile Storage Cabinet</Description>', note: 'Commercial specification title shown in CET quotes.' },
  { num: '05', code: '    <Price list="1420.00" currency="USD" />', note: 'Primary List Price node targeted by deterministic updates.' },
  { num: '06', code: '    <FeatureRef refId="FEAT_FINISH_LAM" required="true" />', note: 'Critical cross-reference: one broken ref derails the entire build.' },
  { num: '07', code: '    <Option code="FG-OAK" surcharge="45.00" />', note: 'Finish family option & active surcharge multiplier.' },
  { num: '08', code: '  </Product>', note: 'Strict XML DOM closure required by CET Designer compiler.' },
  { num: '09', code: '</Catalog>', note: 'Validated end of catalog tree — 0 DOM errors allowed.' },
];

const DB3_ROWS = [
  { sku: 'HFDR9636230', db: 'cat_options_v4.db3', col: 'OptionPrice', val: '$45.00', risk: 'Row-by-row edit' },
  { sku: 'HFDR9630436', db: 'cat_pricing_24.db3', col: 'ListPrice', val: '$1,180.00', risk: 'Manual table filter' },
  { sku: 'WB-ST-4824-FG', db: 'cat_features.db3', col: 'Surcharge', val: '$62.50', risk: 'Cross-ref break risk' },
  { sku: 'WB-DK-7230-LN', db: 'cat_models.db3', col: 'BaseMSRP', val: '$890.00', risk: 'Late-night typo risk' },
];

export default function Act1OriginsAndEvolution() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeXmlIdx, setActiveXmlIdx] = useState(5);

  const mono = "'SF Mono', ui-monospace, Menlo, Monaco, Consolas, monospace";

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.orbit-ring-outer', {
        rotation: 360,
        transformOrigin: '50% 50%',
        duration: 46,
        repeat: -1,
        ease: 'none',
      });
      gsap.to('.orbit-ring-inner', {
        rotation: -360,
        transformOrigin: '50% 50%',
        duration: 34,
        repeat: -1,
        ease: 'none',
      });

      gsap.fromTo(
        '.orbit-node-pill',
        { opacity: 0, scale: 0.72 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: '.act1-orbital-stage',
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>('.act1-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 42 },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });

      const pivotTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.identity-pivot-stage',
          start: 'top 72%',
          end: 'bottom 55%',
          scrub: 0.8,
        },
      });
      pivotTl
        .fromTo('.pivot-strike-line', { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left center', duration: 1 }, 0)
        .to('.pivot-old-label', { opacity: 0.28, duration: 1 }, 0)
        .fromTo('.pivot-new-label', { opacity: 0.15, y: 24, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 1 }, 0.35)
        .fromTo('.pivot-underline', { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left center', duration: 0.9 }, 0.65);

      gsap.fromTo(
        '.converge-path',
        { strokeDashoffset: 320 },
        {
          strokeDashoffset: 0,
          duration: 1.4,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.configura-converge-stage',
            start: 'top 76%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.scale-pressure-fill',
        { scaleX: 0 },
        {
          scaleX: 1,
          transformOrigin: 'left center',
          duration: 1.2,
          stagger: 0.18,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.scale-wall-stage',
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.until-today-headline',
        { opacity: 0.15, scale: 0.88, letterSpacing: '0.06em' },
        {
          opacity: 1,
          scale: 1,
          letterSpacing: '-0.04em',
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.until-today-stage',
            start: 'top 80%',
            end: 'center center',
            scrub: 0.9,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} style={{ width: '100%', backgroundColor: '#050507', color: '#FFFFFF' }}>
      {/* ACT 01: ORBITAL SERVEX ECOSYSTEM */}
      <section
        className="act1-orbital-stage"
        style={{
          position: 'relative',
          width: '100vw',
          marginLeft: 'calc(50% - 50vw)',
          marginRight: 'calc(50% - 50vw)',
          minHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '96px 5vw 80px',
          overflow: 'hidden',
          backgroundColor: '#050507',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, opacity: 0.28, pointerEvents: 'none' }}>
          <Topography
            lightMode={false}
            color="#52525B"
            lineCount={16}
            lineWidth={1.1}
            elevation={1}
            foreground={0.2}
            tilt={90}
            speed={0}
            direction="right"
            morph={0}
            glow={0}
            depthOfField={0}
            fog={0.44}
            mouseInteraction={false}
            intro={false}
            scale={0.72}
            opacity={0.34}
            markers="plus"
            style={{ width: '100%', height: '100%' }}
          />
        </div>

        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse 68% 68% at 50% 50%, rgba(255,255,255,0.04) 0%, rgba(5,5,7,0.62) 64%, rgba(5,5,7,0.96) 100%)',
            pointerEvents: 'none',
          }}
        />

        <div style={{ position: 'relative', zIndex: 4, textAlign: 'center', marginBottom: '36px' }}>
          <div style={{ fontFamily: mono, fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#A1A1AA', marginBottom: '14px', fontWeight: 600 }}>
            SERVEX US × GLYNNE S.A.S. · ENTERPRISE AI CASE STUDY
          </div>
          <h1 style={{ fontSize: 'clamp(34px, 4.8vw, 68px)', fontWeight: 400, letterSpacing: '-0.035em', lineHeight: 1.04, margin: '0 auto', maxWidth: '980px', color: '#FFFFFF' }}>
            Contract furniture precision engineering—rebuilt as an autonomous AI workflow.
          </h1>
        </div>

        {/* Orbital Visual Canvas */}
        <div
          className="servex-orbital-wrapper"
          style={{
            position: 'relative',
            zIndex: 4,
            width: 'min(860px, 92vw)',
            height: '440px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '8px 0 36px',
          }}
        >
          <svg
            viewBox="0 0 860 440"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible', pointerEvents: 'none' }}
          >
            <circle
              className="orbit-ring-outer"
              cx="430"
              cy="220"
              r="195"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.2"
              strokeDasharray="7 8"
              opacity="0.22"
            />
            <circle
              className="orbit-ring-inner"
              cx="430"
              cy="220"
              r="142"
              fill="none"
              stroke="#A1A1AA"
              strokeWidth="1"
              strokeDasharray="140 50 90 40"
              opacity="0.28"
            />
          </svg>

          <div
            style={{
              position: 'relative',
              zIndex: 5,
              padding: '24px 36px',
              borderRadius: '999px',
              backgroundColor: 'rgba(17,17,22,0.88)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.12)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
            }}
          >
            <img src="/servex_logo.svg" alt="SERVEX" style={{ height: 'clamp(28px, 3.4vw, 42px)', display: 'block', filter: 'invert(1) brightness(1.08)' }} />
          </div>

          {ORBIT_NODES.map((node) => {
            const rad = (node.angle * Math.PI) / 180;
            const rx = 310;
            const ry = 165;
            const leftPct = 50 + (Math.cos(rad) * rx) / 8.6;
            const topPct = 50 + (Math.sin(rad) * ry) / 4.4;
            return (
              <div
                key={node.tag}
                className="orbit-node-pill"
                style={{
                  position: 'absolute',
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  transform: 'translate(-50%, -50%)',
                  zIndex: 6,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 16px',
                  borderRadius: '999px',
                  backgroundColor: 'rgba(17,17,22,0.92)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  boxShadow: '0 12px 32px rgba(0,0,0,0.45)',
                  whiteSpace: 'nowrap',
                }}
              >
                <span style={{ fontFamily: mono, fontSize: '10px', fontWeight: 700, padding: '3px 7px', borderRadius: '999px', backgroundColor: '#FFFFFF', color: '#050507' }}>
                  {node.tag}
                </span>
                <span style={{ fontSize: '13px', fontWeight: 500, color: '#FFFFFF' }}>{node.label}</span>
                <span style={{ fontFamily: mono, fontSize: '11px', fontWeight: 600, color: '#22C55E' }}>{node.metric}</span>
              </div>
            );
          })}
        </div>

        <div style={{ position: 'relative', zIndex: 4, display: 'flex', gap: '14px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link
            href="/servex-specification"
            style={{
              padding: '14px 28px',
              borderRadius: '999px',
              backgroundColor: '#FFFFFF',
              color: '#050507',
              fontSize: '14px',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Technical Specification ↗
          </Link>
          <Link
            href="/AX_chat"
            style={{
              padding: '14px 28px',
              borderRadius: '999px',
              backgroundColor: 'transparent',
              color: '#FFFFFF',
              border: '1px solid rgba(255,255,255,0.18)',
              fontSize: '14px',
              fontWeight: 500,
              textDecoration: 'none',
            }}
          >
            Talk to GLYNNE Engineering
          </Link>
        </div>
      </section>

      {/* ACT 02: EVOLUTION SINCE 2004 & IDENTITY PIVOT */}
      <section
        style={{
          width: '90vw',
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '112px 0 96px',
        }}
      >
        <div className="act1-reveal" style={{ marginBottom: '104px' }}>
          <div style={{ fontFamily: mono, fontSize: '11px', letterSpacing: '0.18em', color: '#A1A1AA', textTransform: 'uppercase', marginBottom: '18px' }}>
            01 / LEADERSHIP SINCE 2004
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 52px)', fontWeight: 400, letterSpacing: '-0.03em', lineHeight: 1.1, maxWidth: '880px', margin: '0 0 56px 0', color: '#FFFFFF' }}>
            World-class design isn&apos;t enough if catalog operations still rely on slow tools.
          </h2>

          <div className="glynne-grid-3" style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '40px' }}>
            {CREDENTIALS.map((c) => (
              <div key={c.label} style={{ paddingRight: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginBottom: '10px' }}>
                  <span style={{ fontSize: 'clamp(40px, 4.5vw, 60px)', fontWeight: 400, letterSpacing: '-0.04em', lineHeight: 1, color: '#FFFFFF' }}>
                    {c.num}
                  </span>
                  <span style={{ fontFamily: mono, fontSize: '11px', fontWeight: 600, color: '#22C55E', letterSpacing: '0.12em' }}>
                    {c.unit}
                  </span>
                </div>
                <div style={{ fontSize: '17px', fontWeight: 500, color: '#FFFFFF', marginBottom: '6px' }}>{c.label}</div>
                <p style={{ fontSize: '14.5px', fontWeight: 300, color: '#A1A1AA', lineHeight: 1.6, margin: 0 }}>{c.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scrubbed Strikethrough Identity Pivot */}
        <div
          className="identity-pivot-stage"
          style={{
            padding: '84px 0',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            textAlign: 'center',
          }}
        >
          <div style={{ fontFamily: mono, fontSize: '11px', letterSpacing: '0.18em', color: '#A1A1AA', textTransform: 'uppercase', marginBottom: '28px' }}>
            TRANSCENDING THE CATEGORY
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
            <div
              className="pivot-old-label"
              style={{
                position: 'relative',
                display: 'inline-block',
                fontSize: 'clamp(30px, 4.4vw, 62px)',
                fontWeight: 300,
                letterSpacing: '-0.03em',
                color: '#FFFFFF',
              }}
            >
              Design &amp; Specification Firm
              <span
                className="pivot-strike-line"
                style={{
                  position: 'absolute',
                  left: '-4%',
                  right: '-4%',
                  top: '52%',
                  height: '3px',
                  backgroundColor: '#FFFFFF',
                }}
              />
            </div>

            <div className="pivot-new-label" style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ fontSize: 'clamp(36px, 5.4vw, 76px)', fontWeight: 500, letterSpacing: '-0.035em', lineHeight: 1.05, color: '#FFFFFF' }}>
                AI Technology Company
              </span>
              <span
                className="pivot-underline"
                style={{
                  width: '100%',
                  height: '3px',
                  marginTop: '10px',
                  backgroundColor: '#22C55E',
                  borderRadius: '999px',
                }}
              />
            </div>
          </div>

          <p style={{ fontSize: 'clamp(16px, 1.7vw, 20px)', fontWeight: 300, color: '#A1A1AA', maxWidth: '680px', margin: '32px auto 0', lineHeight: 1.6 }}>
            Dedicated AI engineering built specifically for how Servex operates—changing the rules of the contract furniture industry.
          </p>
        </div>
      </section>

      {/* ACT 03: CONFIGURA BRIDGE -> ONE SINGLE FILE (WBS.XML OFDA 4.0) */}
      <section
        className="configura-converge-stage"
        style={{
          width: '90vw',
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '48px 0 112px',
        }}
      >
        <div className="act1-reveal" style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div style={{ fontFamily: mono, fontSize: '11px', letterSpacing: '0.18em', color: '#A1A1AA', textTransform: 'uppercase', marginBottom: '20px' }}>
            02 / OFFICIAL DEVELOPMENT PARTNER · SINCE 2016
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '24px' }}>
            <img src="/servex_logo.svg" alt="Servex" style={{ height: '28px', filter: 'invert(1) brightness(1.08)' }} />
            <span style={{ fontFamily: mono, fontSize: '14px', color: '#71717A' }}>×</span>
            <img src="/configura_logo.svg" alt="Configura" style={{ height: '26px', filter: 'invert(1) brightness(1.08)' }} />
            <span style={{ fontFamily: mono, fontSize: '14px', color: '#71717A' }}>×</span>
            <img src="/cet_logo.svg" alt="CET Designer" style={{ height: '26px', filter: 'invert(1) brightness(1.08)' }} />
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 50px)', fontWeight: 400, letterSpacing: '-0.03em', lineHeight: 1.1, maxWidth: '860px', margin: '0 auto', color: '#FFFFFF' }}>
            Everything your team builds converges on one critical asset.
          </h2>
        </div>

        <div className="glynne-grid-3 act1-reveal" style={{ marginBottom: '12px' }}>
          {FLOW_STAGES.map((stage) => (
            <div key={stage.num} style={{ borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '24px' }}>
              <div style={{ fontFamily: mono, fontSize: '11px', color: '#22C55E', fontWeight: 600, marginBottom: '8px' }}>STAGE {stage.num}</div>
              <div style={{ fontSize: '21px', fontWeight: 500, color: '#FFFFFF', marginBottom: '4px' }}>{stage.title}</div>
              <div style={{ fontFamily: mono, fontSize: '11px', color: '#71717A', marginBottom: '10px' }}>{stage.sub}</div>
              <p style={{ fontSize: '14px', fontWeight: 300, color: '#A1A1AA', lineHeight: 1.6, margin: 0 }}>{stage.detail}</p>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '12px 0 40px' }}>
          <svg viewBox="0 0 900 90" style={{ width: 'min(900px, 100%)', height: '84px', overflow: 'visible' }}>
            <path className="converge-path" d="M 150 4 C 150 56, 450 36, 450 84" fill="none" stroke="#FFFFFF" strokeWidth="1.4" strokeDasharray="320" opacity="0.3" />
            <path className="converge-path" d="M 450 4 L 450 84" fill="none" stroke="#22C55E" strokeWidth="1.8" strokeDasharray="320" />
            <path className="converge-path" d="M 750 4 C 750 56, 450 36, 450 84" fill="none" stroke="#FFFFFF" strokeWidth="1.4" strokeDasharray="320" opacity="0.3" />
          </svg>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', padding: '12px 24px', borderRadius: '999px', backgroundColor: '#111116', border: '1px solid rgba(255,255,255,0.16)', color: '#FFFFFF', fontFamily: mono, fontSize: '12px', letterSpacing: '0.08em' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#22C55E' }} />
            SINGLE SOURCE OF TRUTH · WBS.XML (OFDA 4.0)
          </div>
        </div>

        {/* Interactive OFDA XML Structural Inspector */}
        <div
          className="act1-reveal"
          style={{
            borderRadius: '24px',
            backgroundColor: '#0B0B10',
            border: '1px solid rgba(255,255,255,0.1)',
            padding: '28px 32px',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '20px', paddingBottom: '14px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <div>
              <div style={{ fontFamily: mono, fontSize: '11px', color: '#A1A1AA', letterSpacing: '0.1em' }}>LIVE STRUCTURAL TOUR · WBS.XML</div>
              <div style={{ fontSize: '18px', fontWeight: 500, color: '#FFFFFF' }}>Thousands of nested tags where nothing can afford to break.</div>
            </div>
            <span style={{ fontFamily: mono, fontSize: '10.5px', color: '#22C55E', backgroundColor: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', padding: '5px 12px', borderRadius: '999px', fontWeight: 600 }}>
              CLICK ANY XML LINE TO INSPECT
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', fontFamily: mono, fontSize: '12.5px' }}>
            {XML_TOUR_LINES.map((line, i) => {
              const selected = i === activeXmlIdx;
              return (
                <button
                  key={line.num}
                  type="button"
                  onClick={() => setActiveXmlIdx(i)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    textAlign: 'left',
                    padding: '9px 12px',
                    borderRadius: '10px',
                    border: 'none',
                    cursor: 'pointer',
                    backgroundColor: selected ? 'rgba(255,255,255,0.08)' : 'transparent',
                    color: selected ? '#FFFFFF' : '#71717A',
                    fontWeight: selected ? 600 : 400,
                    transition: 'all 0.18s ease',
                  }}
                >
                  <span style={{ color: '#52525B', minWidth: '22px' }}>{line.num}</span>
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{line.code}</span>
                </button>
              );
            })}
          </div>

          <div style={{ marginTop: '18px', padding: '14px 18px', borderRadius: '12px', backgroundColor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderLeft: '3px solid #22C55E', fontFamily: mono, fontSize: '12px', color: '#D4D4D8' }}>
            <strong style={{ color: '#FFFFFF' }}>Inspector Note:</strong> {XML_TOUR_LINES[activeXmlIdx]?.note}
          </div>
        </div>
      </section>

      {/* ACT 04: LEGACY .DB3 PAIN, SCALE WALL & "UNTIL TODAY." */}
      <section
        className="scale-wall-stage"
        style={{
          width: '100vw',
          marginLeft: 'calc(50% - 50vw)',
          marginRight: 'calc(50% - 50vw)',
          backgroundColor: '#0A0A0E',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          padding: '104px 5vw',
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div className="act1-reveal" style={{ maxWidth: '820px', marginBottom: '56px' }}>
            <div style={{ fontFamily: mono, fontSize: '11px', letterSpacing: '0.18em', color: '#EF4444', textTransform: 'uppercase', marginBottom: '14px', fontWeight: 600 }}>
              03 / THE LEGACY BOTTLENECK &amp; SCALE WALL
            </div>
            <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 50px)', fontWeight: 400, letterSpacing: '-0.03em', lineHeight: 1.1, margin: '0 0 18px 0', color: '#FFFFFF' }}>
              For one small catalog, manual work survives. When multiple launches land together, it hits a wall.
            </h2>
            <p style={{ fontSize: '16px', fontWeight: 300, color: '#A1A1AA', lineHeight: 1.7, margin: 0 }}>
              CET Designer and Catalogue Creator build the foundation, but opening heavy <code style={{ fontFamily: mono, color: '#E4E4E7' }}>.db3</code> databases, filtering tables, and editing features row by row consumes weeks—where one late-night typo breaks production.
            </p>
          </div>

          <div className="glynne-grid-2-equal" style={{ gap: '48px', alignItems: 'start' }}>
            <div>
              <div style={{ fontFamily: mono, fontSize: '11px', color: '#71717A', letterSpacing: '0.12em', marginBottom: '16px' }}>
                LEGACY .DB3 MANUAL FRICTION
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {DB3_ROWS.map((r) => (
                  <div
                    key={r.sku}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1.1fr 1.1fr 0.7fr 1fr',
                      gap: '10px',
                      alignItems: 'center',
                      padding: '14px 16px',
                      borderRadius: '14px',
                      backgroundColor: '#111116',
                      border: '1px solid rgba(255,255,255,0.08)',
                      fontFamily: mono,
                      fontSize: '11.5px',
                    }}
                  >
                    <span style={{ fontWeight: 600, color: '#FFFFFF' }}>{r.sku}</span>
                    <span style={{ color: '#71717A', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.db}</span>
                    <span style={{ color: '#E4E4E7' }}>{r.val}</span>
                    <span style={{ color: '#EF4444', textAlign: 'right', fontWeight: 600 }}>{r.risk}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontFamily: mono, fontSize: '11px', color: '#71717A', letterSpacing: '0.12em', marginBottom: '16px' }}>
                THE INDUSTRY SCALE RACE
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '28px', borderRadius: '20px', backgroundColor: '#111116', border: '1px solid rgba(255,255,255,0.08)' }}>
                {[
                  { label: '1 Small Catalog Update', time: '4–6 manual hrs', width: '24%', color: '#71717A' },
                  { label: '3 Concurrent Manufacturer Launches', time: '1 full week', width: '62%', color: '#F59E0B' },
                  { label: 'Full Seasonal Pricebook Surge (68–99+ SKUs)', time: '3+ Weeks · Wall Hit', width: '100%', color: '#EF4444' },
                ].map((bar) => (
                  <div key={bar.label}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: mono, fontSize: '11.5px', marginBottom: '8px' }}>
                      <span style={{ color: '#FFFFFF', fontWeight: 500 }}>{bar.label}</span>
                      <span style={{ color: bar.color, fontWeight: 600 }}>{bar.time}</span>
                    </div>
                    <div style={{ width: '100%', height: '8px', borderRadius: '999px', backgroundColor: 'rgba(255,255,255,0.07)', overflow: 'hidden' }}>
                      <div className="scale-pressure-fill" style={{ width: bar.width, height: '100%', borderRadius: '999px', backgroundColor: bar.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FULL-VIEWPORT PIVOT: "Until today." */}
      <section
        className="until-today-stage"
        style={{
          width: '100vw',
          marginLeft: 'calc(50% - 50vw)',
          marginRight: 'calc(50% - 50vw)',
          minHeight: '54vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#050507',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          padding: '80px 5vw',
          textAlign: 'center',
        }}
      >
        <div style={{ fontFamily: mono, fontSize: '11px', letterSpacing: '0.24em', color: '#71717A', textTransform: 'uppercase', marginBottom: '18px' }}>
          THE INFLECTION POINT
        </div>
        <h2
          className="until-today-headline"
          style={{
            fontSize: 'clamp(52px, 8.5vw, 128px)',
            fontWeight: 400,
            lineHeight: 0.98,
            margin: 0,
            color: '#FFFFFF',
          }}
        >
          Until today.
        </h2>
      </section>
    </div>
  );
}
