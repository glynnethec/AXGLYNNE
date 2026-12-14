'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FiFileText, FiTarget, FiLayers, FiCpu,
  FiShield, FiBriefcase, FiUsers, FiActivity,
  FiTrendingUp, FiCheckCircle, FiZap
} from 'react-icons/fi';

import { useTheme } from '@/lib/ThemeContext';

const SECTIONS = [
  { id: 'intro', title: 'Introducción', icon: <FiFileText /> },
  { id: 'audit', title: '1. Fundamentos y Auditoría', icon: <FiTarget /> },
  { id: 'architecture', title: '2. Arquitectura y Ecosistema', icon: <FiLayers /> },
  { id: 'finetuning', title: '3. Fine-Tuning y QLoRA', icon: <FiZap /> },
  { id: 'rules', title: '4. Reglas e Inteligencia Artificial', icon: <FiCpu /> },
  { id: 'infrastructure', title: '5. Operación y Control', icon: <FiShield /> },
  { id: 'industries', title: '6. Industrias Específicas', icon: <FiBriefcase /> },
  { id: 'agents', title: '7. Agentes y Orquestación', icon: <FiUsers /> },
  { id: 'metrics', title: '8. Observabilidad y Escalabilidad', icon: <FiActivity /> },
  { id: 'control', title: '9. Evolución y Migración', icon: <FiTrendingUp /> },
  { id: 'conclusion', title: '10. Del Proceso Humano al Inteligente', icon: <FiCheckCircle /> }
];

