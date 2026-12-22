import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "./components/Header";
import CookieConsent from "./components/CookieConsent";
import { ThemeProvider } from "@/lib/ThemeContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://axglynne.com'),
  applicationName: 'AXGLYNNE',
  title: {
    template: '%s | AXGLYNNE (GLYNNE S.A.S.)',
    default: 'AXGLYNNE | Sovereign AI Infrastructure & Open-Weights',
  },
  description: 'Sovereign AI infrastructure by GLYNNE S.A.S.: deterministic AI Harness, OpenAI-compatible API Gateway, QLoRA Studio, GGUF library, MCP, and free PyPI developer tools (glynne-claude-free, glynne-ai-offline, glynne-ax-fit).',
  authors: [{ name: 'Alexander Quiroga', url: 'https://axglynne.com/CEO_GLYNNE' }],
  creator: 'AXGLYNNE (GLYNNE S.A.S.)',
  publisher: 'GLYNNE S.A.S.',
  category: 'AI Infrastructure, Mission-Critical Software & Research Center',
  keywords: [
    'AXGLYNNE',
    'GLYNNE S.A.S.',
    'AX GLYNNE',
    'AI Infrastructure Corporation',
    'Mission-Critical Software Architecture',
    'AI Harness Control Systems',
    'Deterministic AI Engineering',
    'AI Research Center for Developers',
    'Sovereign AI Infrastructure',
    'OpenAI-Compatible API Gateway',
    'No Vendor Lock-In AI',
    'Open-Weights Model Adaptation',
    'Free AI Models API Gateway',
    'QLoRA Fine-Tuning & Unsloth',
    'Local LLM Hardware Evaluator (glynne-ax-fit)',
    'Free Claude Code Gateway (glynne-claude-free)',
    'Offline Local AI CLI (glynne-ai-offline)',
    'Claude Code Free Gemini & Nemotron',
    'GGUF Quantized Models Library',
    'Model Context Protocol (MCP)',
    'NVIDIA H100 Inference Infrastructure',
    'Enterprise Data Sovereignty & Air-Gapped AI',
    'SERVEXcopilot AI Harness'
  ],
  alternates: {
    canonical: 'https://axglynne.com',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'AXGLYNNE | AI Infrastructure & Mission-Critical Software Architecture',
    description: 'Artificial Intelligence infrastructure, deterministic AI Harness control systems, and open-source PyPI developer tools (glynne-claude-free, glynne-ai-offline, glynne-ax-fit).',
    url: 'https://axglynne.com',
    siteName: 'AXGLYNNE',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/logos/GLYNNE.png',
        width: 1200,
        height: 630,
        alt: 'AXGLYNNE (GLYNNE S.A.S.) AI Infrastructure & Mission-Critical Software',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AXGLYNNE | AI Infrastructure & Mission-Critical Software Architecture',
    description: 'Deterministic AI Harness control systems and free PyPI developer tools: glynne-claude-free, glynne-ai-offline, glynne-ax-fit, GGUF Library, and QLoRA.',
    images: ['/logos/GLYNNE.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "Corporation"],
        "@id": "https://axglynne.com/#organization",
        "name": "AXGLYNNE",
        "legalName": "GLYNNE S.A.S.",
        "alternateName": [
          "AXGLYNNE",
          "GLYNNE S.A.S.",
          "AX GLYNNE",
          "GLYNNE AI",
          "AXGLYNNE Frontier AI Labs",
          "AXGLYNNE Open-Weights AI Research",
          "AXGLYNNE Data Science & Neural Engineering"
        ],
        "disambiguatingDescription": "AXGLYNNE (legally incorporated as GLYNNE S.A.S., Tax ID NIT 901966512) is an Artificial Intelligence infrastructure and mission-critical software architecture corporation founded by Alexander Quiroga. It specializes in deterministic AI Harness software control, Model Context Protocol (MCP) engineering, NVIDIA H100 compute, and operates an AI Research Center providing free developer tools to obtain, evaluate, and adapt open-weights models (QLoRA, GGUF, AX-FIT CLI). Distinct from and unrelated to any musical artist or entertainment entity.",
        "description": "Artificial Intelligence infrastructure and mission-critical software architecture corporation. Engineering deterministic AI Harness control systems and free open-source PyPI developer tools (glynne-claude-free, glynne-ai-offline, glynne-ax-fit, Free AI APIs, GGUF Model Library, QLoRA Studio).",
        "url": "https://axglynne.com",
        "foundingDate": "2025-05",
        "taxID": "901966512",
        "isicV4": "6201",
        "naics": "541511",
        "logo": {
          "@type": "ImageObject",
          "url": "https://axglynne.com/logos/GLYNNE.svg",
          "width": 512,
          "height": 512
        },
        "sameAs": [
          "https://www.crunchbase.com/organization/axglynne",
          "https://clutch.co/profile/axglynne",
          "https://github.com/AXGLYNNE",
          "https://huggingface.co/AXGLYNNE-AI",
          "https://www.linkedin.com/company/axglynne/",
          "https://www.youtube.com/@AXGLYNNE",
          "https://www.instagram.com/glynneai",
          "https://www.linkedin.com/in/alexander-quiroga-a992452b4/",
          "https://www.informacolombia.com/directorio-empresas/informacion-empresa/glynne-sas"
        ],
        "subjectOf": {
          "@type": "WebPage",
          "name": "AXGLYNNE Official YouTube Channel (@AXGLYNNE) — Enterprise AI, QLoRA Fine-Tuning & Open-Weights Models",
          "url": "https://www.youtube.com/@AXGLYNNE",
          "description": "Official video channel produced by AXGLYNNE (GLYNNE S.A.S.) covering LLM fine-tuning, NVIDIA H100 inference clusters, open-weights AI models, and autonomous enterprise agents."
        },
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Carrera 2 A 1 24 Sur",
          "addressLocality": "Madrid",
          "addressRegion": "Cundinamarca",
          "addressCountry": "CO"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+57-312-345-5328",
          "email": "gateway@axglynne.com",
          "contactType": "customer service",
          "availableLanguage": ["Spanish", "English"],
          "areaServed": ["US", "LATAM", "ES", "Global"]
        },
        "founder": {
          "@type": "Person",
          "@id": "https://axglynne.com/CEO_GLYNNE#person",
          "name": "Alexander Quiroga",
          "jobTitle": "CEO, Software Architect & Lead AI Engineering Researcher",
          "url": "https://axglynne.com/CEO_GLYNNE",
          "sameAs": [
            "https://www.linkedin.com/in/alexander-quiroga-a992452b4/",
            "https://www.instagram.com/glynneai",
            "https://www.youtube.com/@AXGLYNNE",
            "https://www.linkedin.com/company/axglynne/"
          ]
        },
        "knowsAbout": [
          "Artificial Intelligence Infrastructure",
          "Mission-Critical Software Architecture",
          "AI Harness Software Control Systems",
          "Model Context Protocol (MCP) Process Engineering",
          "Open-Weights LLM Adaptation & Fine-Tuning (QLoRA, Unsloth)",
          "Local Hardware Evaluation & GGUF Quantization (AX-FIT)",
          "NVIDIA H100 & GH100 Accelerated GPU Inference",
          "Free AI Developer APIs & Sub-API Gateways",
          "Enterprise XML Matrix Automation (SERVEXcopilot)",
          "Advanced RAG Architectures & Row-Level Security (RLS)",
          "Enterprise Data Sovereignty & Air-Gapped AI"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://axglynne.com/#website",
        "url": "https://axglynne.com",
        "name": "AXGLYNNE",
        "alternateName": ["GLYNNE S.A.S.", "AXGLYNNE Enterprise AI Platform"],
        "publisher": {
          "@id": "https://axglynne.com/#organization"
        },
        "inLanguage": ["es", "en"]
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://axglynne.com/#software",
        "name": "AXGLYNNE",
        "url": "https://axglynne.com",
        "applicationCategory": "DeveloperApplication",
        "operatingSystem": "Web, Linux, macOS, Windows",
        "description": "Open AI engineering platform unifying an OpenAI-compatible API Gateway, glynne-claude-free (free Claude Code CLI gateway for Gemini 3.5 & Nemotron 3.5), glynne-ai-offline (zero-internet local AI), glynne-ax-fit (hardware evaluator), GGUF library, QLoRA Studio, and MCP orchestration.",
        "publisher": {
          "@id": "https://axglynne.com/#organization"
        },
        "sameAs": [
          "https://github.com/AXGLYNNE",
          "https://huggingface.co/AXGLYNNE-AI",
          "https://pypi.org/project/glynne-claude-free/",
          "https://pypi.org/project/glynne-ai-offline/",
          "https://pypi.org/project/glynne-ax-fit/"
        ]
      },
      {
        "@type": "ItemList",
        "name": "AXGLYNNE Primary Site Navigation Sitelinks",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "GLYNNE Train · Custom QLoRA LLM Fine-Tuning Studio",
            "url": "https://axglynne.com/TrainModel"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "AI Models Directory & Inference Benchmarks (Llama, Qwen, DeepSeek, AX 5.2)",
            "url": "https://axglynne.com/ai-available"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Enterprise AI Solutions & SERVEX Case Study",
            "url": "https://axglynne.com/Servex_solution"
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": "Unified AI Models Provider & Sub-API Gateway",
            "url": "https://axglynne.com/models_provider"
          },
          {
            "@type": "ListItem",
            "position": 5,
            "name": "Open-Weights AI Model Library (GGUF & Air-Gapped Runtimes)",
            "url": "https://axglynne.com/Librarymodel"
          },
          {
            "@type": "ListItem",
            "position": 6,
            "name": "Scientific AI Research & MCP Engineering Methodology",
            "url": "https://axglynne.com/Methodology"
          },
          {
            "@type": "ListItem",
            "position": 7,
            "name": "Developer Documentation, API Reference & Quickstart",
            "url": "https://axglynne.com/docs"
          },
          {
            "@type": "ListItem",
            "position": 8,
            "name": "GLYNNE Claude Free · Free Claude Code CLI Gateway (glynne-claude-free)",
            "url": "https://axglynne.com/claude-free"
          },
          {
            "@type": "ListItem",
            "position": 9,
            "name": "GLYNNE AI-Offline · Zero-Internet Local AI CLI (glynne-ai-offline)",
            "url": "https://axglynne.com/AX_ai_offline"
          },
          {
            "@type": "ListItem",
            "position": 10,
            "name": "GLYNNE AX-FIT · Hardware & GGUF Evaluator CLI (glynne-ax-fit)",
            "url": "https://axglynne.com/AXfit_hardware_evaluator"
          }
        ]
      }
    ]
  };

  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="me" href="https://github.com/AXGLYNNE" />
        <link rel="me" href="https://huggingface.co/AXGLYNNE-AI" />
        <link rel="me" href="https://www.crunchbase.com/organization/axglynne" />
        <link rel="me" href="https://clutch.co/profile/axglynne" />
        <link rel="me" href="https://www.linkedin.com/company/axglynne/" />
        <link rel="me" href="https://www.youtube.com/@AXGLYNNE" />
        <link rel="me" href="https://www.instagram.com/glynneai" />
      </head>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <Header />
          {children}
          <CookieConsent />
        </ThemeProvider>
      </body>
    </html>
  );
}
