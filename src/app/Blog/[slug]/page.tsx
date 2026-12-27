import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import BackgroundWrapper from '@/components/BackgroundWrapper';
import { FaArrowLeft, FaCalendarAlt, FaUser, FaClock, FaShareAlt } from 'react-icons/fa';

const BLOG_POSTS: Record<string, {
  title: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  summary: string;
  content: string;
}> = {
  'que-es-qlora-fine-tuning': {
    title: 'What Is QLoRA and Why Is It Revolutionizing Private Enterprise AI?',
    author: 'Glynne Engineering Team',
    date: 'October 5, 2026',
    readTime: '6 min read',
    category: 'Fine-Tuning & LLMs',
    summary: 'Discover how 4-bit quantization and LoRA enable training advanced language models with 90% less VRAM.',
    content: `Training large language models (LLMs) used to be an exclusive privilege of major corporations with multi-million-dollar supercomputer clusters. However, the arrival of **QLoRA (Quantized Low-Rank Adaptation)** has changed the game.

### How Does QLoRA Work?
QLoRA combines two fundamental innovations:
1. **NF4 (NormalFloat 4-bit):** A data type optimized to represent pretrained model weights in just 4 bits with no appreciable loss of accuracy.
2. **Double Quantization & Paged Optimizers:** Techniques that reduce memory spikes during backpropagation.

### Enterprise Advantages
- **Total Privacy:** Train models on confidential data without sharing it with public providers.
- **Cost Reduction:** Enables fine-tuning on commodity GPUs such as the RTX 4090 or A10G instead of expensive A100/H100 clusters.
- **Rapid Deployment:** In AX GLYNNE, you can upload your JSONL dataset and have your adapter ready in minutes.`
  },
  'latencia-agentes-de-voz': {
    title: 'How to Reduce Voice Agent Latency Below 250ms',
    author: 'AX Voice Architect',
    date: 'September 28, 2026',
    readTime: '8 min read',
    category: 'Voice & WebSockets',
    summary: 'The key to a fluid conversation between humans and AI lies in latency. We break down WebSocket architecture and high-speed TTS.',
    content: `In phone or voice conversations, humans perceive pauses longer than 400ms as awkward or jarring interruptions. To achieve a natural experience, total pipeline latency must remain below 250ms.

### The Ultra-Low-Latency Voice Pipeline
A traditional voice agent goes through three stages:
1. **STT (Speech-to-Text):** Real-time audio-to-text conversion with VAD (Voice Activity Detection).
2. **LLM Inference:** Response token generation by the language model.
3. **TTS (Text-to-Speech):** Audio synthesis via chunked streaming.

At **AX GLYNNE**, we optimize this cycle by running the LLM in token-by-token streaming mode and sending the first audio chunk to the speaker before the full text has finished generating.`
  },
  'ia-privada-empresarial': {
    title: 'Data Sovereignty: Why Your Company Should Not Use Public Models Without Guardrails',
    author: 'Security & Compliance Officer',
    date: 'September 15, 2026',
    readTime: '5 min read',
    category: 'Security & Privacy',
    summary: 'Confidential data leaks in public prompts are a critical risk. Learn how to protect your business intellectual property.',
    content: `As more employees use AI tools to draft documents, analyze contracts, and write code, the risk of leaking trade secrets skyrockets.

### Risks of Public LLMs
- **Unauthorized use of prompts:** Many public platforms use user inputs to retrain their global models.
- **Lack of auditability:** No way to know what data was sent or by whom.

### The AX GLYNNE Solution
AX GLYNNE implements a **Zero Data Retention** architecture and private models hosted in dedicated environments with military-grade encryption and SOC2 compliance.`
  }
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS[slug];
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `https://axglynne.com/Blog/${slug}` },
  };
}

export default async function BlogPostDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS[slug];

  // 🔒 CRITICAL: Trigger 404 page if slug does not exist!
  if (!post) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    author: {
      '@type': 'Person',
      name: post.author
    },
    datePublished: post.date,
    description: post.summary
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <BackgroundWrapper>
        <div style={{
          minHeight: '100vh',
          padding: '140px 20px 80px 20px',
          maxWidth: '850px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 10,
          color: '#111111'
        }}>
          <Link
            href="/Blog"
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
            Back to Blog
          </Link>

          <article style={{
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
              {post.category}
            </span>

            <h1 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, marginBottom: '20px', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              {post.title}
            </h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: '13px', color: '#666', marginBottom: '32px', paddingBottom: '20px', borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><FaUser /> {post.author}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><FaCalendarAlt /> {post.date}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><FaClock /> {post.readTime}</span>
            </div>

            <div style={{
              fontSize: '16px',
              color: '#222',
              lineHeight: 1.8,
              whiteSpace: 'pre-wrap'
            }}>
              {post.content}
            </div>
          </article>
        </div>
      </BackgroundWrapper>
      <Footer />
    </>
  );
}
