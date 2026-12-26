'use client';

import React, { useState } from 'react';
import { FiFilter, FiUserCheck, FiKey, FiFileText, FiTerminal, FiActivity } from 'react-icons/fi';
import { MONO_FONT, useSecurityThemeTokens } from './SecurityThemePrimitives';

const LAYERS = [
  {
    id: '01',
    tag: 'L1 // CONTEXT FIREWALL',
    title: 'Context Minimization',
    summary: 'Strips PII, internal credentials, and unrelated schemas before prompt assembly.',
    rule: 'policy.context.scrub(payload, { allowlistOnly: true, maskSecrets: true })',
    icon: <FiFilter size={17} />,
  },
  {
    id: '02',
    tag: 'L2 // FEDERATED IDENTITY',
    title: 'Identity & Domain SSO',
    summary: 'Validates collaborator domain tokens (@servex-us.com / corporate IdP) and session JWTs.',
    rule: 'auth.sso.verify({ tenantIsolation: "strict", expireSeconds: 3600 })',
    icon: <FiUserCheck size={17} />,
  },
  {
    id: '03',
    tag: 'L3 // LEAST PRIVILEGE',
    title: 'System Access Scopes',
    summary: 'Restricts which ERP endpoints, SQL tables, or XML trees a specific agent can touch.',
    rule: 'acl.agentScope("catalog-compiler").allow(["XML.parse", "Matrix.diff"]).deny(["DB.drop"])',
    icon: <FiKey size={17} />,
  },
  {
    id: '04',
    tag: 'L4 // POLICY ENGINE',
    title: 'Hard-Coded Business Rules',
    summary: 'Enforces deterministic bounds (0 negative prices, variance brackets, schema integrity).',
    rule: 'heuristics.enforce({ allowNegativePrices: false, maxAutoDeltaPct: 8.0 })',
    icon: <FiFileText size={17} />,
  },
  {
    id: '05',
    tag: 'L5 // TOOL SANDBOX',
    title: 'Controlled Tool Invocation',
    summary: 'Models emit typed JSON tool intents; deterministic software validates & executes them.',
    rule: 'mcp.toolCall("injectXML", { requireHumanPreAudit: true, dryRunFirst: true })',
    icon: <FiTerminal size={17} />,
  },
  {
    id: '06',
    tag: 'L6 // AUDIT LEDGER',
    title: 'Cryptographic Traceability',
    summary: 'Signs every execution snapshot with UTC timestamp, operator ID, and SHA-256 fingerprint.',
    rule: 'audit.commit({ hash: "sha256", retainDiffLog: "csv+pdf", immutable: true })',
    icon: <FiActivity size={17} />,
  },
];

export default function SecurityFilter() {
  const [selectedId, setSelectedId] = useState('01');
  const { textColor, subtextColor, borderLine, borderStrong, cardBg, surfaceElevated, terminalBg } =
    useSecurityThemeTokens();

  const activeLayer = LAYERS.find((l) => l.id === selectedId) ?? LAYERS[0];

  return (
    <section
      id="security-control-plane"
      className="security-section-pad"
      style={{
        width: '100%',
        boxSizing: 'border-box',
        padding: '5rem clamp(20px, 4.5vw, 64px)',
        borderBottom: `1px solid ${borderLine}`,
        position: 'relative',
        zIndex: 10,
      }}
    >
      <style>{`
        .security-layers-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1rem;
        }
        @media (max-width: 960px) {
          .security-layers-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 620px) {
          .security-layers-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
        <div style={{ maxWidth: '780px', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: '10.5px',
              fontWeight: 700,
              letterSpacing: '0.14em',
              color: subtextColor,
              textTransform: 'uppercase',
            }}
          >
            01 // SIX-LAYER DETERMINISTIC CONTROL PLANE
          </span>
          <h2
            style={{
              margin: 0,
              fontSize: 'clamp(24px, 3.2vw, 38px)',
              fontWeight: 500,
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
              color: textColor,
            }}
          >
            Every autonomous request passes six deterministic security gates.
          </h2>
          <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.6, fontWeight: 300, color: subtextColor }}>
            Select any layer below to inspect how GLYNNE HARNESS isolates context, verifies identity, enforces policy, and logs cryptographic proof before touching production data.
          </p>
        </div>

        {/* 6-Layer Interactive Grid */}
        <div className="security-layers-grid">
          {LAYERS.map((layer) => {
            const isSelected = layer.id === selectedId;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setSelectedId(layer.id)}
                style={{
                  textAlign: 'left',
                  cursor: 'pointer',
                  padding: '22px',
                  borderRadius: '12px',
                  border: `1px solid ${isSelected ? borderStrong : borderLine}`,
                  backgroundColor: isSelected ? surfaceElevated : cardBg,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  transition: 'border-color 0.2s ease, background-color 0.2s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: textColor }}>
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: '10px',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      color: isSelected ? textColor : subtextColor,
                    }}
                  >
                    {layer.tag}
                  </span>
                  <span style={{ opacity: isSelected ? 1 : 0.7 }}>{layer.icon}</span>
                </div>
                <div style={{ fontSize: '16px', fontWeight: 600, color: textColor }}>{layer.title}</div>
                <div style={{ fontSize: '13px', lineHeight: 1.55, color: subtextColor, fontWeight: 300 }}>
                  {layer.summary}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Layer Policy Inspector */}
        <div
          style={{
            borderRadius: '12px',
            border: `1px solid ${borderStrong}`,
            backgroundColor: terminalBg,
            color: '#f4f4f5',
            padding: '18px 22px',
            fontFamily: MONO_FONT,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '14px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontSize: '10px', color: '#a1a1aa', letterSpacing: '0.1em' }}>
              ENFORCED GUARDRAIL // {activeLayer.tag}
            </span>
            <code style={{ fontSize: '12.5px', color: '#ffffff' }}>{activeLayer.rule}</code>
          </div>
          <span
            style={{
              fontSize: '10px',
              fontWeight: 700,
              padding: '5px 10px',
              borderRadius: '999px',
              border: '1px solid rgba(34, 197, 94, 0.45)',
              color: '#4ade80',
              backgroundColor: 'rgba(34, 197, 94, 0.1)',
            }}
          >
            ENFORCEMENT: ACTIVE
          </span>
        </div>
      </div>
    </section>
  );
}