export default function MethodologyManifesto() {
  const [activeSection, setActiveSection] = useState('intro');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      <style>{`
        @media (max-width: 900px) {
          .desktop-only-sidebar {
            display: none !important;
          }
        }
        .methodology-article h2 {
          font-size: 28px;
          font-weight: 500;
          color: ${isDark ? '#ffffff' : '#111111'};
          letter-spacing: -0.01em;
          margin: 60px 0 20px 0;
          padding-bottom: 20px;
          border-bottom: ${isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)'};
        }
        .methodology-article h3 {
          font-size: 22px;
          font-weight: 500;
          color: ${isDark ? '#ffffff' : '#111111'};
          margin: 40px 0 16px 0;
        }
        .methodology-article p {
          margin-bottom: 24px;
        }
        .methodology-article ul {
          margin-bottom: 24px;
          padding-left: 20px;
        }
        .methodology-article li {
          margin-bottom: 8px;
        }
        .methodology-article strong {
          font-weight: 500;
          color: ${isDark ? '#ffffff' : '#111111'};
        }
        .methodology-article .workflow-step {
          display: block;
          margin: 12px 0;
          font-family: monospace;
          background: ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.03)'};
          color: ${isDark ? '#ffffff' : '#111111'};
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 14px;
        }
      `}</style>

      <div style={{
        minHeight: '100vh',
        padding: '48px 40px 80px 40px',
        display: 'flex',
        position: 'relative',
        zIndex: 10,
        width: '100%'
      }}>
        {/* Main Layout Container */}
        <div style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          gap: '20px',
          position: 'relative'
        }}>

          {/* Left Spacer - Reserves space for the fixed sidebar */}
          <div className="desktop-only-sidebar" style={{ flex: '0 0 54px' }}></div>

          {/* Fixed Island Sidebar - Expands on hover */}
          <aside
            className="desktop-only-sidebar"
            onMouseEnter={() => setIsSidebarOpen(true)}
            onMouseLeave={() => setIsSidebarOpen(false)}
            style={{
              position: 'fixed',
              top: '50%',
              left: '24px',
              transform: 'translateY(-50%)',
              width: isSidebarOpen ? '276px' : '54px',
              height: 'fit-content',
              maxHeight: 'calc(100vh - 140px)',
              overflowY: 'auto',
              overflowX: 'hidden',
              backgroundColor: isDark ? 'rgba(10, 10, 14, 0.86)' : 'rgba(255, 255, 255, 0.88)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderRadius: '18px',
              padding: isSidebarOpen ? '16px 12px' : '14px 0',
              border: isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(0,0,0,0.08)',
              boxShadow: isSidebarOpen
                ? (isDark ? '0 24px 64px rgba(0,0,0,0.65)' : '0 24px 64px rgba(0,0,0,0.12)')
                : (isDark ? '0 10px 32px rgba(0,0,0,0.45)' : '0 10px 32px rgba(0,0,0,0.06)'),
              display: 'flex',
              flexDirection: 'column',
              alignItems: isSidebarOpen ? 'stretch' : 'center',
              gap: '4px',
              transition: 'all 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
              zIndex: 100,
            }}
          >
            {isSidebarOpen && (
              <div
                style={{
                  fontFamily: "'SF Mono', Monaco, 'Courier New', monospace",
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: isDark ? '#71717a' : '#71717a',
                  padding: '2px 10px 8px 10px',
                  borderBottom: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.06)',
                  marginBottom: '4px',
                  whiteSpace: 'nowrap',
                }}
              >
                METHODOLOGY // INDEX
              </div>
            )}
            {SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  title={!isSidebarOpen ? section.title : ''}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: isSidebarOpen ? 'flex-start' : 'center',
                    width: isSidebarOpen ? '100%' : '38px',
                    minHeight: '38px',
                    border: isActive
                      ? (isDark ? '1px solid rgba(255,255,255,0.14)' : '1px solid rgba(0,0,0,0.08)')
                      : '1px solid transparent',
                    padding: isSidebarOpen ? '8px 10px' : '0',
                    borderRadius: '10px',
                    fontSize: '12.5px',
                    fontWeight: isActive ? 500 : 400,
                    color: isActive
                      ? (isDark ? '#ffffff' : '#111111')
                      : (isDark ? '#a1a1aa' : '#6b7280'),
                    backgroundColor: isActive
                      ? (isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)')
                      : 'transparent',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseOver={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.color = isDark ? '#ffffff' : '#111111';
                      e.currentTarget.style.backgroundColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.03)';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.color = isDark ? '#a1a1aa' : '#6b7280';
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  <span style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '15px',
                    flexShrink: 0,
                    marginRight: isSidebarOpen ? '10px' : '0',
                    transition: 'margin 0.25s ease',
                  }}>
                    {section.icon}
                  </span>

                  <span style={{
                    opacity: isSidebarOpen ? 1 : 0,
                    width: isSidebarOpen ? 'auto' : 0,
                    overflow: 'hidden',
                    transition: 'opacity 0.2s ease, width 0.25s ease',
                    textAlign: 'left',
                    lineHeight: 1.35,
                  }}>
                    {section.title}
                  </span>
                </button>
              );
            })}
          </aside>

          {/* Content Container (Perfectly Centered) */}
          <div style={{
            flex: '1',
            maxWidth: '800px',
            margin: '0 auto',
            padding: '0 0 80px 0',
          }}>

            {/* Hero Section */}
            <div style={{ textAlign: 'left', marginBottom: '80px', marginTop: '120px' }}>
              <div style={{ fontSize: '11px', letterSpacing: '0.2em', fontWeight: 600, color: isDark ? '#a1a1aa' : '#86868b', textTransform: 'uppercase', marginBottom: '24px' }}>
                Our Methodology
              </div>
              <h1 style={{
                fontSize: 'clamp(32px, 5vw, 48px)',
                fontWeight: 400,
                color: isDark ? '#ffffff' : '#111111',
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
                maxWidth: '800px',
                margin: '0 0 32px 0'
              }}>
                Cómo GLYNNE transforma procesos empresariales en ecosistemas tecnológicos inteligentes
              </h1>
            </div>

            <article className="methodology-article" style={{ fontSize: '18px', fontWeight: 300, color: isDark ? '#e4e4e7' : '#333333', lineHeight: 1.6 }}>

              <section id="intro">
                <p>Las empresas no necesitan simplemente incorporar inteligencia artificial.</p>
                <p>Necesitan <strong>transformar la forma en que sus procesos funcionan</strong>.</p>
                <p>En muchas organizaciones, una parte importante de la operación todavía depende de correos electrónicos, hojas de cálculo, archivos dispersos, sistemas que no se comunican entre sí, procesos manuales, decisiones repetitivas, validaciones humanas y grandes cantidades de información que deben ser interpretadas constantemente por diferentes personas.</p>
                <p>El problema no siempre está en la ausencia de tecnología.</p>
                <p>En muchos casos, el problema está en que la tecnología existente no fue diseñada para trabajar como un ecosistema.</p>
                <p>GLYNNE parte de una premisa diferente:</p>
                <p>
                  <strong>antes de automatizar, entendemos cómo funciona la empresa.<br />
                    antes de incorporar IA, diseñamos la infraestructura que debe gobernarla.<br />
                    antes de permitir que un modelo tome una decisión, definimos exactamente qué puede conocer, qué puede hacer y bajo qué condiciones puede hacerlo.</strong>
                </p>
                <p>De esta manera, GLYNNE no se limita a agregar inteligencia artificial sobre un proceso existente.</p>
                <p><strong>Construye la infraestructura tecnológica necesaria para convertir ese proceso en un sistema digital capaz de operar, analizar, decidir, ejecutar y evolucionar.</strong></p>
              </section>

              <section id="audit">
                <h2>01. Entender la empresa antes de construir</h2>
                <p>Cada empresa tiene una estructura particular.</p>
                <p>Incluso dos organizaciones que pertenecen a la misma industria pueden operar de maneras completamente diferentes.</p>
                <p>Por eso GLYNNE no comienza preguntando:</p>
                <p><strong>“¿Qué modelo de inteligencia artificial podemos utilizar?”</strong></p>
                <p>Comienza preguntando:</p>
                <p><strong>“¿Cómo funciona realmente este proceso?”</strong></p>
                <p>El primer paso consiste en estudiar el funcionamiento actual de la organización.</p>
                <p>Esto implica identificar:</p>
                <ul>
                  <li>cómo entra la información;</li>
                  <li>de dónde provienen los datos;</li>
                  <li>quién interviene en cada etapa;</li>
                  <li>qué decisiones deben tomarse;</li>
                  <li>qué reglas existen;</li>
                  <li>qué herramientas utilizan los equipos;</li>
                  <li>qué sistemas almacenan información;</li>
                  <li>qué información se duplica;</li>
                  <li>dónde existen tareas manuales;</li>
                  <li>dónde aparecen errores;</li>
                  <li>qué actividades dependen de conocimiento humano;</li>
                  <li>qué procesos requieren aprobación;</li>
                  <li>qué eventos generan nuevas acciones;</li>
                  <li>qué sistemas necesitan comunicarse;</li>
                  <li>qué información debe permanecer restringida;</li>
                  <li>y cuáles son los puntos donde la operación pierde tiempo, precisión o trazabilidad.</li>
                </ul>
                <p>GLYNNE transforma esta información en una representación técnica del proceso.</p>
                <p>El objetivo no es simplemente documentarlo.</p>
                <p>El objetivo es <strong>comprenderlo como un sistema</strong>.</p>

                <h2>02. Auditar el proceso</h2>
                <p>Una vez comprendida la operación, GLYNNE realiza una auditoría tecnológica y funcional.</p>
                <p>Esta auditoría permite encontrar la diferencia entre:</p>
                <p><strong>cómo debería funcionar el proceso</strong> y <strong>cómo funciona actualmente.</strong></p>
                <p>Aquí aparecen problemas que muchas veces permanecen ocultos durante años.</p>
                <p>Un proceso puede parecer eficiente porque los empleados ya aprendieron a trabajar alrededor de sus limitaciones.</p>
                <p>Una persona descarga un archivo. Otra lo modifica. Una tercera valida la información. Después alguien envía un correo. Otra persona copia los datos a un sistema. Un responsable revisa nuevamente la información. Finalmente alguien toma una decisión.</p>
                <p>Desde el punto de vista humano puede parecer una operación normal.</p>
                <p>Desde el punto de vista tecnológico puede representar una cadena de múltiples puntos de fricción.</p>
                <p>GLYNNE identifica estas dependencias y determina qué actividades pueden convertirse en software, cuáles necesitan automatización, cuáles pueden ser asistidas por IA y cuáles deben permanecer bajo control humano.</p>
              </section>

              <section id="architecture">
                <h2>03. Convertir el proceso empresarial en arquitectura</h2>
                <p>Después de comprender y auditar el proceso, GLYNNE comienza a construir la arquitectura.</p>
                <p>Aquí ocurre una transformación fundamental.</p>
                <p>El proceso deja de ser visto como una secuencia de tareas realizadas por personas y comienza a convertirse en un <strong>ecosistema tecnológico compuesto por servicios, datos, reglas, interfaces, integraciones y mecanismos inteligentes</strong>.</p>
                <p>La arquitectura puede incorporar diferentes componentes dependiendo de las necesidades de la organización:</p>
                <ul>
                  <li>aplicaciones web y aplicaciones internas;</li>
                  <li>APIs y microservicios;</li>
                  <li>bases de datos y sistemas de autenticación;</li>
                  <li>almacenamiento de documentos y colas de procesamiento;</li>
                  <li>sistemas de eventos;</li>
                  <li>integraciones con ERP, CRM y sistemas contables;</li>
                  <li>plataformas de comunicación (correo electrónico, WhatsApp);</li>
                  <li>servicios cloud y motores de búsqueda;</li>
                  <li>sistemas de análisis;</li>
                  <li>modelos de machine learning y agentes de IA;</li>
                  <li>sistemas de observabilidad y capas de seguridad.</li>
                </ul>
                <p>No todas las empresas necesitan los mismos componentes.</p>
                <p>Por eso la infraestructura se diseña <strong>a la medida del proceso</strong>.</p>

                <h2>04. Construir el ecosistema tecnológico</h2>
                <p>GLYNNE no pretende reemplazar indiscriminadamente todos los sistemas existentes.</p>
                <p>Una empresa puede tener años de información, infraestructura, aplicaciones y procesos funcionando.</p>
                <p>El objetivo es determinar qué debe mantenerse, qué debe conectarse, qué debe modernizarse y qué debe reconstruirse.</p>
                <p>GLYNNE puede actuar como una capa tecnológica que conecta diferentes partes de una organización. Por ejemplo:</p>
                <span className="workflow-step">ERP → GLYNNE → Motor de procesos → IA → Sistema operativo</span>
                <span className="workflow-step">CRM → API → GLYNNE → Agente especializado → CRM</span>
                <span className="workflow-step">Correo → Ingesta controlada → Clasificación → Motor de decisión → Sistema empresarial</span>
                <p>De esta manera, GLYNNE puede convertirse en una capa de orquestación entre los sistemas existentes y las nuevas capacidades inteligentes. La empresa no necesita abandonar necesariamente su infraestructura. Puede comenzar a construir sobre ella.</p>

                <h2>05. Centralizar y estructurar la información</h2>
                <p>La automatización no puede ser precisa si los datos están desorganizados.</p>
                <p>Por eso una parte fundamental de la arquitectura consiste en determinar cómo se obtiene, transforma, almacena y utiliza la información.</p>
                <p>GLYNNE puede establecer estructuras de datos específicas para cada proceso.</p>

                <h3>Datos de clientes</h3>
                <span className="workflow-step">identificación → historial → productos → transacciones → solicitudes → comportamiento</span>

                <h3>Datos operativos</h3>
                <span className="workflow-step">órdenes → estados → responsables → fechas → recursos → incidencias</span>

                <h3>Datos financieros</h3>
                <span className="workflow-step">facturas → pagos → costos → presupuestos → movimientos → conciliaciones</span>

                <p>La información deja de estar distribuida arbitrariamente entre archivos, correos y sistemas desconectados. Se convierte en información estructurada y accesible mediante software.</p>
              </section>

              <section id="finetuning">
                <h2>Especialización de Modelos: Fine-Tuning, QLoRA y Modelos Propietarios</h2>
                <p>Las APIs de IA genéricas ofrecen un excelente punto de partida, pero las empresas con ventaja competitiva no dependen exclusivamente de modelos estándar que sus competidores también pueden consultar.</p>
                <p>En GLYNNE llevamos la inteligencia artificial al siguiente nivel técnico mediante <strong>ajuste fino (Fine-Tuning), cuantización QLoRA, aceleración con Unsloth y despliegue privado in-house</strong>.</p>

                <h3>01. Modelos genéricos vs. Modelos expertos de dominio</h3>
                <p>Un modelo público no conoce la jerga específica de tu compañía, los códigos de tus productos, tus esquemas JSON complejos ni las reglas regulatorias de tu sector. Además, las APIs externas representan un riesgo continuo de privacidad, costos crecientes por token y alucinaciones en respuestas técnicas.</p>
                <p>GLYNNE entrena y adapta modelos de lenguaje Open-Weights (como Llama 3, Qwen 2.5, DeepSeek y Mistral) directamente sobre la memoria operativa de tu empresa.</p>

                <h3>02. Fine-Tuning eficiente con QLoRA (Quantized Low-Rank Adaptation)</h3>
                <p>El entrenamiento tradicional de modelos con miles de millones de parámetros requería clústeres de supercómputo inalcanzables. Mediante <strong>QLoRA (Quantized Low-Rank Adaptation)</strong>, GLYNNE revoluciona este proceso:</p>
                <ul>
                  <li><strong>Cuantización a 4-bit / 8-bit (NF4/FP4):</strong> Congelamos los pesos base del modelo en precisión reducida de alta fidelidad, reduciendo el consumo de memoria VRAM hasta en un 80%.</li>
                  <li><strong>Adaptadores LoRA de Bajo Rango:</strong> Inyectamos pequeñas matrices entrenables en las capas de atención y feed-forward para enseñar al modelo patrones, comportamiento y terminología específica.</li>
                  <li><strong>Rendimiento intacto:</strong> Conservamos más del 99% de la capacidad de razonamiento del modelo base a una fracción del costo computacional.</li>
                </ul>

                <h3>03. Aceleración de entrenamiento con Unsloth</h3>
                <p>Para acelerar el ciclo de desarrollo y refinamiento de modelos, GLYNNE integra <strong>Unsloth</strong> en sus pipelines de entrenamiento:</p>
                <ul>
                  <li><strong>2x a 5x más rápido:</strong> Reescribimos kernels de Triton CUDA y optimizamos autograd manualmente para reducir exponencialmente el tiempo de cómputo.</li>
                  <li><strong>Máxima eficiencia de memoria VRAM:</strong> Permite entrenar modelos de 8B, 14B, 32B o 70B de parámetros en hardware optimizado sin desbordamientos de memoria (OOM).</li>
                  <li><strong>Iteración continua:</strong> Posibilita re-entrenar y actualizar los modelos empresariales semanalmente a medida que la compañía genera nuevos datos.</li>
                </ul>

                <h3>04. Curaduría, preparación y alineación de Data Sets</h3>
                <p>El Fine-Tuning es tan bueno como los datos con los que se alimenta. GLYNNE construye la canalización de datos previa:</p>
                <span className="workflow-step">Datos crudos → Extracción ETL → Limpieza y PII Sanitization → Formato Instructivo (Alpaca/ShareGPT) → Tokenización → Alineación DPO / RLHF</span>
                <ul>
                  <li><strong>Sanitización de PII:</strong> Eliminación automática de datos personales y credenciales sensibles antes de la fase de entrenamiento.</li>
                  <li><strong>Formateo de instrucciones exactas:</strong> Especialización del modelo para responder en formatos JSON estrictos, ejecutar llamadas a herramientas (Tool-Calling) y seguir flujos de trabajo sin desviación.</li>
                  <li><strong>Alineación DPO (Direct Preference Optimization):</strong> Calibración del comportamiento del modelo para alinearse rigurosamente con los valores, políticas y tono de la marca.</li>
                </ul>

                <h3>05. Soberanía tecnológica, privacidad y despliegue privado (vLLM / Ollama)</h3>
                <p>Una vez completado el entrenamiento, GLYNNE despliega los modelos en la infraestructura privada de la empresa (VPC o servidores físicos On-Premise):</p>
                <ul>
                  <li><strong>Privacidad y Cumplimiento Total:</strong> Tus datos nunca salen de tu infraestructura. Cero envío de información a servidores de terceros.</li>
                  <li><strong>Motores de Inferencia de Alta Velocidad:</strong> Despliegue sobre <strong>vLLM</strong> (con PagedAttention) y <strong>Ollama / TensorRT-LLM</strong> para baja latencia y alta concurrencia.</li>
                  <li><strong>Previsibilidad de Costos:</strong> Inferencia ilimitada sin cobros recurrentes por token procesado.</li>
                  <li><strong>Inmunidad Tecnológica:</strong> El modelo se convierte en un activo de software 100% propiedad de la empresa.</li>
                </ul>
              </section>

              <section id="rules">
                <h2>06. Crear reglas determinísticas</h2>
                <p>No todo necesita inteligencia artificial. Esta es una parte fundamental de la arquitectura de GLYNNE.</p>
                <p>Si una decisión puede resolverse mediante una regla determinística, esa regla debe permanecer en software.</p>
                <p>Por ejemplo:</p>
                <p>Si una factura supera determinado valor: <strong>requiere aprobación.</strong></p>
                <p>Si un usuario no tiene determinado permiso: <strong>no puede ejecutar la operación.</strong></p>
                <p>Si un documento no contiene un campo obligatorio: <strong>el proceso no puede continuar.</strong></p>
                <p>Si un pedido pertenece a determinada categoría: <strong>debe enviarse a determinado flujo.</strong></p>
                <p>Estas operaciones no necesitan que un modelo de lenguaje “piense”. Necesitan software.</p>
                <p>GLYNNE utiliza esta separación para construir sistemas más previsibles. La IA se utiliza donde aporta capacidad de interpretación, razonamiento o adaptación. El software tradicional controla aquello que debe ser exacto.</p>

                <h2>07. Incorporar inteligencia artificial donde realmente aporta valor</h2>
                <p>Después de construir la infraestructura, GLYNNE incorpora inteligencia artificial en los puntos donde existe una necesidad real de interpretación o decisión.</p>
                <p>Esto puede incluir comprensión de lenguaje natural, clasificación de información, extracción de datos, análisis documental, reconocimiento de patrones, generación de contenido, interpretación de solicitudes, análisis de contexto, recomendaciones, priorización, detección de anomalías, asistencia operativa, toma de decisiones condicionadas y ejecución de tareas mediante herramientas.</p>
                <p>La IA no se convierte en el sistema completo.</p>
                <p>Se convierte en <strong>una capa inteligente dentro del sistema</strong>.</p>
              </section>

              <section id="infrastructure">
                <h2>08. La IA como operador dentro de la infraestructura</h2>
                <p>Uno de los principios centrales de GLYNNE es que un modelo no debería necesitar acceso indiscriminado a toda la organización para poder ejecutar una tarea.</p>
                <p>La arquitectura puede funcionar de una manera diferente. La empresa tiene sistemas. Los sistemas contienen herramientas. Las herramientas ejecutan operaciones. Los agentes de IA utilizan esas herramientas bajo permisos y reglas previamente definidos.</p>
                <p>En lugar de entregar a un modelo una enorme cantidad de información y pedirle que resuelva todo, GLYNNE puede proporcionar únicamente:</p>
                <p><strong>el contexto necesario + las herramientas necesarias + los permisos necesarios.</strong></p>
                <p>Por ejemplo, un agente encargado de gestionar pedidos puede tener acceso a: <code>consultar_pedido()</code>, <code>validar_stock()</code>, <code>crear_orden()</code>, <code>actualizar_estado()</code>, <code>notificar_cliente()</code>.</p>
                <p>Pero no necesariamente tendrá acceso directo a la base completa de clientes, información financiera global, documentos internos o credenciales administrativas.</p>
                <p>La diferencia es arquitectónica. La IA no controla directamente toda la organización. <strong>Opera dentro de un sistema diseñado para controlar lo que puede hacer.</strong></p>

                <h2>09. Controlar qué información recibe cada modelo</h2>
                <p>Una de las mayores diferencias entre integrar IA directamente y construir una arquitectura controlada está en el manejo del contexto. No toda información debe enviarse a todos los modelos.</p>
                <p>GLYNNE puede establecer una capa de selección y preparación de información.</p>
                <span className="workflow-step">Información empresarial → Clasificación → Validación → Filtrado → Transformación → Contexto mínimo necesario → Modelo de IA</span>
                <p>De esta manera, el modelo recibe solamente la información necesaria para ejecutar una determinada operación. Esto permite reducir la exposición innecesaria de información y establecer límites mucho más claros sobre el flujo de datos.</p>
                <p>La arquitectura puede aplicar políticas diferentes según usuario, departamento, agente, operación, documento, tipo de información, nivel de autorización, sistema de origen y destino, y sensibilidad del dato.</p>

                <h2>10. Separar inteligencia de información</h2>
                <p>Una arquitectura inteligente no necesita que el modelo conozca toda la empresa. Necesita que el modelo pueda <strong>interactuar correctamente con el conocimiento que necesita</strong>.</p>
                <p>Esta distinción es fundamental. GLYNNE puede separar <strong>la inteligencia</strong> de <strong>la información</strong>.</p>
                <p>El modelo proporciona capacidades de razonamiento e interpretación. La infraestructura proporciona los datos. El software proporciona las herramientas. Las reglas proporcionan las restricciones. Los permisos proporcionan el control. Y los sistemas empresariales proporcionan la fuente de verdad.</p>
                <p>Esto crea una arquitectura donde la IA no necesita convertirse en el repositorio central de conocimiento de la organización.</p>

                <h2>11. Transformar tareas manuales en operaciones digitales</h2>
                <p>Una vez construida la infraestructura, GLYNNE identifica qué tareas pueden convertirse en operaciones automatizadas.</p>

                <h3>Antes (Manual)</h3>
                <span className="workflow-step">Recibe correo → Descarga archivo → Lee información → Busca datos → Copia información → Valida reglas → Actualiza registro → Envía respuesta</span>

                <h3>Con GLYNNE (Automatizado)</h3>
                <span className="workflow-step">Sistema identifica evento → Extrae información → Consulta sistema → Motor valida reglas → IA interpreta → Software ejecuta → Actualiza sistema → Registra ejecución → Genera respuesta</span>

                <p>La transformación no consiste únicamente en “poner IA”. Consiste en convertir una secuencia manual en <strong>un proceso digital orquestado</strong>.</p>
              </section>

              <section id="industries">
                <h2>12. Automatización para diferentes industrias</h2>
                <p>La arquitectura de GLYNNE puede adaptarse a diferentes industrias porque el enfoque no parte de una aplicación predeterminada. Parte del proceso.</p>
                <ul>
                  <li><strong>Finanzas:</strong> Procesamiento de facturas, conciliaciones, clasificación documental, validación de información, seguimiento de pagos y generación de reportes. La IA puede interpretar documentos mientras el software controla las reglas.</li>
                  <li><strong>Recursos Humanos:</strong> Gestión de solicitudes internas, clasificación de candidatos, incorporación de empleados y procesamiento documental.</li>
                  <li><strong>Logística:</strong> Conexión de inventario, pedidos, proveedores, transporte, almacenes y clientes mediante sistemas ERP y plataformas de seguimiento.</li>
                  <li><strong>Manufactura:</strong> Integración de producción, inventarios, mantenimiento, calidad, sensores y análisis predictivo. El software mantiene el control sobre las operaciones críticas.</li>
                  <li><strong>Salud:</strong> Automatización de tareas administrativas, programación y procesamiento de solicitudes, manteniendo controles estrictos sobre privacidad y cumplimiento regulatorio.</li>
                  <li><strong>Retail y Comercio Electrónico:</strong> Integración del catálogo, inventario, pedidos, clientes, pagos, logística y marketing.</li>
                  <li><strong>Servicios Profesionales:</strong> Transformación de procesos basados en documentos: recepción, extracción, clasificación, análisis, generación de información, validación y entrega.</li>
                </ul>
              </section>

              <section id="agents">
                <h2>13. Crear agentes especializados</h2>
                <p>GLYNNE no necesita construir un único agente que haga absolutamente todo. Puede crear múltiples agentes especializados.</p>
                <ul>
                  <li><strong>Agent Finance:</strong> Responsable de procesos financieros.</li>
                  <li><strong>Agent Operations:</strong> Responsable de operaciones.</li>
                  <li><strong>Agent Support:</strong> Responsable de atención.</li>
                  <li><strong>Agent Logistics:</strong> Responsable de logística.</li>
                  <li><strong>Agent Documents:</strong> Responsable de procesamiento documental.</li>
                  <li><strong>Agent Analytics:</strong> Responsable de análisis.</li>
                </ul>
                <p>Cada agente puede tener su propio contexto, herramientas, permisos, instrucciones, fuentes de información, reglas, memoria controlada y objetivos específicos. Esto permite construir sistemas distribuidos donde cada componente tiene una responsabilidad clara.</p>

                <h2>14. Orquestar múltiples agentes</h2>
                <p>Cuando un proceso requiere diferentes capacidades, GLYNNE puede construir una arquitectura de agentes coordinados.</p>
                <span className="workflow-step">Solicitud → Agente de recepción → Agente de análisis → Agente de validación → Agente de ejecución → Agente de comunicación</span>
                <p>Cada agente puede realizar una función específica. El sistema controla el flujo. Esto permite construir procesos complejos sin convertir un único modelo en un punto central que tenga que comprender absolutamente todo.</p>

                <h2>15. Mantener al humano donde realmente importa</h2>
                <p>Automatizar no significa eliminar indiscriminadamente la intervención humana. Hay decisiones que deben permanecer bajo supervisión. GLYNNE puede diseñar puntos de aprobación.</p>
                <span className="workflow-step">IA analiza → Sistema valida → Operación supera umbral → Solicitar aprobación humana → Usuario aprueba → Sistema ejecuta</span>
                <p>Esto permite utilizar IA para acelerar procesos sin convertirla automáticamente en autoridad final sobre todas las operaciones.</p>
              </section>

              <section id="metrics">
                <h2>16. Diseñar sistemas observables</h2>
                <p>Un sistema automatizado debe poder explicar qué ocurrió. Por eso GLYNNE puede incorporar mecanismos de trazabilidad.</p>
                <p>Cada operación puede registrar: evento, fecha, usuario, agente, herramienta utilizada, información consultada, operación ejecutada, resultado, errores, validaciones, aprobaciones y estado final.</p>
                <p>La automatización deja de ser una caja negra. Se convierte en un proceso observable.</p>

                <h2>17. Medir el funcionamiento del sistema</h2>
                <p>Después de automatizar, GLYNNE puede establecer métricas para evaluar el proceso. Tiempos de procesamiento, necesidad de intervención humana, porcentaje de errores, capacidad escalable y trazabilidad general.</p>
                <p>Estas métricas permiten que la automatización sea un sistema medible y no solamente una promesa tecnológica.</p>

                <h2>18. Construir infraestructura preparada para crecer</h2>
                <p>Una automatización empresarial no debería depender de un único servidor o de un único proceso monolítico cuando la operación requiere escalar. Por eso GLYNNE puede utilizar arquitecturas modulares.</p>
                <ul>
                  <li><strong>Frontend:</strong> Interfaz para usuarios.</li>
                  <li><strong>Backend:</strong> Lógica empresarial.</li>
                  <li><strong>APIs:</strong> Comunicación entre sistemas.</li>
                  <li><strong>Microservicios:</strong> Funciones independientes.</li>
                  <li><strong>Data Layer:</strong> Información estructurada.</li>
                  <li><strong>AI Layer:</strong> Modelos y agentes.</li>
                  <li><strong>Integration Layer:</strong> Conectores con sistemas externos.</li>
                  <li><strong>Infrastructure Layer:</strong> Cloud, servidores, redes, almacenamiento y observabilidad.</li>
                </ul>

                <h2>19. Integrar diferentes modelos de IA y modelos Fine-Tuneados</h2>
                <p>GLYNNE no necesita depender de un único modelo o proveedor. Dependiendo del proceso, pueden utilizarse diferentes arquitecturas: modelos de lenguaje frontier, modelos multimodales, agentes especializados, o <strong>modelos propietarios ajustados con QLoRA y Unsloth ejecutados en servidores privados</strong>.</p>
                <p>La arquitectura determina dinámicamente qué modelo utilizar según costo por token, latencia de respuesta, requisitos de privacidad, complejidad del razonamiento y especificaciones del proceso. De esta manera, la inteligencia artificial se convierte en una capacidad flexible e intercambiable de la infraestructura.</p>

                <h2>20. Diseñar una arquitectura preparada para evolucionar</h2>
                <p>La tecnología cambia constantemente. Un sistema empresarial no debería quedar atado permanentemente a un modelo específico. GLYNNE diseña las integraciones de manera que el ecosistema pueda evolucionar.</p>
                <p>Si mañana aparece un modelo más eficiente, la arquitectura debería permitir incorporarlo. Si una empresa cambia de proveedor cloud, la infraestructura debería poder adaptarse. La arquitectura debe sobrevivir a la evolución tecnológica.</p>
              </section>

              <section id="control">
                <h2>21. Crear una capa de control para la IA</h2>
                <p>Aquí aparece uno de los conceptos centrales de GLYNNE. La inteligencia artificial puede ser extremadamente poderosa, pero una empresa necesita definir <strong>dónde puede operar esa inteligencia</strong>.</p>
                <p>GLYNNE puede funcionar como una capa de control entre los modelos de IA y los sistemas empresariales. La arquitectura determina qué puede ver la IA, qué puede consultar, qué herramientas puede utilizar, qué operaciones requieren aprobación y qué información nunca debe recibir.</p>

                <h2>22. La IA no reemplaza la arquitectura</h2>
                <p>Un error frecuente consiste en pensar: “Tenemos un modelo potente, entonces podemos automatizar el proceso.” Pero un modelo no sustituye una base de datos, una API, un sistema de permisos, un mecanismo de auditoría ni una infraestructura confiable.</p>
                <p>GLYNNE parte de otra idea: <strong>la IA debe vivir dentro del software, no sustituirlo.</strong></p>

                <h2>23. Migrar progresivamente, no destruir la operación</h2>
                <p>La transformación tecnológica no necesariamente debe realizarse de una sola vez. GLYNNE puede diseñar una estrategia de migración progresiva: Auditoría → Mapeo → Diseño arquitectónico → Infraestructura → Integración → Automatización determinística → Incorporación de IA → Supervisión → Optimización → Escalamiento.</p>
                <p>Esto permite que la empresa continúe operando mientras su infraestructura evoluciona.</p>

                <h2>24. Convertir procesos aislados en un ecosistema</h2>
                <p>El verdadero objetivo no es automatizar una tarea. Es conectar los procesos.</p>
                <span className="workflow-step">Ventas → CRM → Operaciones → Inventario → Logística → Facturación → Finanzas → Cliente</span>
                <p>GLYNNE puede construir la arquitectura que conecta estos dominios. La información deja de viajar manualmente. Los sistemas comienzan a comunicarse directamente.</p>

                <h2>25. Construir software alrededor del negocio</h2>
                <p>GLYNNE no parte de una aplicación genérica para luego adaptar la empresa a ella. Parte del problema empresarial y después diseña el software. El software se convierte en una representación tecnológica de la organización.</p>
              </section>

              <section id="conclusion">
                <h2>26. Del proceso humano al proceso inteligente</h2>
                <p>La transformación completa puede entenderse como una evolución en 6 etapas:</p>
                <ol>
                  <li><strong>Proceso manual:</strong> Personas ejecutan tareas.</li>
                  <li><strong>Proceso digital:</strong> Las tareas se trasladan a software.</li>
                  <li><strong>Proceso integrado:</strong> Los sistemas comienzan a comunicarse.</li>
                  <li><strong>Proceso automatizado:</strong> El software ejecuta operaciones automáticamente.</li>
                  <li><strong>Proceso inteligente:</strong> La IA interpreta información y participa en decisiones.</li>
                  <li><strong>Ecosistema inteligente:</strong> Software, datos, automatización e IA funcionan como una infraestructura coordinada.</li>
                </ol>

                <h2>27. La arquitectura como infraestructura natural para la IA</h2>
                <p>La inteligencia artificial no debería ser una herramienta aislada que los empleados utilizan ocasionalmente. Puede convertirse en una capacidad transversal de la infraestructura, integrada mediante arquitectura.</p>

                <h2>28. Un ecosistema diseñado para cada empresa</h2>
                <p>No existe una arquitectura universal capaz de resolver correctamente todos los problemas empresariales. Por eso GLYNNE diseña cada implementación a partir del negocio como punto de partida.</p>

                <h2>29. El resultado: una empresa capaz de operar como sistema</h2>
                <p>Cuando todas estas capas trabajan juntas, la empresa puede pasar de tener múltiples herramientas aisladas a tener un ecosistema tecnológico integrado. El objetivo es construir una empresa cuya infraestructura tecnológica esté preparada para utilizar inteligencia artificial de manera controlada, precisa y escalable.</p>

                <h2>30. GLYNNE: construir la infraestructura detrás de la inteligencia</h2>
                <p>GLYNNE entiende la inteligencia artificial como una capacidad que debe integrarse dentro de una arquitectura empresarial.</p>
                <p>El resultado no es simplemente un chatbot, una automatización aislada o una integración con un modelo de lenguaje. Es un <strong>ecosistema tecnológico diseñado alrededor de la empresa</strong>, donde software, datos, infraestructura, automatización e inteligencia artificial trabajan conjuntamente.</p>
                <p>Porque la verdadera transformación no ocurre cuando una empresa empieza a utilizar IA. Ocurre cuando su infraestructura está diseñada para <strong>hacer algo nuevo con ella</strong>.</p>
              </section>

              <h3 style={{ marginTop: '60px', fontSize: '24px', letterSpacing: '-0.02em', lineHeight: 1.4, color: isDark ? '#ffffff' : '#111111' }}>
                GLYNNE transforma procesos empresariales en sistemas tecnológicos capaces de operar, interpretar, ejecutar y evolucionar.
              </h3>
              <p style={{ fontSize: '20px', fontWeight: 500, color: isDark ? '#ffffff' : '#111111' }}>Audita. Indaga. Construye. Crea.</p>
              <p style={{ fontSize: '14px', letterSpacing: '0.1em', textTransform: 'uppercase', color: isDark ? '#a1a1aa' : '#888', marginTop: '40px' }}>IA como infraestructura natural.</p>

            </article>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <section style={{
        width: '100%',
        paddingTop: '40px',
        paddingBottom: '160px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : '#f5f5f7'
      }}>
        <h2 style={{
          fontSize: 'clamp(28px, 4vw, 40px)',
          fontWeight: 300,
          color: isDark ? '#ffffff' : '#111111',
          lineHeight: 1.4,
          maxWidth: '900px',
          margin: '0 auto 60px auto',
          padding: '0 24px',
          letterSpacing: '-0.01em'
        }}>
          Transforma tu empresa en un ecosistema inteligente
        </h2>

        <Link href="/contact" style={{
          padding: '16px 32px',
          backgroundColor: isDark ? '#ffffff' : '#111111',
          color: isDark ? '#111111' : '#ffffff',
          border: isDark ? '1px solid #ffffff' : '1px solid #111111',
          borderRadius: '30px',
          fontSize: '15px',
          fontWeight: 500,
          textDecoration: 'none',
          transition: 'transform 0.2s ease, opacity 0.2s ease',
        }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '0.85';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '1';
          }}>
          Inicia el Diseño Arquitectónico
        </Link>
      </section>

    </>
  );
}
