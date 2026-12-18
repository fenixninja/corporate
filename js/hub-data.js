/* Catálogo modular de suites de corporate.fenix.ninja
   Para añadir una nueva plataforma corporativa, agrega un objeto en `suites`. */

window.CORPORATE_HUB = {
  categories: [
    { id: 'all', label: 'Todas las suites' },
    { id: 'roi', label: 'FinOps & ROI' },
    { id: 'compliance', label: 'Regulación & EU AI Act' },
    { id: 'architecture', label: 'Arquitectura & Agentes' }
  ],

  suites: [
    {
      id: 'roi-ai',
      code: 'SUITE 01',
      name: 'ROI-AI',
      subtitle: 'Plataforma Ejecutiva de ROI, FinOps y Arquitectura para Agentes',
      status: 'LIVE · PRODUCCIÓN',
      domain: 'roi-ai.corporate.fenix.ninja',
      url: 'https://roi-ai.corporate.fenix.ninja/',
      repoUrl: 'https://github.com/fenixninja/ROI-AI',
      categories: ['roi', 'architecture', 'compliance'],
      summary:
        'Marco interactivo para pasar de pilotos aislados a despliegues de apps y agentes de IA en producción con retorno medible. Modela el multiplicador de tokens agéntico, el cost-to-serve y la gobernanza antes de comprometer presupuesto.',
      specs: [
        { label: 'Simulador', value: 'FinOps 36 meses + Payback' },
        { label: 'Ejecución', value: 'Sprint IA 5 días + Roadmap 30-60-90' },
        { label: 'Auditoría', value: 'Traza append-only + Matriz HITL' },
        { label: 'Audio', value: '74 cápsulas interactivas + CC' }
      ],
      highlights: [
        'Simulador FinOps a 36 meses con Model Routing, Prompt Caching y multiplicador agéntico.',
        'Asistente de arquitectura y runtime (Determinista vs. Workflow vs. Multi-agente) + anti vendor lock-in.',
        'Cartera editable de casos de uso con exportación CSV, 12 prompts de producción y glosario de 24 términos.'
      ],
      quickLinks: [
        { label: 'Abrir ROI-AI ↗', url: 'https://roi-ai.corporate.fenix.ninja/', primary: true },
        { label: 'Repositorio GitHub ↗', url: 'https://github.com/fenixninja/ROI-AI', primary: false }
      ],
      tags: ['ROI', 'FinOps', 'BUILD-LAUNCH-MANAGE', 'Sprint 5 días', 'HITL', 'Audio Briefing']
    },
    {
      id: 'europa',
      code: 'SUITE 02',
      name: 'EU AI Act · Europa',
      subtitle: 'Plataforma Interactiva del Reglamento de IA de la Unión Europea',
      status: 'LIVE · PRODUCCIÓN',
      domain: 'europa.fenix.ninja',
      url: 'https://europa.fenix.ninja/',
      repoUrl: 'https://github.com/fenixninja/europa-fenix-ninja',
      categories: ['compliance', 'architecture'],
      summary:
        'Suite 100 % client-side (0 datos enviados a terceros) para clasificar sistemas de IA, autoevaluar los 12 checklists oficiales de AESIA/SEDIA, preparar notificaciones legales y auditar cumplimiento directamente desde el IDE.',
      specs: [
        { label: 'Contenido', value: '16 Módulos · Dual Legal / ML' },
        { label: 'Checklists', value: '508 medidas (12 Checklists AESIA)' },
        { label: 'Integración', value: 'Servidor eu-ai-act-mcp (7 tools)' },
        { label: 'Audio', value: '33 cápsulas interactivas + CC' }
      ],
      highlights: [
        'Clasificador de Riesgo y Rol RIA (Art. 2, reclasificación Art. 25, FRIA) y Matriz de Riesgos 5×5 (Art. 9).',
        'Asistente de Notificación y Registro (AESIA · SEDIA · Registro UE) con plantillas Anexo IV y Art. 73.',
        'Puntos Ciegos del EU AI Act en LLMs/RAG, 5 casos patrón y centro de descargas oficiales CC-BY 4.0.'
      ],
      quickLinks: [
        { label: 'Abrir Europa ↗', url: 'https://europa.fenix.ninja/', primary: true },
        { label: 'Suite Herramientas ↗', url: 'https://europa.fenix.ninja/herramientas', primary: false },
        { label: 'Puntos Ciegos ↗', url: 'https://europa.fenix.ninja/puntos-ciegos', primary: false },
        { label: 'Servidor MCP ↗', url: 'https://europa.fenix.ninja/herramientas/mcp', primary: false }
      ],
      tags: ['EU AI Act', 'AESIA', 'RGPD', 'Checklists', 'eu-ai-act-mcp', 'Audio Briefing']
    },
    {
      id: 'qualityops',
      code: 'SUITE 03',
      name: 'QualityOps 2026',
      subtitle: 'Calidad de Software, QA Asistido por IA y Seguridad de Aplicaciones',
      status: 'LIVE · PRODUCCIÓN',
      domain: 'qualityops.corporate.fenix.ninja',
      url: 'https://qualityops.corporate.fenix.ninja/',
      repoUrl: 'https://github.com/fenixninja/qualityops',
      categories: ['architecture', 'compliance', 'roi'],
      summary:
        'Radiografía y laboratorios operativos para equipos que generan código con IA: calcula el coste real del ruido de alertas y fuga de defectos, unifica QA y AppSec con matriz RACI editable, mide DORA y blinda tus pipelines frente a riesgos OWASP de código y agentes.',
      specs: [
        { label: 'Laboratorios', value: 'Coste ruido · Radar · DORA · Gates' },
        { label: 'Seguridad IA', value: 'OWASP + Pentesting Agéntico 2026' },
        { label: 'Contenido', value: '7 pestañas · 14 Prompts · 28 términos' },
        { label: 'Audio', value: '11 cápsulas interactivas + CC' }
      ],
      highlights: [
        'Lente de Rol Ejecutivo (CTO, QA Lead, CISO, Staff Dev), Waffle Chart 10×10 y flujo SDD/TDD en 5 pasos.',
        'Calculadora anual del coste del ruido de alertas (49 % falsos positivos) y fuga de defectos a producción.',
        'Módulo Pentesting Agéntico 2026 (PortSwigger, N=918): matriz 4 miedos del mercado vs. ingeniería real y evaluador CISO de 4 preguntas a proveedores.'
      ],
      quickLinks: [
        { label: 'Abrir QualityOps ↗', url: 'https://qualityops.corporate.fenix.ninja/', primary: true },
        { label: 'Repositorio GitHub ↗', url: 'https://github.com/fenixninja/qualityops', primary: false }
      ],
      tags: ['QualityOps', 'QA IA', 'AppSec', 'Pentesting IA', 'DORA', 'OWASP LLM', 'RACI', 'Audio Briefing']
    },
    {
      id: 'rag',
      code: 'SUITE 04',
      name: 'Streaming RAG & Datos Vivos',
      subtitle: 'Arquitectura Abierta de Conocimiento en Tiempo Real para Agentes',
      status: 'LIVE · PRODUCCIÓN',
      domain: 'rag.corporate.fenix.ninja',
      url: 'https://rag.corporate.fenix.ninja/',
      repoUrl: 'https://github.com/fenixninja/rag',
      categories: ['architecture', 'compliance'],
      summary:
        'De documentos estáticos y embeddings zombis a contexto vivo en producción: chunking y solapamiento, búsqueda híbrida (Denso + BM25 + RRF), caché semántica, presupuesto de latencia, evaluación RAGAS/Recall@K y permisos ACL en pre-filtro.',
      specs: [
        { label: 'Ingesta', value: 'CDC · Tombstones · Sin zombis' },
        { label: 'Retrieval', value: 'Híbrido RRF + Caché Semántica' },
        { label: 'Evaluación', value: 'RAGAS · Recall@K · OpenTelemetry' },
        { label: 'Audio', value: '7 cápsulas interactivas + CC' }
      ],
      highlights: [
        'Criterio pragmático cero humo: cuándo NO necesitas Kafka + Flink y cuándo el streaming en vivo sí paga la factura.',
        'Laboratorios de Chunking/Overlap, Búsqueda Híbrida, Waterfall de latencia y Permission-Aware Pre-filtro vs. Post-filtro.',
        '14 prompts operativos, 32 conceptos clave, quiz diagnóstico y plan pragmático de 90 días.'
      ],
      quickLinks: [
        { label: 'Abrir Streaming RAG ↗', url: 'https://rag.corporate.fenix.ninja/', primary: true },
        { label: 'Repositorio GitHub ↗', url: 'https://github.com/fenixninja/rag', primary: false }
      ],
      tags: ['RAG', 'Data Streaming', 'Hybrid Search', 'RAGAS', 'ACL Pre-filter', 'OpenTelemetry']
    }
  ],

  upcoming: [
    {
      id: 'roadmap-security',
      code: 'PRÓXIMAMENTE · 04',
      name: 'Data Readiness & Shadow AI',
      desc: 'Diagnóstico de preparación de datos/permisos para RAG, eliminación de Shadow AI y plan de alfabetización (Art. 4 EU AI Act).'
    },
    {
      id: 'roadmap-mcp',
      code: 'PRÓXIMAMENTE · 05',
      name: 'Cloud vs. Local & MCP Enterprise',
      desc: 'Decisión de soberanía de modelos (GPU propia vs. API con ZDR), contratación IA y blueprints de servidores MCP con permisos delegados.'
    }
  ]
};
