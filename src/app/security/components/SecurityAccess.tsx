'use client';

import React, { useState } from 'react';
import { FiAlertTriangle, FiCheck, FiX, FiShield } from 'react-icons/fi';
import { MONO_FONT, useSecurityThemeTokens } from './SecurityThemePrimitives';

const AGENT_PROFILES = [
  {
    id: 'servex-cet',
    label: 'Servex CET Compiler',
    domain: '@servex-us.com · Microsoft SSO',
    perms: [
      { scope: 'OFDA XML TREE', allow: ['Read Schema', 'Index SKUs'], deny: ['Alter .cmsym / Namespaces'] },
      { scope: 'PRICE MATRIX', allow: ['Compare Diffs', 'Generate Audit CSV/PDF'], deny: ['Bypass Negative Check'] },
      { scope: 'PRODUCTION XML', allow: ['Dry-Run Pre-Audit'], deny: ['Silent Overwrite Without Sign-Off'] },
      { scope: 'AUTH TENANT', allow: ['Scoped Corporate SSO'], deny: ['Cross-Tenant Access'] },
    ],
    gatePrompt: 'injectXML("DWD.XML", { cells: 108 })',
    gateRule: 'PRE-AUDIT MODAL -> Explicit Human Approval Required',
  },
  {
    id: 'finance-op',
    label: 'Finance Operator',
    domain: 'corp-finance · OAuth2 + MFA',
    perms: [
      { scope: 'DATABASE', allow: ['Read Ledger'], deny: ['Raw Write / Drop'] },
      { scope: 'CUSTOMER DATA', allow: ['Read Status'], deny: ['Bulk PII Export'] },
      { scope: 'ERP', allow: ['Query PO', 'Draft Invoice'], deny: ['Delete Posted Entry'] },
      { scope: 'TREASURY', allow: ['Verify Balance'], deny: ['Execute Wire Transfer'] },
    ],
    gatePrompt: 'ERP.issueRefund({ amountUsd: 5000 })',
    gateRule: 'THRESHOLD > $1,000 -> Dual Human Sign-Off Required',
  },
  {
    id: 'local-offline',
    label: 'Offline Air-Gap Agent',
    domain: 'Local Workstation · Zero Outbound Net',
    perms: [
      { scope: 'LOCAL FILESYSTEM', allow: ['Read Workspace Sandbox'], deny: ['Escape Root Path'] },
      { scope: 'NETWORK EGRESS', allow: ['127.0.0.1 Inference Only'], deny: ['External Telemetry / Cloud API'] },
      { scope: 'HARDWARE RAM/VRAM', allow: ['<= 30% Memory Guard'], deny: ['Unbounded OOM Allocation'] },
      { scope: 'CODE SANDBOX', allow: ['Read-Only Inspect'], deny: ['Privilege Escalation'] },
    ],
    gatePrompt: 'sandbox.exec("rm -rf /outside_workspace")',
    gateRule: 'SANDBOX BOUNDARY -> Automatically Denied at Kernel Layer',
  },
];

