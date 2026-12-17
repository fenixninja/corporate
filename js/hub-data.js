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
        { label: 'Voz Fenix', value: '28 cápsulas hover-hold + Reel CC' }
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
      tags: ['ROI', 'FinOps', 'BUILD-LAUNCH-MANAGE', 'Sprint 5 días', 'HITL', 'Voz Fenix']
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
        { label: 'Voz Fenix', value: '33 cápsulas + Subtítulos Reel CC' }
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
      tags: ['EU AI Act', 'AESIA', 'RGPD', 'Checklists', 'eu-ai-act-mcp', 'Voz Fenix']
    }
  ],

  upcoming: [
    {
      id: 'roadmap-security',
      code: 'PRÓXIMAMENTE · 03',
      name: 'Agent Security & Red Teaming',
      desc: 'Baterías prácticas de prompt injection, evaluación de Confused Deputy y validación de guardrails antes de producción.'
    },
    {
      id: 'roadmap-mcp',
      code: 'PRÓXIMAMENTE · 04',
      name: 'MCP Enterprise Blueprints',
      desc: 'Arquitecturas de referencia, servidores MCP deterministas y patrones de permisos delegados para ERP, CRM y datos internos.'
    }
  ]
};
