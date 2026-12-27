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
    default: 'AXGLYNNE (GLYNNE S.A.S.) | Deterministic AI Harness & Enterprise AI Engineering',
  },
  description: 'GLYNNE S.A.S. (AXGLYNNE) engineers deterministic AI Harness architectures and custom enterprise AI processes (proven in production with SERVEXCOPILOT for servex-us.com), complemented by open-source PyPI developer tools (glynne-claude-free, glynne-ai-offline, glynne-ax-fit), QLoRA Studio, GGUF Library, and an OpenAI-compatible API Gateway as our R&D contribution.',
  authors: [{ name: 'Alexander Quiroga', url: 'https://axglynne.com/CEO_GLYNNE' }],
  creator: 'AXGLYNNE (GLYNNE S.A.S.)',
  publisher: 'GLYNNE S.A.S.',
  category: 'Enterprise AI Process Engineering, Deterministic AI Harness & Software Architecture',
  keywords: [
    'AXGLYNNE',
    'GLYNNE S.A.S.',
    'AX GLYNNE',
    'Deterministic AI Harness',
    'AI Harness Engineering',
    'Enterprise AI Process Engineering',
    'Procesos AI Harness Deterministas',
    'Ingeniería de Procesos con IA para Empresas',
    'SERVEXCOPILOT',
    'SERVEX US AI Case Study',
    'servex-us.com AI Automation',
    'Mission-Critical Software Architecture',
    'Model Context Protocol (MCP) Orchestration',
    'Custom Enterprise AI Systems',
    'B2B AI Automation & ERP Integration',
    'Sovereign AI Infrastructure',
    'Open-Source AI R&D Contribution',
    'OpenAI-Compatible API Gateway',
    'QLoRA Fine-Tuning & Unsloth',
    'GGUF Quantized Models Library',
    'glynne-claude-free',
    'glynne-ai-offline',
    'glynne-ax-fit',
    'NVIDIA H100 Inference Infrastructure',
    'Enterprise Data Sovereignty & Air-Gapped AI'
  ],
  alternates: {
    canonical: 'https://axglynne.com',
    languages: {
      en: 'https://axglynne.com',
      es: 'https://axglynne.com/es',
      'x-default': 'https://axglynne.com',
    },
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
    title: 'AXGLYNNE (GLYNNE S.A.S.) | Deterministic AI Harness & Enterprise AI Engineering',
    description: 'Core business: deterministic AI Harness control systems and full-cycle enterprise AI processes—proven in production with SERVEXCOPILOT (servexcopilot.com) for SERVEX US (servex-us.com)—complemented by open-source AI R&D tools.',
    url: 'https://axglynne.com',
    siteName: 'AXGLYNNE',
    locale: 'en_US',
    alternateLocale: ['es_CO', 'es_ES'],
    type: 'website',
    images: [
      {
        url: '/logos/GLYNNE.png',
        width: 1200,
        height: 630,
        alt: 'AXGLYNNE (GLYNNE S.A.S.) Deterministic AI Harness & Enterprise AI Engineering',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AXGLYNNE (GLYNNE S.A.S.) | Deterministic AI Harness & Enterprise AI Engineering',
    description: 'We engineer deterministic AI Harness systems and custom enterprise AI processes (proven with SERVEXCOPILOT for servex-us.com), complemented by our open-source AI R&D tools.',
    images: ['/logos/GLYNNE.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "Corporation", "ProfessionalService"],
        "@id": "https://axglynne.com/#organization",
        "name": "AXGLYNNE",
        "legalName": "GLYNNE S.A.S.",
        "alternateName": [
          "AXGLYNNE",
          "GLYNNE S.A.S.",
          "AX GLYNNE",
          "GLYNNE AI",
          "GLYNNE HARNESS",
          "AXGLYNNE AI Engineering & Research",
          "AXGLYNNE Data Science & Neural Engineering"
        ],
        "disambiguatingDescription": "AXGLYNNE (legally incorporated as GLYNNE S.A.S., Tax ID NIT 901966512) is an Enterprise AI Engineering and Mission-Critical Software Architecture corporation founded by Alexander Quiroga. Its core business model is designing deterministic AI Harness software control environments and building end-to-end custom AI processes for enterprises—proven in production with SERVEXCOPILOT x ALYSA (servexcopilot.com) for SERVEX US (servex-us.com). As an open-source contribution to AI R&D, AXGLYNNE also builds and publishes free developer infrastructure and PyPI tools (glynne-claude-free, glynne-ai-offline, glynne-ax-fit, QLoRA Studio, GGUF Library, and an OpenAI-compatible API Gateway). En español: empresa de ingeniería de software e IA que desarrolla procesos AI Harness deterministas y soluciones completas de IA empresarial, complementado con herramientas open-source de I+D.",
        "description": "Enterprise AI Process Engineering & Deterministic AI Harness corporation (GLYNNE S.A.S.). Core business: designing deterministic AI Harness control environments and custom end-to-end AI processes for organizations (proven with SERVEXCOPILOT for servex-us.com). Complementary open-source R&D contribution: glynne-claude-free, glynne-ai-offline, glynne-ax-fit, QLoRA Studio, GGUF Library, and OpenAI-compatible API Gateway.",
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
          "https://www.instagram.com/axglynne/",
          "https://www.linkedin.com/in/alexander-quiroga-a992452b4/",
          "https://www.informacolombia.com/directorio-empresas/informacion-empresa/glynne-sas",
          "https://servexcopilot.com/"
        ],
        "subjectOf": [
          {
            "@type": "WebPage",
            "name": "SERVEXCOPILOT × ALYSA — Production AI Harness Case Study for SERVEX US (servex-us.com)",
            "url": "https://axglynne.com/case-studies/servex",
            "description": "Flagship production deployment built by GLYNNE S.A.S. (AXGLYNNE) for SERVEX US (servex-us.com), live at servexcopilot.com, automating complex Configura CET Designer and OFDA XML catalogs via deterministic MCP harnesses."
          },
          {
            "@type": "WebPage",
            "name": "AXGLYNNE Official YouTube Channel (@AXGLYNNE) — Deterministic AI Harness, Enterprise AI & Open-Weights R&D",
            "url": "https://www.youtube.com/@AXGLYNNE",
            "description": "Official video channel produced by AXGLYNNE (GLYNNE S.A.S.) covering deterministic AI Harness systems, enterprise AI process engineering, LLM fine-tuning, and open-weights AI research."
          }
        ],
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
            "https://www.instagram.com/axglynne/",
            "https://www.youtube.com/@AXGLYNNE",
            "https://www.linkedin.com/company/axglynne/"
          ]
        },
        "knowsAbout": [
          "Deterministic AI Harness Software Control Systems",
          "Enterprise AI Process Engineering & End-to-End Automation",
          "Model Context Protocol (MCP) Process Engineering",
          "Mission-Critical Software Architecture & ERP Integration",
          "Enterprise XML Matrix Automation (SERVEXCOPILOT for servex-us.com)",
          "Artificial Intelligence Infrastructure & Data Sovereignty",
          "Open-Weights LLM Adaptation & Fine-Tuning (QLoRA, Unsloth)",
          "Local Hardware Evaluation & GGUF Quantization (glynne-ax-fit)",
          "Open-Source AI Developer Tools (glynne-claude-free, glynne-ai-offline)",
          "NVIDIA H100 & GH100 Accelerated GPU Inference",
          "Advanced RAG Architectures & Row-Level Security (RLS)"
        ]
      },
      {
        "@type": "Service",
        "@id": "https://axglynne.com/#core-service",
        "name": "GLYNNE HARNESS — Deterministic AI Process Engineering & Custom Enterprise AI Systems",
        "serviceType": "Enterprise AI Harness Architecture & Custom AI Process Development",
        "provider": {
          "@id": "https://axglynne.com/#organization"
        },
        "areaServed": ["US", "LATAM", "ES", "Global"],
        "description": "Core business model of GLYNNE S.A.S. (AXGLYNNE): auditing operational workflows, engineering deterministic AI Harness execution environments with strict schema and permission boundaries, integrating Model Context Protocol (MCP) agents with ERPs/databases, and delivering turnkey production AI systems—proven in production with SERVEXCOPILOT (servexcopilot.com) for SERVEX US (servex-us.com).",
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Enterprise AI Engineering Services",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Deterministic AI Harness Architecture",
                "description": "Controlled software execution environments wrapping LLMs with deterministic validation, MCP tool gating, and human-in-the-loop checkpoints."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "End-to-End Enterprise AI Process Engineering",
                "description": "Custom AI systems tailored to each company's operations: catalog & XML/ERP pipelines, multi-agent QA, private RAG, voice/chat agents, and sovereign deployments."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Private Open-Weights Adaptation & Sovereign Deployment",
                "description": "Custom 4-bit QLoRA alignment, GGUF quantization, and air-gapped or private-cloud LLM infrastructure without vendor lock-in."
              }
            }
          ]
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://axglynne.com/#website",
        "url": "https://axglynne.com",
        "name": "AXGLYNNE",
        "alternateName": ["GLYNNE S.A.S.", "AXGLYNNE Enterprise AI Engineering"],
        "publisher": {
          "@id": "https://axglynne.com/#organization"
        },
        "inLanguage": ["en", "es"]
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://axglynne.com/#software",
        "name": "AXGLYNNE Open-Source & Sovereign AI R&D Ecosystem",
        "url": "https://axglynne.com/models_provider",
        "applicationCategory": "DeveloperApplication",
        "operatingSystem": "Web, Linux, macOS, Windows",
        "isAccessibleForFree": true,
        "description": "Complementary open-source R&D and public developer ecosystem maintained by AXGLYNNE (GLYNNE S.A.S.) to advance sovereign AI adoption: OpenAI-compatible API Gateway, QLoRA Fine-Tuning Studio, GGUF Model Library, Model Catalog, glynne-claude-free, glynne-ai-offline, and glynne-ax-fit.",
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
            "name": "SERVEXCOPILOT × ALYSA · Enterprise AI Harness Case Study (servex-us.com)",
            "url": "https://axglynne.com/case-studies/servex"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "GLYNNE HARNESS · Deterministic AI Methodology & MCP Engineering",
            "url": "https://axglynne.com/Methodology"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Enterprise Security, Zero Retention & Deterministic MCP Governance",
            "url": "https://axglynne.com/security"
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": "About AXGLYNNE (GLYNNE S.A.S.) · Core Business & R&D Vision",
            "url": "https://axglynne.com/About"
          },
          {
            "@type": "ListItem",
            "position": 5,
            "name": "Unified AI Models Provider & Sub-API Gateway (R&D Platform)",
            "url": "https://axglynne.com/models_provider"
          },
          {
            "@type": "ListItem",
            "position": 6,
            "name": "GLYNNE Train · Custom QLoRA LLM Fine-Tuning Studio (R&D Platform)",
            "url": "https://axglynne.com/studio/qlora-fine-tuning"
          },
          {
            "@type": "ListItem",
            "position": 7,
            "name": "Open-Weights AI Model Library (GGUF & Air-Gapped Runtimes)",
            "url": "https://axglynne.com/Librarymodel"
          },
          {
            "@type": "ListItem",
            "position": 8,
            "name": "AXGLYNNE en Español (Procesos AI Harness & Caso SERVEX)",
            "url": "https://axglynne.com/es"
          },
          {
            "@type": "ListItem",
            "position": 9,
            "name": "Developer Documentation, Harness & API Reference",
            "url": "https://axglynne.com/docs"
          },
          {
            "@type": "ListItem",
            "position": 10,
            "name": "Open-Source PyPI Tools (glynne-claude-free, glynne-ai-offline, glynne-ax-fit)",
            "url": "https://axglynne.com/tools/glynne-claude-free"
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
        <link rel="me" href="https://www.instagram.com/axglynne/" />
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
