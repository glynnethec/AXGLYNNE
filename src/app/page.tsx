'use client';

import Link from 'next/link';
import Image from 'next/image';
import SplashScreen from '@/components/SplashScreen';
import BackgroundWrapper from '@/components/BackgroundWrapper';
import HeroSection from '@/components/HeroSection';
import LinPromptSection from '@/components/LinPromptSection';
import HomeMethodologyBanner from '@/components/HomeMethodologyBanner';
import ServexAlysaBanner from '@/components/ServexAlysaBanner';
import HomeCapabilitiesOverview from '@/components/HomeCapabilitiesOverview';
import HomeEngineeringTrustSection from '@/components/HomeEngineeringTrustSection';
import HomeNvidiaInfraSection from '@/components/HomeNvidiaInfraSection';
import HomeAxFitBanner from '@/components/HomeAxFitBanner';
import HomeAiOfflineBanner from '@/components/HomeAiOfflineBanner';
import HomeClaudeFreeBanner from '@/components/HomeClaudeFreeBanner';
import GraphitePlatformSection from '@/components/GraphitePlatformSection';
import UncommonlyGoodResultsSection from '@/components/UncommonlyGoodResultsSection';
import GridAnalyticsSection from '@/components/GridAnalyticsSection';
import HomeAuditSection from '@/components/HomeAuditSection';
import ClientLogosSection from '@/components/ClientLogosSection';
import HomeTaskAuditSection from '@/components/HomeTaskAuditSection';
import HomeSecondAuditSection from '@/components/HomeSecondAuditSection';
import HomeThirdAuditSection from '@/components/HomeThirdAuditSection';
import WorkflowDiagram from '@/components/WorkflowDiagram';
import OrbCardSection from '@/components/OrbCardSection';
import VideoEcosystemSection from '@/components/VideoEcosystemSection';
import Footer from '@/app/components/Footer';
import { useTheme } from '@/lib/ThemeContext';

