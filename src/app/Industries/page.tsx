'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Header from '@/app/components/Header';
import BackgroundWrapper from '@/components/BackgroundWrapper';
import Footer from '@/app/components/Footer';
import { useTheme } from '@/lib/ThemeContext';
import {
  FiBriefcase,
  FiCpu,
  FiShield,
  FiLayers,
  FiTerminal,
  FiArrowRight,
  FiCheckCircle,
} from 'react-icons/fi';

type Cluster = 'all' | 'finance_legal' | 'ops_industry' | 'tech_health' | 'commerce_public';

interface SectorItem {
  code: string;
  name: string;
  cluster: Exclude<Cluster, 'all'>;
  focus: string;
}

const SECTORS: SectorItem[] = [
  { code: '01', name: 'Finanzas', cluster: 'finance_legal', focus: 'Conciliación automatizada, auditoría de flujos y control de riesgos bajo reglas deterministas.' },
  { code: '02', name: 'Abogacía y Jurídico', cluster: 'finance_legal', focus: 'Revisión contractual, extracción de cláusulas y trazabilidad documental con validación humana.' },
  { code: '03', name: 'Salud', cluster: 'tech_health', focus: 'Orquestación de historias clínicas, triaje operativo y cumplimiento estricto de privacidad.' },
  { code: '04', name: 'Manufactura', cluster: 'ops_industry', focus: 'Control de catálogos técnicos, calidad en planta y sincronización de inventarios ERP.' },
  { code: '05', name: 'Logística', cluster: 'ops_industry', focus: 'Enrutamiento operativo, seguimiento de despachos y automatización de manifiestos.' },
  { code: '06', name: 'Retail y E-commerce', cluster: 'commerce_public', focus: 'Actualización masiva de SKUs, precios dinámicos y atención postventa conectada a stock.' },
  { code: '07', name: 'Seguros', cluster: 'finance_legal', focus: 'Auditoría de siniestros, validación de pólizas y detección temprana de inconsistencias.' },
  { code: '08', name: 'Inmobiliario', cluster: 'commerce_public', focus: 'Calificación de prospectos, gestión contractual y automatización de portafolios.' },
  { code: '09', name: 'Educación', cluster: 'tech_health', focus: 'Asistentes académicos con fuentes verificadas y automatización administrativa.' },
  { code: '10', name: 'Recursos Humanos', cluster: 'commerce_public', focus: 'Filtrado estructurado de talento, onboarding interno y gestión de políticas.' },
  { code: '11', name: 'Ventas y Comercial', cluster: 'commerce_public', focus: 'Enriquecimiento de CRM, cotizaciones complejas y seguimiento autónomo de pipeline.' },
  { code: '12', name: 'Marketing', cluster: 'commerce_public', focus: 'Análisis de atribución, generación controlada de activos y consistencia de marca.' },
  { code: '13', name: 'Energía y Utilities', cluster: 'ops_industry', focus: 'Monitoreo de telemetría, mantenimiento predictivo y reportes regulatorios.' },
  { code: '14', name: 'Telecomunicaciones', cluster: 'tech_health', focus: 'Diagnóstico automatizado de incidentes, soporte técnico y aprovisionamiento.' },
  { code: '15', name: 'Tecnología y Software', cluster: 'tech_health', focus: 'QA autónomo, pipelines CI/CD asistidos, Sub-APIs y modelos propios con QLoRA.' },
  { code: '16', name: 'Agroindustria', cluster: 'ops_industry', focus: 'Trazabilidad de cadena productiva, control de insumos y proyección operativa.' },
  { code: '17', name: 'Industrial', cluster: 'ops_industry', focus: 'Digitalización de catálogos CAD/CET, especificaciones OFDA XML y compras B2B.' },
  { code: '18', name: 'Banca', cluster: 'finance_legal', focus: 'Cumplimiento normativo, análisis crediticio gobernado y prevención de fraude.' },
  { code: '19', name: 'Gobierno', cluster: 'commerce_public', focus: 'Gestión documental trazable, atención ciudadana y despliegue local air-gapped.' },
  { code: '20', name: 'Turismo', cluster: 'commerce_public', focus: 'Orquestación de reservas, itinerarios multicanal y soporte en tiempo real.' },
  { code: '21', name: 'Automoción', cluster: 'ops_industry', focus: 'Gestión de repuestos, catálogos técnicos de ensamblaje y red de concesionarios.' },
  { code: '22', name: 'Farmacéutica', cluster: 'tech_health', focus: 'Documentación regulatoria, control de lotes y búsqueda técnica sobre RAG privado.' },
  { code: '23', name: 'Outsourcing', cluster: 'ops_industry', focus: 'Automatización de back-office de alto volumen con supervisión Human-in-the-Loop.' },
  { code: '24', name: 'Customer Service', cluster: 'commerce_public', focus: 'Agentes de voz y texto de baja latencia conectados directamente a tus herramientas.' },
];

