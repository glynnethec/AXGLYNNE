'use client';

import React from 'react';
import Link from 'next/link';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import BackgroundWrapper from '@/components/BackgroundWrapper';
import { useTheme } from '@/lib/ThemeContext';
import { FiArrowRight, FiArrowUpRight, FiCheckCircle, FiShield, FiTerminal, FiLayers } from 'react-icons/fi';

export default function SpanishHubPage() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const textColor = isDark ? '#ffffff' : '#111111';
  const subtextColor = isDark ? '#a1a1aa' : '#52525b';
  const borderLine = isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.12)';
  const cardBg = isDark ? 'rgba(18, 18, 22, 0.55)' : 'rgba(255, 255, 255, 0.72)';
  const monoFont = "'SF Mono', Monaco, 'Courier New', monospace";

  return (
    <>
      <Header />
      <BackgroundWrapper>
        <main
          lang="es"
          style={{
            minHeight: '100vh',
            maxWidth: '1120px',
            margin: '0 auto',
            padding: '132px clamp(20px, 4.5vw, 48px) 84px',
            position: 'relative',
            zIndex: 10,
            color: textColor,
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', paddingBottom: '36px', borderBottom: `1px solid ${borderLine}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
              <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: subtextColor }}>
                AXGLYNNE · GLYNNE S.A.S. (NIT 901966512 · COLOMBIA)
              </span>
              <Link
                href="/"
                style={{ fontFamily: monoFont, fontSize: '11px', color: textColor, textDecoration: 'none', border: `1px solid ${borderLine}`, padding: '6px 12px', borderRadius: '999px' }}
              >
                English Version →
              </Link>
            </div>

            <h1 style={{ margin: 0, fontSize: 'clamp(32px, 4.8vw, 56px)', fontWeight: 400, lineHeight: 1.08, letterSpacing: '-0.03em' }}>
              Procesos AI Harness Deterministas y Sistemas de IA Empresariales.
            </h1>

            <p style={{ margin: 0, fontSize: 'clamp(15px, 1.3vw, 17px)', lineHeight: 1.65, color: subtextColor, fontWeight: 300, maxWidth: '860px' }}>
              <strong style={{ color: textColor, fontWeight: 500 }}>AXGLYNNE (GLYNNE S.A.S.)</strong> no es simplemente una plataforma de herramientas sueltas: nuestro modelo de negocio principal es diseñar{' '}
              <strong style={{ color: textColor, fontWeight: 500 }}>entornos AI Harness bajo normas deterministas</strong> e implementar todos los procesos de inteligencia artificial que las empresas necesitan en producción. Nuestras herramientas open-source en Python y estudios de modelos son nuestra contribución de I+D al ecosistema abierto.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '8px' }}>
              <Link
                href="/case-studies/servex"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 22px',
                  borderRadius: '999px',
                  backgroundColor: textColor,
                  color: isDark ? '#000000' : '#ffffff',
                  fontSize: '13px',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                <span>Ver Caso Real SERVEX US</span>
                <FiArrowRight size={14} />
              </Link>
              <Link
                href="/contact"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 22px',
                  borderRadius: '999px',
                  border: `1px solid ${borderLine}`,
                  color: textColor,
                  fontSize: '13px',
                  fontWeight: 500,
                  textDecoration: 'none',
                }}
              >
                <span>Agendar Diagnóstico Técnico</span>
              </Link>
            </div>
          </div>

          {/* 1. Core Business & SERVEX Proof */}
          <section style={{ padding: '44px 0', borderBottom: `1px solid ${borderLine}` }}>
            <div style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.14em', color: subtextColor, marginBottom: '12px' }}>
              01 // MODELO DE NEGOCIO PRINCIPAL &amp; PRUEBA EN PRODUCCIÓN
            </div>
            <h2 style={{ margin: '0 0 20px', fontSize: 'clamp(24px, 3vw, 34px)', fontWeight: 400 }}>
              Qué construimos para las empresas (y cómo lo probamos)
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
              <div style={{ background: cardBg, border: `1px solid ${borderLine}`, borderRadius: '6px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                  <FiLayers size={16} />
                  <span>Arquitectura GLYNNE HARNESS</span>
                </div>
                <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.6, color: subtextColor }}>
                  Auditamos procesos reales antes de escribir prompts. Encapsulamos los modelos de IA dentro de reglas deterministas, validación estricta de esquemas, sandboxes MCP y control humano (HITL) para operar ERPs, CRMs y bases de datos sin alucinaciones ni mutaciones sin control.
                </p>
                <Link href="/Methodology" style={{ fontFamily: monoFont, fontSize: '12px', color: textColor, textDecoration: 'none', marginTop: 'auto' }}>
                  Explorar Metodología →
                </Link>
              </div>

              <div style={{ background: cardBg, border: `1px solid ${borderLine}`, borderRadius: '6px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                  <FiCheckCircle size={16} />
                  <span>Caso Real: SERVEXCOPILOT × ALYSA (servex-us.com)</span>
                </div>
                <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.6, color: subtextColor }}>
                  Desarrollado por GLYNNE S.A.S. para la firma estadounidense SERVEX US (servex-us.com) y activo en producción en servexcopilot.com. Automatiza catálogos Configura CET Designer (.db3 y XML OFDA) con pre-auditoría estructural y 4 entregables automáticos (.XML, .XLSX, .CSV y .PDF), reduciendo ciclos de semanas a minutos.
                </p>
                <Link href="/case-studies/servex" style={{ fontFamily: monoFont, fontSize: '12px', color: textColor, textDecoration: 'none', marginTop: 'auto' }}>
                  Ver Caso de Estudio Completo →
                </Link>
              </div>
            </div>
          </section>

          {/* 2. Verificación Corporativa y Liderazgo */}
          <section style={{ padding: '44px 0', borderBottom: `1px solid ${borderLine}` }}>
            <div style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.14em', color: subtextColor, marginBottom: '12px' }}>
              02 // RESPALDO CORPORATIVO, LEGAL Y LIDERAZGO
            </div>
            <h2 style={{ margin: '0 0 20px', fontSize: 'clamp(24px, 3vw, 34px)', fontWeight: 400 }}>
              Empresa legalmente verificable en Colombia y EE. UU.
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '1rem' }}>
              {[
                {
                  title: 'Razón Social & NIT',
                  body: 'GLYNNE S.A.S. · NIT 901966512 · Carrera 2 A 1 24 Sur, Madrid, Cundinamarca (Área Metropolitana de Bogotá), Colombia.',
                  href: 'https://www.informacolombia.com/directorio-empresas/informacion-empresa/glynne-sas',
                  cta: 'Verificar en Informa Colombia',
                  external: true,
                },
                {
                  title: 'CEO & Arquitecto Principal',
                  body: 'Alexander Quiroga (+9 años en arquitectura de software y sistemas de IA empresariales).',
                  href: '/CEO_GLYNNE',
                  cta: 'Ver Perfil del CEO',
                  external: false,
                },
                {
                  title: 'Seguridad & Ley 1581 / DPA',
                  body: 'Cero retención externa de entrenamiento, aislamiento RLS/SSO, cumplimiento Ley 1581 de 2012 y GDPR.',
                  href: '/security',
                  cta: 'Arquitectura de Seguridad',
                  external: false,
                },
                {
                  title: 'Directorios Independientes',
                  body: 'Perfiles corporativos verificados en Clutch, Crunchbase, GitHub (@AXGLYNNE) y Hugging Face.',
                  href: 'https://clutch.co/profile/axglynne',
                  cta: 'Ver en Clutch',
                  external: true,
                },
              ].map((card) => (
                <div key={card.title} style={{ background: cardBg, border: `1px solid ${borderLine}`, borderRadius: '6px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '14px' }}>
                    <FiShield size={14} />
                    <span>{card.title}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.55, color: subtextColor }}>{card.body}</p>
                  {card.external ? (
                    <a href={card.href} target="_blank" rel="noopener noreferrer" style={{ fontFamily: monoFont, fontSize: '11.5px', color: textColor, textDecoration: 'none', marginTop: 'auto', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <span>{card.cta}</span>
                      <FiArrowUpRight size={12} />
                    </a>
                  ) : (
                    <Link href={card.href} style={{ fontFamily: monoFont, fontSize: '11.5px', color: textColor, textDecoration: 'none', marginTop: 'auto' }}>
                      {card.cta} →
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 3. Ecosistema Open-Source e Infraestructura (Complemento I+D) */}
          <section style={{ padding: '44px 0 0' }}>
            <div style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.14em', color: subtextColor, marginBottom: '12px' }}>
              03 // CONTRIBUCIÓN OPEN-SOURCE E INFRAESTRUCTURA (I+D)
            </div>
            <h2 style={{ margin: '0 0 20px', fontSize: 'clamp(24px, 3vw, 34px)', fontWeight: 400 }}>
              Herramientas abiertas que respaldan nuestra ingeniería
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
              {[
                {
                  title: 'glynne-claude-free (PyPI · MIT)',
                  desc: 'Usa Claude Code CLI gratis con Gemini 3.5, NVIDIA Nemotron 3.5, Kimi y OpenRouter :free sin MITM.',
                  href: '/tools/glynne-claude-free',
                },
                {
                  title: 'glynne-ai-offline (PyPI · MIT)',
                  desc: 'CLI de IA local 100% sin internet (≤30% RAM/VRAM) con memoria en grafo Markdown.',
                  href: '/tools/glynne-ai-offline',
                },
                {
                  title: 'glynne-ax-fit (PyPI · MIT)',
                  desc: 'Calcula qué modelos open-weights y cuantizaciones GGUF soporta tu hardware antes de descargar.',
                  href: '/tools/glynne-ax-fit',
                },
                {
                  title: 'Estudio QLoRA, API Gateway & Biblioteca GGUF',
                  desc: 'Infraestructura abierta para fine-tuning de 4 bits, Sub-APIs compatibles con OpenAI y pesos GGUF.',
                  href: '/studio/qlora-fine-tuning',
                },
              ].map((tool) => (
                <Link
                  key={tool.title}
                  href={tool.href}
                  style={{
                    background: cardBg,
                    border: `1px solid ${borderLine}`,
                    borderRadius: '6px',
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    textDecoration: 'none',
                    color: textColor,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '14px' }}>
                    <FiTerminal size={14} />
                    <span>{tool.title}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.55, color: subtextColor }}>{tool.desc}</p>
                  <span style={{ fontFamily: monoFont, fontSize: '11.5px', marginTop: 'auto' }}>Ver documentación →</span>
                </Link>
              ))}
            </div>
          </section>
        </main>
        <Footer />
      </BackgroundWrapper>
    </>
  );
}
