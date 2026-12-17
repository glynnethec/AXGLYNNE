'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Header from '@/app/components/Header';
import BackgroundWrapper from '@/components/BackgroundWrapper';
import LinPromptSection from '@/components/LinPromptSection';
import { useTheme } from '@/lib/ThemeContext';
import {
  FiFileText, FiTarget, FiLayers, FiDatabase,
  FiSliders, FiCloud, FiShield
} from 'react-icons/fi';

const SECTIONS = [
  { id: 'intro', title: 'Introduction', icon: <FiFileText /> },
  { id: 'purpose-scope', title: '1. Purpose & Scope', icon: <FiTarget /> },
  { id: 'categories', title: '2. Categories of Technologies', icon: <FiLayers /> },
  { id: 'inventory', title: '3. Inventory of Cookies & Storage', icon: <FiDatabase /> },
  { id: 'consent-management', title: '4. Consent Management & Withdrawal', icon: <FiSliders /> },
  { id: 'third-party', title: '5. Third-Party Services & Links', icon: <FiCloud /> },
  { id: 'compliance-contact', title: '6. Compliance & Contact', icon: <FiShield /> }
];

const STORAGE_INVENTORY = [
  {
    name: 'sb-worker-session',
    type: 'localStorage / Session Token',
    category: 'Strictly Necessary',
    provider: 'Supabase Auth (GLYNNE S.A.S.)',
    purpose: 'Maintains authenticated session state and JWT refresh tokens for internal AXGLYNNE operators and workspace administrators.',
    duration: 'Session / Until sign-out or token expiry'
  },
  {
    name: 'sb-customer-session',
    type: 'localStorage / Session Token',
    category: 'Strictly Necessary',
    provider: 'Supabase Auth (GLYNNE S.A.S.)',
    purpose: 'Maintains authenticated session state and access tokens for external enterprise clients accessing AXGLYNNE portals and AI workflows.',
    duration: 'Session / Until sign-out or token expiry'
  },
  {
    name: 'ax_theme (theme)',
    type: 'localStorage',
    category: 'Functional / Preferences',
    provider: 'AXGLYNNE (First-Party)',
    purpose: 'Stores the user’s selected visual appearance preference (light or dark mode) across page navigations.',
    duration: 'Persistent (until cleared by user)'
  },
  {
    name: 'glynne_cookie_consent (cookie_consent)',
    type: 'localStorage',
    category: 'Strictly Necessary / Preferences',
    provider: 'AXGLYNNE (First-Party)',
    purpose: 'Records whether the user has acknowledged or accepted cookie and storage preferences so the consent banner is not repeatedly displayed.',
    duration: 'Persistent (until cleared by user)'
  },
  {
    name: 'ax_voice_guest_id / ax_tts_quota_*',
    type: 'localStorage',
    category: 'Functional / Preferences',
    provider: 'AXGLYNNE (First-Party)',
    purpose: 'Tracks anonymous guest session identifiers and local text-to-speech usage quota state for AX Voice interactions.',
    duration: 'Persistent / Session-scoped'
  },
  {
    name: 'glynne_sub_api_keys / glynne_nvidia_master_key',
    type: 'localStorage',
    category: 'Functional / Preferences',
    provider: 'AXGLYNNE (First-Party)',
    purpose: 'Stores user-configured model provider API key references locally in the browser when using the Models Provider interface.',
    duration: 'Persistent (until cleared or revoked by user)'
  }
];

