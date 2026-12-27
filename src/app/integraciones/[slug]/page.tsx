import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import BackgroundWrapper from '@/components/BackgroundWrapper';
import { FaArrowLeft, FaCheckCircle, FaCode } from 'react-icons/fa';

const INTEGRATION_DETAILS: Record<string, {
  name: string;
  category: string;
  desc: string;
  steps: string[];
  codeSnippet: string;
}> = {
  'whatsapp': {
    name: 'WhatsApp Business AI Integration',
    category: 'Messaging & Conversation',
    desc: 'Deploy AX chat and voice agents on official WhatsApp Business numbers using Meta Webhooks and Supabase.',
    steps: [
      'Create a Meta for Developers account and configure your WhatsApp Business number.',
      'Generate a Permanent Access Token and enter it in your AX GLYNNE Dashboard.',
      'Set the inbound Webhook URL to https://axglynne.com/api/v1/whatsapp/webhook.',
      'Select the fine-tuned model or AX voice agent that will handle conversations.'
    ],
    codeSnippet: `// Example Webhook Payload for WhatsApp API
POST /api/v1/whatsapp/webhook
Headers:
  Authorization: Bearer ax_live_key_9f8d...
Body:
{
  "messaging_product": "whatsapp",
  "to": "+573000000000",
  "type": "text",
  "text": { "body": "Hello, how can I help you today?" }
}`
  },
  'supabase': {
    name: 'Supabase Vector DB Integration',
    category: 'Databases & RAG',
    desc: 'Integrate Supabase as your primary storage for pgvector embeddings and user conversation history.',
    steps: [
      'Obtain your project URL and Anon/Service Role Key from the Supabase dashboard.',
      'Run the migration SQL script provided by AX GLYNNE to enable the vector extension.',
      'Configure SUPABASE_URL and SUPABASE_ANON_KEY in the Integrations section.',
      'Link your RAG collections to your AX Chat and AX Voice agents.'
    ],
    codeSnippet: `-- pgvector Initialization SQL in Supabase
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE ax_embeddings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  content text NOT NULL,
  embedding vector(1536),
  created_at timestamp with time zone DEFAULT now()
);`
  },
  'twilio': {
    name: 'Twilio Voice Gateway',
    category: 'Telephony & VOIP',
    desc: 'Route traditional phone calls directly to the AX Voice sphere using TwiML and WebSockets.',
    steps: [
      'Connect your Twilio Account SID and Auth Token in the Admin Panel.',
      'Configure the inbound call response URL with the AX Voice WebSocket address.',
      'Choose the voice engine (ElevenLabs or Edge TTS) and default language.'
    ],
    codeSnippet: `<!-- TwiML Response Template for AX Voice Stream -->
<Response>
  <Connect>
    <Stream url="wss://axglynne.com/api/v1/voice/stream" />
  </Connect>
</Response>`
  },
  'hubspot': {
    name: 'HubSpot CRM Sync',
    category: 'CRM & Sales',
    desc: 'Bi-directional synchronization of leads, AI-powered call summaries, and automated prospect qualification.',
    steps: [
      'Authorize the AX GLYNNE private app in your HubSpot portal.',
      'Map contact fields to the variables extracted by the conversational agent.',
      'Enable automatic creation of tasks and call notes after every interaction.'
    ],
    codeSnippet: `// Automated event sent to HubSpot CRM
{
  "event": "call.completed",
  "lead_email": "client@company.com",
  "summary": "The client requested a QLoRA Fine-Tuning demo for 5,000 minutes.",
  "sentiment": "Positive",
  "score": 92
}`
  },
  'python-sdk': {
    name: 'AX Python SDK Integration',
    category: 'Developers & SDKs',
    desc: 'Official Python SDK for data scientists and AI engineers. Train QLoRA adapters and run inference.',
    steps: [
      'Install the package via pip: pip install axglynne-sdk.',
      'Initialize the client with your API key.',
      'Upload your JSONL dataset and launch the Fine-Tuning job on the remote GPU.'
    ],
    codeSnippet: `from axglynne import AXClient

client = AXClient(api_key="ax_live_key_9f8d...")

# Start QLoRA training
job = client.trainer.create_job(
    base_model="unsloth/Qwen2.5-1.5B-Instruct",
    dataset_path="./dataset.jsonl",
    epochs=3
)
print(f"Job started with ID: {job.id}")`
  },
  'rest-api': {
    name: 'AX REST & Webhooks API',
    category: 'APIs & Webhooks',
    desc: 'Full RESTful API with support for Server-Sent Events (SSE) and low-latency synchronous calls.',
    steps: [
      'Generate your API credentials in the AX Dashboard.',
      'Use the POST /v1/chat/completions endpoint for text responses.',
      'Subscribe to Webhook events for background notifications.'
    ],
    codeSnippet: `curl -X POST https://axglynne.com/api/v1/chat/completions \\
  -H "Authorization: Bearer ax_live_key_9f8d..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "ax-qwen-2.5-custom",
    "messages": [{"role": "user", "content": "Hello AX"}]
  }'`
  }
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const integration = INTEGRATION_DETAILS[slug];
  if (!integration) return {};
  return {
    title: `${integration.name} · AI Harness Connector`,
    description: `${integration.desc} Engineered for deterministic enterprise workflows by AXGLYNNE (GLYNNE S.A.S.).`,
    alternates: { canonical: `https://axglynne.com/integraciones/${slug}` },
  };
}

export default async function IntegrationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const integration = INTEGRATION_DETAILS[slug];

  // 🔒 CRITICAL: Trigger 404 page if slug does not exist!
  if (!integration) {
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
            href="/integraciones"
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
            Back to Integrations Catalog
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
              {integration.category}
            </span>

            <h1 style={{ fontSize: '36px', fontWeight: 700, marginBottom: '16px', letterSpacing: '-0.02em' }}>
              {integration.name}
            </h1>

            <p style={{ fontSize: '18px', color: '#555', lineHeight: 1.6, marginBottom: '40px' }}>
              {integration.desc}
            </p>

            <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '20px' }}>
              Configuration Steps
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '40px' }}>
              {integration.steps.map((step, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '15px', color: '#333' }}>
                  <FaCheckCircle style={{ color: '#10b981', marginTop: '4px', flexShrink: 0 }} />
                  <span>{step}</span>
                </div>
              ))}
            </div>

            <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FaCode /> Integration Code / Payload
            </h3>

            <pre style={{
              backgroundColor: '#1e1e2e',
              color: '#a6adc8',
              padding: '24px',
              borderRadius: '14px',
              fontSize: '14px',
              fontFamily: 'monospace',
              overflowX: 'auto',
              lineHeight: 1.5
            }}>
              <code>{integration.codeSnippet}</code>
            </pre>
          </div>
        </div>
      </BackgroundWrapper>
      <Footer />
    </>
  );
}