export default function Home() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  return (
    <div className="home-root-shell" style={{ overflowX: 'hidden', width: '100%' }}>
      <SplashScreen />
      <BackgroundWrapper>
        {/* 1. WHAT IS GLYNNE? */}
        <HeroSection />

        {/* 2. PROMPT INPUT SECTION (BLUEPRINT LIN PROMPT) */}
        <div style={{
          width: '100%',
          backgroundColor: 'transparent',
          padding: '0'
        }}>
          <LinPromptSection hideCard={true} hideOrbCard={true} lang="en" />
        </div>

        {/* WHAT WE DO & METHODOLOGY COMMERCIAL BANNER */}
        <HomeMethodologyBanner />

        {/* 2.5 SERVEX × ALYSA MARKETING BANNER */}
        <ServexAlysaBanner />

        {/* OUR TECHNOLOGY & ENGINEERING CAPABILITIES (3 BLOCKS + 4 TECH MODULES) */}
        <HomeCapabilitiesOverview />

        {/* GRAPHITE PLATFORM SHOWCASE SECTION */}
        <GraphitePlatformSection />

        {/* QLORA STUDIO SHOWCASE SECTION */}
        <UncommonlyGoodResultsSection />

        {/* OPEN WEIGHTS & TOTAL SOVEREIGNTY SECTION */}
        <GridAnalyticsSection />

        {/* AX-FIT HARDWARE EVALUATOR PROMO BANNER */}
        <HomeAxFitBanner />

        {/* GLYNNE AI-OFFLINE PROMO BANNER */}
        <HomeAiOfflineBanner />

        {/* GLYNNE CLAUDE FREE PROMO BANNER */}
        <HomeClaudeFreeBanner />

        {/* OUR ENGINEERING MODEL & ENTERPRISE TRUST */}
        <HomeEngineeringTrustSection />

        {/* ORB SECTION (VOICE CALL) */}
        <div className="home-section-container home-orb-wrapper" style={{
          width: '80vw',
          maxWidth: '80vw',
          minHeight: '60vh',
          display: 'flex',
          alignItems: 'center',
          margin: '4rem auto',
          backgroundColor: 'transparent',
          padding: '0'
        }}>
          <OrbCardSection />
        </div>

        {/* NVIDIA DIRECT COMPUTE & ACCELERATED INFRASTRUCTURE (APIs & FINE-TUNING) */}
        <HomeNvidiaInfraSection />

        {/* 3. HOW DOES IT WORK? */}
        <div className="home-section-container" style={{
          width: '80vw',
          maxWidth: '80vw',
          margin: '4rem auto 0',
          backgroundColor: 'transparent',
          padding: '0'
        }}>
          <HomeAuditSection />
        </div>

        {/* 4. HOW IS AI CONTROLLED? */}
        <WorkflowDiagram />

        {/* 5. HOW IS THE SYSTEM BUILT? */}
        <VideoEcosystemSection />

        {/* 6. WHO BUILDS IT? & PROVEN AT */}
        <div className="home-section-container" style={{
          width: '80vw',
          maxWidth: '80vw',
          margin: '0 auto',
          backgroundColor: 'transparent',
          padding: '0'
        }}>
          <HomeThirdAuditSection />
        </div>
        <ClientLogosSection />

        {/* 8. WHAT CAN I DO NEXT? */}
        <div className="home-section-container" style={{
          width: '80vw',
          maxWidth: '80vw',
          margin: '4rem auto 4rem',
          backgroundColor: 'transparent',
          padding: '0'
        }}>
          <HomeSecondAuditSection />
        </div>

        {/* Massive Impact Banner (Groq-style layout) */}
        <div className="banner-main-container" style={{
          width: '100vw',
          height: '100vh',
          backgroundColor: 'transparent',
          margin: '0',
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
          padding: '0 10vw'
        }}>
          {/* Injecting Smoke Animation and Mobile Styles */}
          <style>{`
            @keyframes smokeFloat1 {
              0% { transform: translate(0, 0) scale(1) rotate(0deg); opacity: 0.6; }
              33% { transform: translate(5vw, -5vh) scale(1.1) rotate(5deg); opacity: 0.8; }
              66% { transform: translate(-3vw, 4vh) scale(0.95) rotate(-2deg); opacity: 0.5; }
              100% { transform: translate(0, 0) scale(1) rotate(0deg); opacity: 0.6; }
            }
            @keyframes smokeFloat2 {
              0% { transform: translate(0, 0) scale(1) rotate(0deg); opacity: 0.4; }
              33% { transform: translate(-4vw, 6vh) scale(1.05) rotate(-3deg); opacity: 0.7; }
              66% { transform: translate(4vw, -3vh) scale(0.9) rotate(4deg); opacity: 0.5; }
              100% { transform: translate(0, 0) scale(1) rotate(0deg); opacity: 0.4; }
            }
            @media (max-width: 700px) {
              .home-section-container {
                width: 92vw !important;
                max-width: 92vw !important;
                margin-top: 2.25rem !important;
                margin-bottom: 2.25rem !important;
              }
              .home-orb-wrapper {
                min-height: auto !important;
              }
              .banner-main-container {
                height: auto !important;
                min-height: 58vh !important;
                padding: 4rem 1.25rem !important;
              }
              .banner-text-container {
                align-items: center !important;
                width: 100% !important;
              }
              .banner-title {
                text-align: center !important;
                max-width: 100% !important;
                font-size: clamp(32px, 8.5vw, 44px) !important;
                margin-bottom: 28px !important;
              }
              .banner-button-container {
                justify-content: center !important;
                width: 100% !important;
              }
              .banner-button-container a {
                padding: 12px 24px !important;
                font-size: 12px !important;
              }
            }
          `}</style>

          {/* Text and Button on the left */}
          <div className="banner-text-container" style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
            <h2 className="banner-title" style={{
              fontSize: 'clamp(40px, 6.2vw, 88px)',
              fontWeight: 500,
              color: isDark ? '#ffffff' : '#111111',
              lineHeight: 1.04,
              margin: '0 0 24px 0',
              letterSpacing: '-0.03em',
              maxWidth: '72vw'
            }}>
              Have a Complex Business Process to Automate?
            </h2>

            <p style={{
              fontSize: 'clamp(15px, 1.4vw, 19px)',
              lineHeight: 1.6,
              color: isDark ? '#a1a1aa' : '#52525b',
              fontWeight: 300,
              maxWidth: '640px',
              margin: '0 0 40px 0'
            }}>
              Let&apos;s identify the operational bottleneck and engineer a solution around your business.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="banner-button-container" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <Link
                href="/contact"
                style={{
                  padding: '16px 32px',
                  borderRadius: '999px',
                  backgroundColor: isDark ? '#ffffff' : '#111111',
                  color: isDark ? '#000000' : '#ffffff',
                  border: isDark ? '1px solid #ffffff' : '1px solid #111111',
                  fontSize: '13px',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  display: 'inline-block',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => { e.currentTarget.style.opacity = '0.85'; }}
                onMouseOut={(e) => { e.currentTarget.style.opacity = '1'; }}
              >
                Schedule an Engineering Assessment
              </Link>

              <Link
                href="/Servex_solution"
                style={{
                  padding: '16px 32px',
                  borderRadius: '999px',
                  backgroundColor: 'transparent',
                  color: isDark ? '#ffffff' : '#111111',
                  border: isDark ? '1px solid rgba(255,255,255,0.28)' : '1px solid rgba(0,0,0,0.24)',
                  fontSize: '13px',
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  display: 'inline-block',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => { e.currentTarget.style.opacity = '0.75'; }}
                onMouseOut={(e) => { e.currentTarget.style.opacity = '1'; }}
              >
                Explore Our Work
              </Link>
            </div>
          </div>

          {/* Giant transparent SVG watermark on the right */}
          <div style={{
            position: 'absolute',
            right: '5px',
            top: '5px',
            height: 'calc(100% - 10px)',
            opacity: isDark ? 0.12 : 0.08,
            zIndex: 1,
            pointerEvents: 'none',
            display: 'flex',
            alignItems: 'center'
          }}>
            <Image
              src="/logos/GLYNNE.svg"
              alt="AXGLYNNE Enterprise AI Emblem"
              width={500}
              height={500}
              style={{
                height: '100%',
                width: 'auto',
                objectFit: 'contain',
                maxWidth: '100vw',
                filter: isDark ? 'brightness(0) invert(1)' : 'brightness(0)'
              }}
            />
          </div>
        </div>

        <Footer />
      </BackgroundWrapper>
    </div>
  );
}
