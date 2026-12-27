import IntenseHeroGrid from './IntenseHeroGrid';
import Link from 'next/link';
import { useTheme } from '@/lib/ThemeContext';

export default function HeroSection() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section className="intro-hero" style={{ position: 'relative', backgroundColor: 'var(--bg-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <IntenseHeroGrid />
      <div
        style={{
          zIndex: 1,
          position: 'relative',
          padding: '0 5%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '24px',
          maxWidth: '1200px',
          width: '100%'
        }}
      >
        {/* Small Tag */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', fontWeight: 500, color: '#8f8f96', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
          <span style={{ fontSize: '16px' }}>⬡</span> AXGLYNNE (GLYNNE S.A.S.) · DETERMINISTIC AI HARNESS &amp; ENTERPRISE AI SYSTEMS
        </div>

        {/* Big Headline */}
        <h1 style={{
          margin: 0,
          textAlign: 'center',
          fontSize: 'clamp(40px, 6.5vw, 64px)',
          fontWeight: 400,
          color: isDark ? '#ffffff' : '#111111',
          lineHeight: 1.1,
          letterSpacing: '-0.02em',
          maxWidth: '1100px'
        }}>
          Deterministic AI Harness Engineering. Built for Real Enterprise Operations.
        </h1>

        {/* Paragraph */}
        <p style={{
          margin: 0,
          textAlign: 'center',
          fontSize: 'clamp(14px, 1.5vw, 16px)',
          lineHeight: 1.6,
          color: isDark ? '#a1a1aa' : '#86868b',
          fontWeight: 300,
          letterSpacing: '0.01em',
          maxWidth: '880px'
        }}>
          GLYNNE S.A.S. (AXGLYNNE) designs deterministic AI Harness architectures and builds custom end-to-end AI processes for enterprises—proven in production with SERVEXCOPILOT for servex-us.com—complemented by our open-source AI R&amp;D developer tools.
        </p>

        <p style={{
          margin: '-8px 0 0 0',
          textAlign: 'center',
          fontSize: '13px',
          fontWeight: 500,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: isDark ? 'rgba(255,255,255,0.72)' : 'rgba(17,17,17,0.72)',
        }}>
          Deterministic software rules. AI-powered execution. Open-source R&amp;D backing enterprise scale.
        </p>

        {/* Three Enterprise Actions */}
        <div style={{ display: 'flex', gap: '32px', marginTop: '20px', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
          <Link href="#glynne-methodology-banner" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: isDark ? '#ffffff' : '#111111',
            textDecoration: 'none',
            fontWeight: 500,
            fontSize: '14px',
            letterSpacing: '0.01em',
            transition: 'opacity 0.2s ease',
          }}
            onMouseOver={(e) => { e.currentTarget.style.opacity = '0.7'; }}
            onMouseOut={(e) => { e.currentTarget.style.opacity = '1'; }}
          >
            Explore Enterprise Solutions <span style={{ fontSize: '15px' }}>→</span>
          </Link>

          <Link href="#technology-capabilities" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: isDark ? '#a1a1aa' : '#666666',
            textDecoration: 'none',
            fontWeight: 500,
            fontSize: '14px',
            letterSpacing: '0.01em',
            transition: 'opacity 0.2s ease',
          }}
            onMouseOver={(e) => { e.currentTarget.style.opacity = '0.7'; e.currentTarget.style.color = isDark ? '#ffffff' : '#111111'; }}
            onMouseOut={(e) => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.color = isDark ? '#a1a1aa' : '#666666'; }}
          >
            Discover Our Technology <span style={{ fontSize: '15px' }}>→</span>
          </Link>

          <Link href="/case-studies/servex" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: isDark ? '#a1a1aa' : '#666666',
            textDecoration: 'none',
            fontWeight: 500,
            fontSize: '14px',
            letterSpacing: '0.01em',
            transition: 'opacity 0.2s ease',
          }}
            onMouseOver={(e) => { e.currentTarget.style.opacity = '0.7'; e.currentTarget.style.color = isDark ? '#ffffff' : '#111111'; }}
            onMouseOut={(e) => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.color = isDark ? '#a1a1aa' : '#666666'; }}
          >
            View SERVEX Case Study <span style={{ fontSize: '15px' }}>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