export default function CookiePolicy() {
  const [activeSection, setActiveSection] = useState('intro');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [cookiesAccepted, setCookiesAccepted] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleAcceptCookies = () => {
    try {
      localStorage.setItem('glynne_cookie_consent', 'true');
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
    setCookiesAccepted(true);
  };

  const headingColor = isDark ? '#ffffff' : '#111111';
  const bodyColor = isDark ? '#d1d1d6' : '#1d1d1f';
  const mutedColor = isDark ? '#8e8e93' : '#86868b';
  const borderColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)';
  const cardBg = isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)';

  return (
    <>
      <style>{`
        @media (max-width: 700px) {
          .desktop-only-sidebar {
            display: none !important;
          }
        }
        .cookie-policy-content h2 {
          font-size: 20px;
          font-weight: 400;
          color: ${headingColor};
          margin-bottom: 16px;
          letter-spacing: -0.01em;
        }
        .cookie-policy-content h3 {
          font-size: 16px;
          font-weight: 600;
          color: ${headingColor};
          margin-top: 24px;
          margin-bottom: 8px;
        }
        .cookie-policy-content strong {
          font-weight: 600;
          color: ${headingColor};
        }
        .cookie-policy-content a {
          color: ${headingColor};
          text-decoration: underline;
        }
      `}</style>
      <Header />
      <BackgroundWrapper>
        <div style={{
          minHeight: '100vh',
          padding: '160px 40px 80px 40px',
          display: 'flex',
          position: 'relative',
          zIndex: 10,
          width: '100%'
        }}>
          {/* Main Layout Container */}
          <div style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            gap: '20px',
            position: 'relative'
          }}>

            {/* Left Spacer - Reserves space for collapsed sidebar */}
            <div className="desktop-only-sidebar" style={{ flex: '0 0 64px', position: 'relative' }}>
              <div style={{ position: 'sticky', top: '120px' }}>

                {/* Floating Island Sidebar - Expands on hover */}
                <aside
                  onMouseEnter={() => setIsSidebarOpen(true)}
                  onMouseLeave={() => setIsSidebarOpen(false)}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: isSidebarOpen ? '280px' : '64px',
                    height: 'fit-content',
                    maxHeight: 'calc(100vh - 160px)',
                    overflowY: 'auto',
                    overflowX: 'hidden',
                    backgroundColor: isDark ? 'rgba(18, 18, 22, 0.85)' : 'rgba(255, 255, 255, 0.85)',
                    backdropFilter: 'blur(30px)',
                    WebkitBackdropFilter: 'blur(30px)',
                    borderRadius: '24px',
                    padding: isSidebarOpen ? '24px 16px' : '24px 0',
                    border: `1px solid ${borderColor}`,
                    boxShadow: isSidebarOpen
                      ? (isDark ? '0 24px 80px rgba(0,0,0,0.5)' : '0 24px 80px rgba(0,0,0,0.1)')
                      : (isDark ? '0 12px 40px rgba(0,0,0,0.3)' : '0 12px 40px rgba(0,0,0,0.04)'),
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: isSidebarOpen ? 'flex-start' : 'center',
                    gap: '6px',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    zIndex: 100
                  }}
                >
                  {SECTIONS.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      title={!isSidebarOpen ? section.title : ''}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: isSidebarOpen ? 'flex-start' : 'center',
                        width: isSidebarOpen ? '100%' : '40px',
                        minHeight: '40px',
                        background: 'transparent',
                        border: 'none',
                        padding: isSidebarOpen ? '8px 12px' : '0',
                        borderRadius: '12px',
                        fontSize: '13px',
                        fontWeight: activeSection === section.id ? 500 : 300,
                        color: activeSection === section.id ? headingColor : mutedColor,
                        backgroundColor: activeSection === section.id
                          ? (isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)')
                          : 'transparent',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        whiteSpace: 'nowrap'
                      }}
                      onMouseOver={(e) => {
                        if (activeSection !== section.id) {
                          e.currentTarget.style.color = headingColor;
                          e.currentTarget.style.backgroundColor = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.02)';
                        }
                      }}
                      onMouseOut={(e) => {
                        if (activeSection !== section.id) {
                          e.currentTarget.style.color = mutedColor;
                          e.currentTarget.style.backgroundColor = 'transparent';
                        }
                      }}
                    >
                      <span style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '16px',
                        marginRight: isSidebarOpen ? '12px' : '0',
                        transition: 'margin 0.3s ease'
                      }}>
                        {section.icon}
                      </span>

                      <span style={{
                        opacity: isSidebarOpen ? 1 : 0,
                        width: isSidebarOpen ? 'auto' : 0,
                        overflow: 'hidden',
                        transition: 'opacity 0.2s ease, width 0.3s ease',
                        textAlign: 'left',
                        lineHeight: 1.4
                      }}>
                        {section.title}
                      </span>
                    </button>
                  ))}
                </aside>
              </div>
            </div>

            {/* Content Container (Perfectly Centered) */}
            <div style={{
              flex: '1',
              maxWidth: '800px',
              margin: '0 auto',
              padding: '0 0 80px 0',
            }}>
              <LinPromptSection hideCard={true} hideOrbCard={true} />

              <h1 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 400, color: headingColor, margin: '120px 0 16px 0', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                Cookie &amp; Tracking Technologies Policy
              </h1>
              <p style={{ fontSize: '12px', color: mutedColor, marginBottom: '48px', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                Version 2.0 — Effective December 16, 2026 &nbsp;|&nbsp; AXGLYNNE (GLYNNE S.A.S.)
              </p>

              <div className="cookie-policy-content" style={{ display: 'flex', flexDirection: 'column', gap: '36px', color: bodyColor, fontSize: '15px', lineHeight: 1.7, fontWeight: 300, letterSpacing: '0.01em' }}>

                <section id="intro">
                  <p>
                    This Cookie &amp; Tracking Technologies Policy explains how <strong>GLYNNE S.A.S.</strong> (operating under the brand <strong>AXGLYNNE</strong>, Tax ID / NIT <strong>901966512</strong>) uses HTTP cookies, browser storage mechanisms (<code>localStorage</code> and <code>sessionStorage</code>), and related technical identifiers across <a href="https://axglynne.com">https://axglynne.com</a> and its associated enterprise AI platforms, portals, and web applications.
                  </p>
                  <p style={{ marginTop: '12px' }}>
                    This Policy should be read alongside our <Link href="/privacy-policy">Privacy Policy</Link>, which governs the broader processing of personal data by GLYNNE S.A.S.
                  </p>
                </section>

                <section id="purpose-scope">
                  <h2>1. Purpose &amp; Scope</h2>
                  <p>
                    When you access or interact with <strong>axglynne.com</strong>, our web application and infrastructure providers may store or retrieve small pieces of information on your browser or device. These mechanisms include traditional HTTP cookies as well as modern HTML5 client-side storage APIs such as <code>localStorage</code> and <code>sessionStorage</code>, and transient network telemetry scripts.
                  </p>
                  <p style={{ marginTop: '12px' }}>
                    The purpose of these technologies is to ensure secure authentication, preserve essential interface preferences (such as dark or light theme selection), maintain session integrity across distributed AI services, protect against unauthorized access, and monitor application stability and performance.
                  </p>
                </section>

                <section id="categories">
                  <h2>2. Categories of Technologies Used</h2>
                  <p>AXGLYNNE classifies the cookies and browser storage technologies deployed on its platform into four operational categories:</p>
                  <ul style={{ paddingLeft: '20px', margin: '16px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <li>
                      <strong>Strictly Necessary Technologies:</strong> Essential for core platform security, user authentication, session routing, and recording your consent choices. Without these technologies, authenticated portals, operator dashboards, and protected API endpoints cannot function properly.
                    </li>
                    <li>
                      <strong>Functional &amp; Preference Technologies:</strong> Enable the platform to remember your explicit interface choices—such as visual theme (light or dark mode), local voice-session state, and user-supplied model configuration references—to provide a consistent experience across visits.
                    </li>
                    <li>
                      <strong>Analytics &amp; Performance Technologies:</strong> Help GLYNNE S.A.S. measure page load latency, diagnose runtime errors, understand aggregate navigation patterns, and optimize infrastructure reliability without building intrusive cross-site advertising profiles.
                    </li>
                    <li>
                      <strong>Third-Party Scripts &amp; Integrations:</strong> Embedded or infrastructure-level technologies operated by vetted external providers (such as cloud hosting, authentication, and typography delivery networks) that may set their own technical identifiers subject to their respective privacy policies.
                    </li>
                  </ul>
                </section>

                <section id="inventory">
                  <h2>3. Inventory of Active Cookies &amp; Browser Storage</h2>
                  <p>
                    The table below documents the specific cookies and browser storage keys actively used by the AXGLYNNE web application, including their technical mechanism, category, provider, purpose, and retention duration:
                  </p>
                  <div style={{
                    marginTop: '20px',
                    overflowX: 'auto',
                    borderRadius: '16px',
                    border: `1px solid ${borderColor}`,
                    backgroundColor: cardBg
                  }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px', lineHeight: 1.55 }}>
                      <thead>
                        <tr style={{ borderBottom: `1px solid ${borderColor}`, color: headingColor }}>
                          <th style={{ padding: '14px 16px', fontWeight: 600 }}>Key / Identifier</th>
                          <th style={{ padding: '14px 16px', fontWeight: 600 }}>Category</th>
                          <th style={{ padding: '14px 16px', fontWeight: 600 }}>Provider</th>
                          <th style={{ padding: '14px 16px', fontWeight: 600 }}>Purpose</th>
                          <th style={{ padding: '14px 16px', fontWeight: 600 }}>Duration</th>
                        </tr>
                      </thead>
                      <tbody>
                        {STORAGE_INVENTORY.map((item, idx) => (
                          <tr
                            key={item.name}
                            style={{
                              borderBottom: idx === STORAGE_INVENTORY.length - 1 ? 'none' : `1px solid ${borderColor}`,
                              verticalAlign: 'top'
                            }}
                          >
                            <td style={{ padding: '14px 16px', color: headingColor, fontWeight: 500 }}>
                              <div>{item.name}</div>
                              <div style={{ fontSize: '11px', color: mutedColor, fontWeight: 400, marginTop: '2px' }}>{item.type}</div>
                            </td>
                            <td style={{ padding: '14px 16px' }}>{item.category}</td>
                            <td style={{ padding: '14px 16px' }}>{item.provider}</td>
                            <td style={{ padding: '14px 16px' }}>{item.purpose}</td>
                            <td style={{ padding: '14px 16px', whiteSpace: 'nowrap' }}>{item.duration}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                <section id="consent-management">
                  <h2>4. Consent Management &amp; Withdrawal</h2>
                  <p>
                    You retain full control over non-essential cookies and client-side storage technologies. Upon visiting <strong>axglynne.com</strong>, you may accept cookie and storage usage via the consent banner or choose to restrict non-essential categories.
                  </p>
                  <p style={{ marginTop: '12px' }}>
                    You may withdraw consent, delete existing cookies, or clear <code>localStorage</code> and <code>sessionStorage</code> at any time through your web browser’s privacy and site-data settings (e.g., Chrome, Safari, Firefox, or Edge). Please note that blocking or clearing strictly necessary authentication keys (<code>sb-worker-session</code> or <code>sb-customer-session</code>) will sign you out of active AXGLYNNE sessions and may impair access to protected platform features.
                  </p>
                </section>

                <section id="third-party">
                  <h2>5. Third-Party Services &amp; Links</h2>
                  <p>
                    To deliver a resilient, low-latency enterprise experience, AXGLYNNE relies on specialized infrastructure and service providers that may process technical request metadata or set strictly necessary operational identifiers:
                  </p>
                  <ul style={{ paddingLeft: '20px', margin: '16px 0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <li>
                      <strong>Vercel:</strong> Provides edge hosting, CDN routing, and deployment infrastructure for <strong>axglynne.com</strong>, processing standard HTTP request headers and edge security tokens.
                    </li>
                    <li>
                      <strong>Supabase:</strong> Provides authentication and database session management, utilizing isolated client storage keys (<code>sb-worker-session</code> and <code>sb-customer-session</code>) to separate internal operator and external client sessions.
                    </li>
                    <li>
                      <strong>Google Fonts:</strong> Serves web typography assets; when fonts are requested, your browser establishes a standard connection to Google’s font delivery servers subject to Google’s privacy terms.
                    </li>
                    <li>
                      <strong>External Directory &amp; Partner Links:</strong> Our website may contain links to third-party platforms, documentation, or partner directories. GLYNNE S.A.S. does not control and is not responsible for the cookies or privacy practices of external websites once you leave <strong>axglynne.com</strong>.
                    </li>
                  </ul>
                </section>

                <section id="compliance-contact" style={{ marginTop: '12px', paddingTop: '28px', borderTop: `1px solid ${borderColor}` }}>
                  <h2>6. Compliance &amp; Contact</h2>
                  <p>
                    GLYNNE S.A.S. administers cookies, browser storage, and related personal data in alignment with Colombian data protection legislation—specifically <strong>Law 1581 of 2012 (Ley 1581 de 2012)</strong> and <strong>Decree 1074 of 2015</strong>—as well as international transparency and consent principles aligned with the EU ePrivacy Directive and GDPR standards where applicable.
                  </p>
                  <p style={{ marginTop: '12px' }}>
                    We may update this Policy periodically to reflect changes in our technical stack, regulatory requirements, or service architecture. For any questions, data-subject requests, or inquiries regarding this Policy, please contact us:
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '16px 0 0 0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <li><strong>Corporate Entity:</strong> GLYNNE S.A.S. (AXGLYNNE)</li>
                    <li><strong>Tax ID (NIT):</strong> 901966512</li>
                    <li><strong>Email:</strong> <a href="mailto:gateway@axglynne.com">gateway@axglynne.com</a></li>
                    <li><strong>Website:</strong> <a href="https://axglynne.com">https://axglynne.com</a></li>
                    <li><strong>Version &amp; Effective Date:</strong> Version 2.0 — Effective December 16, 2026</li>
                  </ul>
                </section>

              </div>
            </div>

            {/* Right Spacer (Matches left sidebar width to keep text perfectly centered on screen) */}
            <div className="desktop-only-sidebar" style={{ flex: '0 0 64px', display: 'block' }}></div>

          </div>
        </div>

        {/* Small Floating Cookie Banner */}
        {!cookiesAccepted && (
          <div style={{
            position: 'fixed',
            bottom: '40px',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: isDark ? 'rgba(18, 18, 22, 0.88)' : 'rgba(255, 255, 255, 0.85)',
            backdropFilter: 'blur(30px)',
            WebkitBackdropFilter: 'blur(30px)',
            padding: '16px 24px',
            borderRadius: '24px',
            boxShadow: isDark ? '0 20px 40px rgba(0,0,0,0.45)' : '0 20px 40px rgba(0,0,0,0.1)',
            border: `1px solid ${borderColor}`,
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
            zIndex: 1000
          }}>
            <p style={{ fontSize: '13px', fontWeight: 500, color: headingColor, margin: 0, whiteSpace: 'nowrap' }}>
              Accept cookies?
            </p>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={handleAcceptCookies}
                style={{
                  backgroundColor: isDark ? '#ffffff' : '#111111',
                  color: isDark ? '#111111' : '#ffffff',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '12px',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease',
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                Accept
              </button>
              <Link href="/">
                <button style={{
                  backgroundColor: 'transparent',
                  color: headingColor,
                  border: `1px solid ${borderColor}`,
                  padding: '10px 20px',
                  borderRadius: '12px',
                  fontSize: '13px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'background-color 0.2s ease',
                }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.03)'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  Return to Home
                </button>
              </Link>
            </div>
          </div>
        )}

      </BackgroundWrapper>
    </>
  );
}