export default function SecurityAccess() {
  const [activeProfileId, setActiveProfileId] = useState('servex-cet');
  const { textColor, subtextColor, borderLine, borderStrong, cardBg, surfaceElevated, terminalBg, accentBg, accentFg } =
    useSecurityThemeTokens();

  const profile = AGENT_PROFILES.find((p) => p.id === activeProfileId) ?? AGENT_PROFILES[0];

  return (
    <section
      id="security-access"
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
        .sec-access-layout {
          display: grid;
          grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.15fr);
          gap: 2.5rem;
          align-items: start;
        }
        .sec-perms-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }
        @media (max-width: 960px) {
          .sec-access-layout {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 600px) {
          .sec-perms-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
        <div className="sec-access-layout">
          {/* Left: Explanation + Profile Switcher */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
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
              03 // LEAST-PRIVILEGE &amp; HUMAN-IN-THE-LOOP GATING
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
              Every agent receives only the exact capabilities its role requires.
            </h2>
            <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.65, fontWeight: 300, color: subtextColor }}>
              A catalog compiler never receives unrestricted SQL write credentials. A support advisor cannot modify billing thresholds. High-impact mutations pause at a mandatory Pre-Audit Modal until an authorized operator approves the cell-by-cell diff.
            </p>

            {/* Agent Selector Tabs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', paddingTop: '6px' }}>
              {AGENT_PROFILES.map((item) => {
                const selected = item.id === activeProfileId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveProfileId(item.id)}
                    style={{
                      cursor: 'pointer',
                      padding: '8px 14px',
                      borderRadius: '999px',
                      border: `1px solid ${selected ? borderStrong : borderLine}`,
                      backgroundColor: selected ? accentBg : cardBg,
                      color: selected ? accentFg : textColor,
                      fontSize: '12px',
                      fontWeight: 600,
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Dual Action Rule Summary */}
            <div
              style={{
                padding: '18px 20px',
                borderRadius: '12px',
                border: `1px solid ${borderLine}`,
                backgroundColor: cardBg,
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: MONO_FONT, fontSize: '10.5px', fontWeight: 700, color: textColor }}>
                <FiShield size={13} /> A DECISION NEVER AUTOMATICALLY BECOMES A MUTATION
              </div>
              <div style={{ fontSize: '13px', color: subtextColor, lineHeight: 1.55 }}>
                Standard read-only queries execute immediately inside scoped sandboxes. Sensitive mutations (catalog XML commits, refunds, permission edits) freeze execution until deterministic validation and human verification both pass.
              </div>
            </div>
          </div>

          {/* Right: Interactive Agent Capability Card */}
          <div
            style={{
              borderRadius: '14px',
              border: `1px solid ${borderStrong}`,
              backgroundColor: cardBg,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                padding: '14px 20px',
                borderBottom: `1px solid ${borderLine}`,
                backgroundColor: surfaceElevated,
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
                fontFamily: MONO_FONT,
              }}
            >
              <div>
                <div style={{ fontSize: '10px', color: subtextColor }}>AGENT PROFILE</div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: textColor }}>{profile.label}</div>
              </div>
              <span
                style={{
                  fontSize: '10px',
                  padding: '4px 9px',
                  borderRadius: '4px',
                  border: `1px solid ${borderLine}`,
                  color: subtextColor,
                }}
              >
                {profile.domain}
              </span>
            </div>

            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="sec-perms-grid">
                {profile.perms.map((perm) => (
                  <div
                    key={perm.scope}
                    style={{
                      padding: '14px',
                      borderRadius: '10px',
                      border: `1px solid ${borderLine}`,
                      backgroundColor: surfaceElevated,
                      fontFamily: MONO_FONT,
                      fontSize: '11.5px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '6px',
                    }}
                  >
                    <div style={{ fontSize: '10px', fontWeight: 700, color: textColor, letterSpacing: '0.07em', marginBottom: '2px' }}>
                      {perm.scope}
                    </div>
                    {perm.allow.map((a) => (
                      <div key={a} style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#22c55e' }}>
                        <FiCheck size={12} /> <span>{a}</span>
                      </div>
                    ))}
                    {perm.deny.map((d) => (
                      <div key={d} style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ef4444' }}>
                        <FiX size={12} /> <span>{d}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              {/* Pre-Audit Gate Simulation */}
              <div
                style={{
                  borderRadius: '10px',
                  backgroundColor: terminalBg,
                  padding: '14px 16px',
                  border: '1px solid rgba(250, 204, 21, 0.35)',
                  fontFamily: MONO_FONT,
                  fontSize: '11px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '7px', color: '#facc15', fontWeight: 700 }}>
                  <FiAlertTriangle size={13} /> INTERCEPTED HIGH-RISK INTENT
                </div>
                <div style={{ color: '#e4e4e7' }}>
                  intent: <code>{profile.gatePrompt}</code>
                </div>
                <div style={{ color: '#a1a1aa' }}>{profile.gateRule}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
