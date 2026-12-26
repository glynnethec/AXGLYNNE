'use client';

import React from 'react';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import BackgroundWrapper from '@/components/BackgroundWrapper';
import PolicyBrandBanner from '@/components/PolicyBrandBanner';
import LinPromptSection from '@/components/LinPromptSection';
import SecurityHero from './components/SecurityHero';
import SecurityFilter from './components/SecurityFilter';
import SecurityArchitecture from './components/SecurityArchitecture';
import SecurityAccess from './components/SecurityAccess';
import SecurityHardwareSovereignty from './components/SecurityHardwareSovereignty';
import SecurityTraceability from './components/SecurityTraceability';
import SecurityCards from './components/SecurityCards';
import SecurityClosing from './components/SecurityClosing';

export default function SecurityPage() {
  return (
    <>
      <Header />
      <BackgroundWrapper>
        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            zIndex: 10,
            overflowX: 'hidden',
          }}
        >
          {/* Cohesive Policy & Governance Header matching Privacy / Cookie Policies */}
          <div style={{ width: '100%', paddingTop: '80px' }}>
            <PolicyBrandBanner
              tagline="GLYNNE CRYPTOGRAPHIC ISOLATION & AI CONTROL"
              desc1="Welcome to the AXGLYNNE Enterprise Security & Data Sovereignty Architecture. Every autonomous model operates inside hard-coded boundaries with deterministic validation."
              desc2="Our MCP Harness engines enforce tenant isolation, zero external training retention, TLS 1.2/1.3 & AES-256 encryption, and air-gapped local execution options."
              desc3="Built by GLYNNE S.A.S. (NIT: 901966512) for mission-critical B2B catalog compilation, ERP automation, and sovereign open-weights deployment."
              titleLine1="Enterprise"
              titleLine2="Security"
              subTitle="Zero data retention, deterministic MCP gating & sovereign isolation"
              brandLogoText="AXGLYNNE"
              badgeText="AX"
              section1Label="ZERO-TRUST AI CONTROL ARCHITECTURE"
              footerLeftLabel="MCP GUARDRAILS & CRYPTOGRAPHIC PARTITIONING"
              footerRightLabel="AIR-GAPPED RUNTIME & SHA-256 AUDITABILITY"
            />
          </div>

          <div style={{ width: '100%' }}>
            <LinPromptSection lang="en" hideCard={true} hideOrbCard={true} />
          </div>

          <SecurityHero />
          <SecurityFilter />
          <SecurityArchitecture />
          <SecurityAccess />
          <SecurityHardwareSovereignty />
          <SecurityTraceability />
          <SecurityCards />
          <SecurityClosing />
          <Footer />
        </div>
      </BackgroundWrapper>
    </>
  );
}
