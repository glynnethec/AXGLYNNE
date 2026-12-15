"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTheme } from '@/lib/ThemeContext';

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    const consent = localStorage.getItem('glynne_cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('glynne_cookie_consent', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      className="cookie-consent-wrapper"
      style={{
        position: 'fixed',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 99999,
        width: 'calc(100% - 32px)',
        maxWidth: '520px',
        animation: 'slideUpFade 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      }}
    >
      <div
        className="cookie-consent-card"
        style={{
          background: isDark ? 'rgba(14, 14, 18, 0.88)' : 'rgba(255, 255, 255, 0.90)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: isDark ? '1px solid rgba(255, 255, 255, 0.14)' : '1px solid rgba(0, 0, 0, 0.1)',
          borderRadius: '18px',
          padding: '16px 20px',
          boxShadow: isDark
            ? '0 16px 40px rgba(0, 0, 0, 0.6)'
            : '0 12px 36px rgba(0, 0, 0, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <div className="cookie-consent-body" style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
          <div
            className="cookie-consent-icon"
            style={{
              width: '22px',
              height: '22px',
              borderRadius: '50%',
              background: isDark ? '#ffffff' : '#111111',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              marginTop: '1px',
            }}
          >
            <svg
              width="11"
              height="11"
              viewBox="0 0 24 24"
              fill="none"
              stroke={isDark ? '#000000' : '#ffffff'}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </div>
          <div>
            <h4
              className="cookie-consent-title"
              style={{
                margin: '0 0 4px 0',
                fontSize: '14px',
                fontWeight: 600,
                color: isDark ? '#ffffff' : '#111111',
                letterSpacing: '-0.01em',
              }}
            >
              We value your privacy
            </h4>
            <p
              className="cookie-consent-desc"
              style={{
                margin: 0,
                fontSize: '12.5px',
                color: isDark ? '#a1a1aa' : '#52525b',
                lineHeight: 1.45,
                fontWeight: 300,
              }}
            >
              GLYNNE uses essential cookies to enhance your browsing experience and ensure our AI platform operates
              optimally.
            </p>
          </div>
        </div>

        <div
          className="cookie-consent-actions"
          style={{
            display: 'flex',
            gap: '10px',
            alignItems: 'center',
            justifyContent: 'flex-end',
          }}
        >
          <Link
            href="/cookie-policy"
            className="cookie-policy-link"
            style={{
              fontSize: '12px',
              fontWeight: 500,
              color: isDark ? '#a1a1aa' : '#71717a',
              textDecoration: 'none',
              padding: '7px 12px',
              borderRadius: '999px',
              transition: 'color 0.2s ease',
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = isDark ? '#ffffff' : '#111111')}
            onMouseOut={(e) => (e.currentTarget.style.color = isDark ? '#a1a1aa' : '#71717a')}
          >
            Cookie Policy
          </Link>

          <button
            type="button"
            onClick={handleAccept}
            className="cookie-accept-btn"
            style={{
              fontSize: '12px',
              fontWeight: 600,
              color: isDark ? '#000000' : '#ffffff',
              backgroundColor: isDark ? '#ffffff' : '#111111',
              border: 'none',
              padding: '8px 18px',
              borderRadius: '999px',
              cursor: 'pointer',
              transition: 'opacity 0.2s ease, transform 0.2s ease',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.opacity = '0.88';
              e.currentTarget.style.transform = 'scale(1.02)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.opacity = '1';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            Accept &amp; Continue
          </button>
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes slideUpFade {
          from {
            opacity: 0;
            transform: translate(-50%, 16px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }
        @media (max-width: 700px) {
          .cookie-consent-wrapper {
            bottom: 12px !important;
            width: calc(100% - 24px) !important;
          }
          .cookie-consent-card {
            padding: 12px 14px !important;
            border-radius: 14px !important;
            gap: 10px !important;
          }
          .cookie-consent-icon {
            width: 18px !important;
            height: 18px !important;
          }
          .cookie-consent-title {
            font-size: 13px !important;
            margin-bottom: 2px !important;
          }
          .cookie-consent-desc {
            font-size: 11.5px !important;
            line-height: 1.4 !important;
          }
          .cookie-consent-actions {
            gap: 8px !important;
          }
          .cookie-policy-link {
            font-size: 11.5px !important;
            padding: 6px 10px !important;
          }
          .cookie-accept-btn {
            font-size: 11.5px !important;
            padding: 7px 14px !important;
          }
        }
      `,
        }}
      />
    </div>
  );
}
