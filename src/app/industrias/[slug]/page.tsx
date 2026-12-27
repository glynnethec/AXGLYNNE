import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import BackgroundWrapper from '@/components/BackgroundWrapper';
import { FaArrowLeft, FaCheckCircle, FaIndustry, FaRocket } from 'react-icons/fa';

const INDUSTRY_DATA: Record<string, {
  title: string;
  category: string;
  summary: string;
  challenges: string[];
  solutions: string[];
  metrics: string[];
}> = {
  'atencion-al-cliente': {
    title: 'AI for Customer Service & Call Centers',
    category: 'Contact Center Systems',
    summary: 'Automate the resolution of 80% of calls and frequent inquiry tickets using ultra-low-latency AX Voice agents.',
    challenges: [
      'High staffing costs for overnight and weekend coverage.',
      'Long phone hold times that hurt customer satisfaction (NPS).',
      'Lack of synchronous integration with the customer database.'
    ],
    solutions: [
      '24/7 interactive voice phone agents in Spanish and English.',
      'RAG integration with Supabase for live inventory and order status lookups.',
      'Seamless escalation to human agents when frustration is detected.'
    ],
    metrics: [
      '-65% in support operational costs',
      'First-call resolution > 78%',
      'Response latency < 250ms'
    ]
  },
  'salud-y-clinicas': {
    title: 'AI for Healthcare, Hospitals & Clinics',
    category: 'Healthcare & Telemedicine',
    summary: 'Automated medical appointment scheduling, voice confirmation calls, and reminders without overwhelming front-desk staff.',
    challenges: [
      'High no-show rate for medical appointments.',
      'Phone line saturation during peak morning hours.',
      'Strict patient data privacy requirements (HIPAA).'
    ],
    solutions: [
      'Automated outbound calls for confirmation and rescheduling.',
      'Conversational assistant for initial triage and FAQs.',
      'End-to-end encryption and regulatory privacy compliance.'
    ],
    metrics: [
      '-40% in appointment no-show rate',
      'Simultaneous support for 1,000+ patients',
      '99.99% system availability'
    ]
  },
  'e-commerce': {
    title: 'AI for E-Commerce & Digital Retail',
    category: 'E-Commerce',
    summary: 'Personalized product recommendations, real-time shipment tracking, and conversational sales assistance.',
    challenges: [
      'Cart abandonment due to shipping or product specification questions.',
      'Repetitive inquiries about order status.',
      'Low conversion rates in traditional mobile browsing.'
    ],
    solutions: [
      'Chat and voice sales assistant integrated with Shopify, WooCommerce, and custom APIs.',
      'Automated package tracking synchronized with logistics providers.',
      'Personalized offers triggered at key purchase-intent moments.'
    ],
    metrics: [
      '+24% in conversion rate',
      'Instant response < 1 second',
      '+35% increase in average order value'
    ]
  },
  'finanzas': {
    title: 'AI for Finance, Banks & Fintechs',
    category: 'Financial Services',
    summary: 'Respectful preventive collections, balance inquiries, and fraud detection powered by language models with deterministic guardrails.',
    challenges: [
      'Intrusive traditional collection processes with low recovery rates.',
      'Security risks and leaks of sensitive financial information.',
      'High cost of managing delinquent loan portfolios.'
    ],
    solutions: [
      'AX Voice agents for courteous payment reminders.',
      'Voice biometric verification and security authentication.',
      'Private fine-tuned models operating inside the bank’s own network.'
    ],
    metrics: [
      '+32% in early-stage portfolio recovery',
      '100% compliance with regulatory scripts',
      'Full call auditing and traceability'
    ]
  },
  'educacion': {
    title: 'AI for Education & EdTech',
    category: 'Educational Institutions',
    summary: '24/7 personalized tutoring, student guidance, and admissions enrollment support.',
    challenges: [
      'Limited support outside academic hours.',
      'Loss of prospective students during enrollment seasons.',
      'Personalized attention that is hard to scale across thousands of students.'
    ],
    solutions: [
      'Conversational tutor answering course and program questions.',
      'Immediate support for enrollment leads on web and WhatsApp.',
      'Interactive conversational assessment and feedback.'
    ],
    metrics: [
      '+45% in enrollment conversion',
      '24/7 support across any time zone',
      '94% student satisfaction'
    ]
  }
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = INDUSTRY_DATA[slug];
  if (!industry) return {};
  return {
    title: `${industry.title} · Deterministic AI Harness`,
    description: `${industry.summary} Engineered by AXGLYNNE (GLYNNE S.A.S.) with deterministic AI Harness controls.`,
    alternates: { canonical: `https://axglynne.com/industrias/${slug}` },
  };
}

export default async function IndustryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const industry = INDUSTRY_DATA[slug];

  // 🔒 CRITICAL: Trigger 404 page if slug does not exist!
  if (!industry) {
    notFound();
  }

  return (
    <>
      <Header />
      <BackgroundWrapper>
        <div style={{
          minHeight: '100vh',
          padding: '140px 20px 80px 20px',
          maxWidth: '900px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 10,
          color: '#111111'
        }}>
          <Link
            href="/Industries"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: '#666',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: 500,
              marginBottom: '32px'
            }}
          >
            <FaArrowLeft size={12} />
            Back to Industries
          </Link>

          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.85)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(0, 0, 0, 0.08)',
            borderRadius: '24px',
            padding: '40px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.04)'
          }}>
            <span style={{
              fontSize: '12px',
              fontWeight: 600,
              color: '#666',
              backgroundColor: 'rgba(0,0,0,0.05)',
              padding: '6px 12px',
              borderRadius: '12px',
              display: 'inline-block',
              marginBottom: '16px'
            }}>
              {industry.category}
            </span>

            <h1 style={{ fontSize: '36px', fontWeight: 700, marginBottom: '16px', letterSpacing: '-0.02em' }}>
              {industry.title}
            </h1>

            <p style={{ fontSize: '18px', color: '#555', lineHeight: 1.6, marginBottom: '40px' }}>
              {industry.summary}
            </p>

            {/* Metrics badges */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '16px',
              marginBottom: '40px'
            }}>
              {industry.metrics.map((m, i) => (
                <div key={i} style={{ backgroundColor: 'rgba(16, 185, 129, 0.08)', padding: '16px', borderRadius: '14px', textAlign: 'center', fontWeight: 700, color: '#065f46', fontSize: '15px' }}>
                  {m}
                </div>
              ))}
            </div>

            <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '16px' }}>Industry Challenges</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '32px' }}>
              {industry.challenges.map((c, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '15px', color: '#555' }}>
                  <span style={{ color: '#ef4444', fontWeight: 700 }}>•</span> {c}
                </div>
              ))}
            </div>

            <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '16px' }}>Solution with AX GLYNNE</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '40px' }}>
              {industry.solutions.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '15px', color: '#333' }}>
                  <FaCheckCircle style={{ color: '#10b981', marginTop: '4px', flexShrink: 0 }} /> {s}
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center', paddingTop: '20px', borderTop: '1px solid rgba(0,0,0,0.08)' }}>
              <Link
                href="/contact"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '14px 28px',
                  borderRadius: '12px',
                  backgroundColor: '#111',
                  color: '#fff',
                  fontWeight: 600,
                  textDecoration: 'none'
                }}
              >
                Request a Demo for This Industry <FaRocket />
              </Link>
            </div>
          </div>
        </div>
      </BackgroundWrapper>
      <Footer />
    </>
  );
}
