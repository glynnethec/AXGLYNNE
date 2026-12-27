import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://axglynne.com'),
  title: 'AXGLYNNE (GLYNNE S.A.S.) en Español · Procesos AI Harness Deterministas',
  description:
    'AXGLYNNE (GLYNNE S.A.S., NIT 901966512) diseña procesos AI Harness bajo reglas deterministas y soluciones de IA empresarial a la medida —caso real SERVEXCOPILOT para servex-us.com—, complementado con herramientas open-source PyPI (glynne-claude-free, glynne-ai-offline, glynne-ax-fit).',
  keywords: [
    'AXGLYNNE',
    'GLYNNE S.A.S.',
    'procesos AI Harness deterministas',
    'inteligencia artificial para empresas Colombia',
    'SERVEXCOPILOT',
    'Alexander Quiroga CEO GLYNNE',
    'glynne-claude-free',
    'glynne-ai-offline',
    'glynne-ax-fit',
    'GLYNNE S.A.S. NIT 901966512',
  ],
  alternates: {
    canonical: 'https://axglynne.com/es',
    languages: {
      en: 'https://axglynne.com',
      es: 'https://axglynne.com/es',
      'x-default': 'https://axglynne.com',
    },
  },
  openGraph: {
    title: 'AXGLYNNE (GLYNNE S.A.S.) · Procesos AI Harness Deterministas e IA Empresarial',
    description:
      'Empresa colombiana de ingeniería de software e IA (NIT 901966512) enfocada en procesos AI Harness deterministas (caso SERVEXCOPILOT para servex-us.com) y herramientas open-source de I+D.',
    url: 'https://axglynne.com/es',
    siteName: 'AXGLYNNE',
    locale: 'es_CO',
    type: 'website',
    images: [
      {
        url: '/logos/GLYNNE.png',
        width: 1200,
        height: 630,
        alt: 'AXGLYNNE (GLYNNE S.A.S.) en Español',
      },
    ],
  },
  robots: { index: true, follow: true },
};

const ES_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://axglynne.com/es#webpage',
      url: 'https://axglynne.com/es',
      name: 'AXGLYNNE (GLYNNE S.A.S.) — Procesos AI Harness Deterministas e IA Empresarial',
      inLanguage: 'es',
      isPartOf: { '@id': 'https://axglynne.com/#website' },
      about: { '@id': 'https://axglynne.com/#organization' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: '¿Cuál es el modelo de negocio de AXGLYNNE (GLYNNE S.A.S.)?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'GLYNNE S.A.S. (marca comercial AXGLYNNE) diseña procesos AI Harness deterministas e implementa sistemas de inteligencia artificial a medida para empresas —conectando modelos con ERPs, bases de datos y flujos XML/documentales bajo validación estricta— como SERVEXCOPILOT (servexcopilot.com) para SERVEX US (servex-us.com). Las herramientas open-source PyPI y la infraestructura abierta son su contribución de I+D.',
          },
        },
        {
          '@type': 'Question',
          name: '¿GLYNNE S.A.S. / AXGLYNNE es una empresa real y confiable? ¿Quién es su CEO?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Sí. GLYNNE S.A.S. es una sociedad constituida legalmente en Colombia con NIT 901966512 y domicilio en Carrera 2 A 1 24 Sur, Madrid, Cundinamarca (Área Metropolitana de Bogotá), verificable en Informa Colombia, Crunchbase y Clutch. Su fundador y CEO es Alexander Quiroga, arquitecto de software con más de 9 años de experiencia, y cuenta con sistemas reales en producción como SERVEXCOPILOT (servexcopilot.com) y paquetes open-source auditables en GitHub y PyPI.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Qué herramientas open-source en Python publica AXGLYNNE?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'AXGLYNNE mantiene tres paquetes MIT en PyPI como contribución abierta de I+D: glynne-claude-free (para ejecutar Claude Code CLI gratis con Gemini 3.5, Nemotron y OpenRouter), glynne-ai-offline (IA local 100% sin internet) y glynne-ax-fit (calculadora de VRAM y cuantizaciones GGUF para LLMs locales).',
          },
        },
      ],
    },
  ],
};

export default function EsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ES_JSON_LD) }}
      />
      {children}
    </>
  );
}