const CLUSTERS: { id: Cluster; label: string }[] = [
  { id: 'all', label: 'All Sectors (24)' },
  { id: 'finance_legal', label: 'Finance & Legal' },
  { id: 'ops_industry', label: 'Operations & Industry' },
  { id: 'tech_health', label: 'Tech & Healthcare' },
  { id: 'commerce_public', label: 'Commerce & Public' },
];

export default function IndustriesPage() {
  const [activeCluster, setActiveCluster] = useState<Cluster>('all');
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const textColor = isDark ? '#ffffff' : '#111111';
  const subtextColor = isDark ? '#a1a1aa' : '#555555';
  const borderLine = isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.12)';
  const cardBg = isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)';
  const monoFont = "'SF Mono', Monaco, 'Courier New', monospace";

  const filteredSectors =
    activeCluster === 'all' ? SECTORS : SECTORS.filter((s) => s.cluster === activeCluster);

  const philosophyPillars = [
    {
      icon: <FiTerminal style={{ color: textColor }} size={18} />,
      title: 'La Aplicación Real',
      desc: 'No vendemos chatbots genéricos. Diseñamos el harness operativo que conecta la IA con tus reglas de negocio, ERPs y bases de datos reales.',
    },
    {
      icon: <FiLayers style={{ color: textColor }} size={18} />,
      title: '¿Qué Automatizar?',
      desc: 'Auditamos cada cuello de botella antes de escribir código para automatizar únicamente los procesos repetitivos con mayor retorno operativo.',
    },
    {
      icon: <FiCpu style={{ color: textColor }} size={18} />,
      title: 'IA Donde Tiene Sentido',
      desc: 'Combinamos lógica determinista para validaciones críticas con modelos de lenguaje o QLoRA para interpretación, extracción y síntesis.',
    },
    {
      icon: <FiShield style={{ color: textColor }} size={18} />,
      title: 'Arquitectura y Evolución',
      desc: 'Sistemas modulares preparados para escalar, auditarse con trazabilidad total y operar en nube privada o hardware local air-gapped.',
    },
  ];

  return (
    <>
      <Header />
      <BackgroundWrapper theme={theme}>
        <div
          className="industries-root"
          style={{
            minHeight: '100vh',
            width: '100%',
            overflowX: 'hidden',
            position: 'relative',
            zIndex: 10,
          }}
        >
          {/* SECTION 1: HERO & PREMISE (Full-width Home Style) */}
          <section
            className="industries-section-block"
            style={{
              width: '100%',
              borderBottom: `1px solid ${borderLine}`,
              padding: '132px clamp(20px, 4.5vw, 64px) 4.5rem clamp(20px, 4.5vw, 64px)',
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '16px',
                paddingBottom: '1.75rem',
                marginBottom: '2.5rem',
                borderBottom: `1px solid ${borderLine}`,
              }}
            >
              <div
                style={{
                  fontFamily: monoFont,
                  fontSize: '11px',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: subtextColor,
                  fontWeight: 600,
                }}
              >
                ENTERPRISE SECTORS // GLYNNE B2B ARCHITECTURE
              </div>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '7px 14px',
                  borderRadius: '999px',
                  backgroundColor: isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.03)',
                  border: `1px solid ${borderLine}`,
                  fontFamily: monoFont,
                  fontSize: '11px',
                  color: subtextColor,
                }}
              >
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: isDark ? '#ffffff' : '#111111',
                  }}
                />
                <span>24+ SECTORS // AUDIT BEFORE AI</span>
              </div>
            </div>

            <div style={{ maxWidth: '940px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h1
                className="industries-hero-title"
                style={{
                  margin: 0,
                  fontSize: 'clamp(30px, 4.2vw, 52px)',
                  fontWeight: 400,
                  lineHeight: 1.1,
                  letterSpacing: '-0.03em',
                  color: textColor,
                }}
              >
                Autonomous AI Architectures Tailored for High-Scale Sectors
              </h1>

              <p
                style={{
                  margin: 0,
                  fontSize: 'clamp(14.5px, 1.2vw, 16px)',
                  lineHeight: 1.65,
                  color: subtextColor,
                  fontWeight: 300,
                  maxWidth: '820px',
                }}
              >
                Every industry has unique compliance rules, data bottlenecks, and legacy workflows. GLYNNE engineers
                custom <strong style={{ color: textColor, fontWeight: 500 }}>AI Harnesses</strong>, specialized{' '}
                <strong style={{ color: textColor, fontWeight: 500 }}>MCP tool protocols</strong>, and private{' '}
                <strong style={{ color: textColor, fontWeight: 500 }}>QLoRA / GGUF</strong> deployments tailored to
                real enterprise operations.
              </p>
            </div>
          </section>

          {/* SECTION 2: FILTERABLE 24-SECTOR GRID */}
          <section
            className="industries-section-block"
            style={{
              width: '100%',
              borderBottom: `1px solid ${borderLine}`,
              padding: '4rem clamp(20px, 4.5vw, 64px)',
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '16px',
                marginBottom: '2rem',
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: monoFont,
                    fontSize: '11px',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: subtextColor,
                    marginBottom: '6px',
                    fontWeight: 600,
                  }}
                >
                  SECTOR COVERAGE // 24 VERTICALS
                </div>
                <h2
                  style={{
                    margin: 0,
                    fontSize: 'clamp(22px, 2.6vw, 32px)',
                    fontWeight: 400,
                    letterSpacing: '-0.02em',
                    color: textColor,
                  }}
                >
                  Operational Automation by Industry
                </h2>
              </div>

              {/* Filter Pills */}
              <div className="industries-filter-row" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {CLUSTERS.map((c) => {
                  const active = activeCluster === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setActiveCluster(c.id)}
                      style={{
                        padding: '7px 14px',
                        borderRadius: '999px',
                        border: active ? 'none' : `1px solid ${borderLine}`,
                        backgroundColor: active
                          ? isDark
                            ? '#ffffff'
                            : '#111111'
                          : isDark
                            ? 'rgba(255, 255, 255, 0.03)'
                            : 'rgba(0, 0, 0, 0.03)',
                        color: active ? (isDark ? '#000000' : '#ffffff') : subtextColor,
                        fontSize: '12px',
                        fontWeight: active ? 600 : 400,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {c.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1.1rem',
              }}
            >
              {filteredSectors.map((sector) => (
                <div
                  key={sector.code}
                  style={{
                    backgroundColor: cardBg,
                    border: `1px solid ${borderLine}`,
                    padding: '1.2rem',
                    borderRadius: '4px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    transition: 'border-color 0.25s ease, transform 0.25s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = isDark
                      ? 'rgba(255, 255, 255, 0.35)'
                      : 'rgba(0, 0, 0, 0.3)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = borderLine;
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <FiBriefcase size={14} style={{ color: subtextColor, flexShrink: 0 }} />
                      <h3
                        style={{
                          margin: 0,
                          fontSize: '13.5px',
                          fontWeight: 600,
                          color: textColor,
                        }}
                      >
                        {sector.name}
                      </h3>
                    </div>
                    <span
                      style={{
                        fontFamily: monoFont,
                        fontSize: '10px',
                        color: subtextColor,
                      }}
                    >
                      {sector.code}
                    </span>
                  </div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '12px',
                      lineHeight: 1.55,
                      color: subtextColor,
                      fontWeight: 300,
                    }}
                  >
                    {sector.focus}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 3: GLYNNE PHILOSOPHY & NEXT STEPS */}
          <section
            className="industries-section-block"
            style={{
              width: '100%',
              padding: '4rem clamp(20px, 4.5vw, 64px) 5rem clamp(20px, 4.5vw, 64px)',
              boxSizing: 'border-box',
            }}
          >
            <div style={{ marginBottom: '2rem', maxWidth: '820px' }}>
              <div
                style={{
                  fontFamily: monoFont,
                  fontSize: '11px',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: subtextColor,
                  marginBottom: '6px',
                  fontWeight: 600,
                }}
              >
                GLYNNE PHILOSOPHY // ENGINEERING PRINCIPLES
              </div>
              <h2
                style={{
                  margin: 0,
                  fontSize: 'clamp(22px, 2.6vw, 32px)',
                  fontWeight: 400,
                  letterSpacing: '-0.02em',
                  color: textColor,
                }}
              >
                How We Deploy AI Across Any Industry
              </h2>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1.25rem',
                marginBottom: '2.5rem',
              }}
            >
              {philosophyPillars.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: cardBg,
                    border: `1px solid ${borderLine}`,
                    padding: '1.25rem',
                    borderRadius: '4px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {item.icon}
                    <h3
                      style={{
                        margin: 0,
                        fontSize: '13px',
                        fontWeight: 600,
                        color: textColor,
                      }}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '12px',
                      lineHeight: 1.55,
                      color: subtextColor,
                      fontWeight: 300,
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <Link
                href="/Servex_solution"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '11px 20px',
                  borderRadius: '999px',
                  backgroundColor: isDark ? '#ffffff' : '#111111',
                  color: isDark ? '#000000' : '#ffffff',
                  fontSize: '13px',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                <FiCheckCircle size={14} />
                <span>See Servex US Case Study</span>
                <FiArrowRight size={14} />
              </Link>

              <Link
                href="/AX_voice"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '11px 20px',
                  borderRadius: '999px',
                  backgroundColor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)',
                  border: `1px solid ${borderLine}`,
                  color: textColor,
                  fontSize: '13px',
                  fontWeight: 500,
                  textDecoration: 'none',
                }}
              >
                <span>Talk to AX Voice</span>
              </Link>

              <Link
                href="/contact"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '11px 20px',
                  borderRadius: '999px',
                  backgroundColor: isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.03)',
                  border: `1px solid ${borderLine}`,
                  color: textColor,
                  fontSize: '13px',
                  fontWeight: 500,
                  textDecoration: 'none',
                }}
              >
                <span>Schedule Architecture Session</span>
              </Link>
            </div>
          </section>

          <Footer />
        </div>
      </BackgroundWrapper>

      <style>{`
        @media (max-width: 700px) {
          .industries-section-block {
            padding: 3rem 1.15rem !important;
          }
          .industries-root .industries-section-block:first-child {
            padding-top: 96px !important;
          }
          .industries-filter-row {
            flex-wrap: nowrap !important;
            overflow-x: auto !important;
            width: 100% !important;
            padding-bottom: 4px !important;
          }
        }
      `}</style>
    </>
  );
}
