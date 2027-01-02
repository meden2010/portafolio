import type { Locale, PortfolioContent } from '../types/portfolio';

export const PORTFOLIO_DATA: Record<Locale, PortfolioContent> = {
  es: {
    heroPrefix: 'bienvenido a mi',
    heroTitle: 'portafolio.',
    lockScreenHint: 'Iniciando sesión en el espacio de Saúl Sosa…',
    profile: {
      name: 'Saúl Sosa Salazar',
      shortName: 'Saúl Sosa',
      handle: 'meden2010',
      role: 'QA Automation Engineer | SDET',
      tagline: '',
      location: 'Nuevo León, México',
      workMode: 'Remoto / Híbrido · Proyectos freelance y tiempo completo',
      email: 'saul.sosa.qa@gmail.com',
      linkedin: 'https://linkedin.com/in/saul-sosa-salazar',
      github: 'https://github.com/meden2010',
      avatar: '/avatar.webp',
      secondaryPhoto: '/images/about-plantel.webp',
      aboutParagraphs: [
        'Hola, soy Saúl, ingeniero en Tecnología de Software especializado en QA Automation desde Nuevo León, México.',
        'Empecé en QA manual en GTIM, en proyectos para FEMSA / OXXO, donde por más de tres años validé sistemas críticos de retail de punta a punta: puntos de venta físicos y periféricos (escáneres, pinpads, lectores de INE, básculas, dispositivos Feria e impresoras), flujos Front y Back Office, integraciones con webMethods y MySQL para OXXO Lealtad (Spin Premia), y Jobs masivos de miles a millones de registros (Planchado y Cargas Masivas). Ahí aprendí a entender un sistema complejo a fondo antes de automatizarlo.',
        'Con esa base, en Racing Cargo (ZenIIx) construí desde cero el área de QA: estrategia, más de 220 casos automatizados en Playwright (68 suites con Page Object Model), pruebas de API con Bruno, pipelines en GitHub Actions con una acción propia en Docker, integración automática con Qase TestOps y pruebas de performance con k6. Con eso bajé las regresiones de una semana a 20–30 minutos.',
        'En mis proyectos personales exploro ideas que nacen de mi trabajo en QA, como Guardian, un revisor de PRs con IA en Rust, y Grimoir, un generador de reportes unificados para pruebas de Playwright, Vitest, k6 y Lighthouse. También construí Meden, mi asistente personal por Telegram.',
      ],
      summary:
        'Ingeniero en Tecnología de Software con más de 4 años en QA manual y automatizado en logística B2B y retail/POS. Como primer QA en Racing Cargo, construí el área desde cero, reduciendo los tiempos de regresión en >90% mediante Playwright, Docker, CI/CD y flujos multi-agente con IA.',
      availability: 'Disponible para proyectos freelance y consultoría QA / SDET',
      education: {
        degree: 'Ingeniería en Tecnología de Software',
        institution: 'Universidad Autónoma de Nuevo León (FIME)',
        period: 'Mayo 2019 – Junio 2024',
        location: 'Nuevo León, México',
      },
      languages: [
        { name: 'Español', level: 'Nativo' },
        { name: 'Inglés', level: 'Intermedio (B1) — Lectura y documentación técnica' },
      ],
      cvFiles: {
        ats_es: '/CV/Saul_Sosa_CV_ATS.pdf',
        modern_es: '/CV/Saul_Sosa_CV_Moderno.pdf',
        ats_en: '/CV/Saul_Sosa_CV_ATS_EN.pdf',
        modern_en: '/CV/Saul_Sosa_CV_Modern_EN.pdf',
      },
      modelCredit:
        'Trabajo 3D basado en "MacBook Pro ProledXDR" por Adreamyouvehadbefore (Sketchfab), bajo licencia CC-BY-4.0.',
    },
    clients: [
      {
        name: 'Racing Cargo',
        project: 'Plataforma logística ZenIIx',
        sector: 'Logística internacional B2B',
        period: 'Sep 2025 – Actualidad',
        logo: '/images/logos/racing-cargo-logo.png',
        accentColor: '#ef4444',
      },
      {
        name: 'GTIM (Grupo TI México)',
        project: 'Consultoría y QA Enterprise',
        sector: 'Tecnologías de la Información',
        period: 'May 2022 – Jul 2025',
        logo: '/images/logos/gtim-logo.png',
        accentColor: '#1e3a5f',
      },
      {
        name: 'OXXO (FEMSA)',
        project: 'POS Físico, Lealtad y Cargas Masivas',
        sector: 'Retail y Puntos de Venta (POS)',
        period: 'May 2022 – Jul 2025',
        logo: '/images/logos/oxxo-logo.jpg',
        accentColor: '#e11d48',
        secondaryColor: '#f59e0b',
      },
    ],
    experience: [
      {
        role: 'QA Developer',
        company: 'Racing Cargo (Plataforma logística ZenIIx)',
        location: 'Nuevo León, México',
        period: 'Septiembre 2025 – Actualidad',
        evolutionNote:
          'Evolución: De automatización E2E a arquitectura completa de calidad y flujos multi-agente con IA.',
        highlights: [
          'Construí desde cero el área, estrategia y pipeline de QA como primer QA de la empresa: planificación, briefs para 25+ épicas/módulos, validación de PRs y cierre de releases.',
          'Diseñé un orquestador QA multi-agente (/flujo-qa) conectado por MCP a Jira, Confluence, Qase y Obsidian con 3 checkpoints humanos para planificar, diseñar casos ISTQB y despachar carriles paralelos.',
          'Automaticé 220+ casos UI/API en 68 suites con Playwright y Page Object Model (11 Page Objects) en módulos críticos (embarques, cotizaciones, CRM, finanzas y SRM), reduciendo la regresión de ~1 semana a 20–30 minutos.',
          'Implementé una Composite GitHub Action propia en Docker, pipelines separados (regresión nocturna, API smoke con Bruno en PRs y 11 scripts de carga k6) y reporte automático a Qase TestOps, Allure y Grimoir.',
          'Detecté de 3 a 7 defectos críticos por ciclo antes de producción (UI, API, datos y controles de permisos/roles bajo OWASP Top 10) y conduje sesiones de Product Discovery con usuarios para definir requerimientos e historias de usuario.',
        ],
      },
      {
        role: 'QA Tester',
        company: 'GTIM (Proyecto: FEMSA / OXXO)',
        location: 'Nuevo León, México',
        period: 'Mayo 2022 – Julio 2025',
        evolutionNote:
          'Base técnica: Validación crítica end-to-end en retail físico, middleware y datos a gran escala.',
        highlights: [
          'Elaboré y ejecuté hasta 200 casos de prueba por sprint cubriendo hasta 3 módulos y 3 proyectos en paralelo, con matrices de trazabilidad y gestión en ALM Octane y Azure DevOps.',
          'Ambienté terminales POS físicas y validé integración hardware–software con periféricos reales (escáneres, pinpads bancarios, lectores de INE, básculas, dispositivos Feria e impresoras) en flujos Front y Back Office.',
          'Validé integraciones backend para OXXO Lealtad (Spin Premia) vía webMethods y MySQL, verificando reglas de puntos/sellos, códigos de respuesta y pruebas API REST con Postman.',
          'Probé automatización de Jobs masivos (Planchado y Cargas Masivas) procesando de miles a millones de registros entre Excel, ambientes (OXXO, RMS, DAS) y tablas MySQL sin alterar reglas de negocio.',
        ],
      },
    ],
    projects: [
      {
        id: 'guardian',
        name: 'Guardian',
        category: 'open-source',
        stack: [
          'Rust',
          'Tokio / Axum',
          'Tree-sitter AST',
          'GitHub REST & GraphQL',
          'GitHub Actions',
          'Webhooks (HMAC SHA-256)',
          'OpenAI / Anthropic / Ollama / CLI',
        ],
        type: 'Open Source · CLI & GitHub Runner',
        roleStatus: 'Autor y Maintainer · Open Source (v1.4.2, MIT / Apache-2.0) · Activo',
        repo: 'https://github.com/meden2010/guardian',
        exampleUrl: 'https://github.com/meden2010/grimoir/pull/54',
        exampleLabel: 'Ver PR real revisado (grimoir #54)',
        summary:
          'Revisor de Pull Requests open source escrito en Rust, zero-infra y BYOK (OpenAI, Anthropic, Nous, xAI, Gemini, OpenRouter, Ollama o adaptadores CLI como claude-cli / agy-cli / hermes-cli). Combina orquestación multi-agente Elephant–Goldfish, pasada de verificación Critic, contexto AST con Tree-sitter y un embudo determinista de 7 etapas para detectar bugs reales sin ruido ni alucinaciones.',
        problem:
          'La mayoría de los revisores de código con IA generan ruido en los Pull Requests: sugieren cambios de estilo, inventan números de línea, repiten comentarios ya resueltos y envían el código fuente a servidores SaaS de terceros.',
        solutionIntro: 'Guardian separa el razonamiento del LLM de la validación determinista en Rust:',
        solutionItems: [
          'Orquestación Elephant–Goldfish + paginación de PRs grandes: procesa diffs pequeños en un solo lote (≤ 4,500 caracteres) para bajar latencia y particiona PRs grandes por lenguaje y hunks evitando mega-batches.',
          'Embudo determinista de 7 etapas + Critic Pass (activo por defecto): valida anclaje exacto al diff, verifica que el código sea nuevo del PR, exige escenario de fallo concreto, deduplica con SHA-256 + isResolved de GraphQL y aplica una pasada Critic para reducir falsos positivos.',
          'Multi-proveedor, perfiles (--use) y fallback cross-provider: presets para OpenAI, Anthropic (/v1/messages), Nous, xAI, Gemini, OpenRouter, Ollama y CLIs por suscripción (claude-cli, agy-cli, hermes-cli) con comando guardian providers.',
          'Contexto AST con Tree-sitter + colisiones entre PRs: analiza Rust, TypeScript/JS, Python, PHP, Go y SQL con resolución cross-file y detecta colisiones contra otros PRs abiertos.',
          'Challenger Reactivo in-place y Fix Advisor: valida automáticamente comentarios de otros bots (CodeRabbit, Copilot, Qodo) actualizando su respuesta en el mismo hilo cuando cambia el veredicto, recomienda modelos por hallazgo con costo estimado y aprende reglas vía guardian learn.',
          'Seguridad y privacidad por diseño: sin backend SaaS ni telemetría; redacta secretos antes de enviar fragmentos al LLM, verifica webhooks con HMAC SHA-256 y lee .guardian.yml y AGENTS.md desde base_sha.',
        ],
        impactItems: [
          'Eliminación de comentarios desalineados con el diff y reducción de ruido entre pushes gracias al embudo determinista, deduplicación por SHA-256 y pasada de verificación Critic.',
          'Control real de costo y privacidad: ejecutable 100% local/self-hosted con Ollama (qwen2.5-coder:7b / gemma4:e4b), CLIs por suscripción o en GitHub Actions (meden2010/guardian@v1) con fallback automático y reporte de tokens consumidos.',
          'Validado en flujos reales de CI/CD con dogfooding continuo en este portafolio (PR #9 y PR #12) y suite de evaluación (evals/).',
        ],
        highlights: [
          'Elephant–Goldfish + pasada Critic (default) + Tree-sitter AST cross-file en 6 lenguajes.',
          'Multi-proveedor BYOK (OpenAI, Anthropic, Ollama, CLIs) con perfiles --use y fallback automático.',
          'Challenger Reactivo con actualización in-place en hilos y seguridad por diseño (base_sha + redacción de secretos).',
        ],
        architectureNote: 'PR diff → Tree-sitter AST → Elephant–Goldfish → Critic → 7-stage filter → GitHub PR',
        logo: '/images/projects/guardian-logo.png',
        animation: '/images/projects/guardian-processing.svg',
        screenshots: [
          {
            src: '/images/projects/guardian-pr-example.png',
            caption: 'Revisión real en PR #29: Challenger Reactivo, severidad, costo estimado y métricas de tokens',
          },
          {
            src: '/images/projects/guardian-pr-9-finding.webp',
            caption: 'Dogfooding en PR #9 de este portafolio: detección real de falta de ErrorBoundary en React.lazy con escenario de fallo y costo estimado',
          },
        ],
        diagram: '/images/projects/guardian-diagram-es.png',
      },
      {
        id: 'grimoir',
        name: 'Grimoir',
        category: 'open-source',
        stack: ['TypeScript', 'Bun / Node.js', 'Playwright', 'Vitest', 'k6', 'Lighthouse', 'Chart.js'],
        type: 'Open Source · Unified QA Reporter',
        roleStatus: 'Autor y Maintainer · Open Source (v0.1.0, MIT) · Activo',
        repo: 'https://github.com/meden2010/grimoir',
        exampleUrl: 'https://meden2010.github.io/qa-automation-blueprint/',
        exampleLabel: 'Ver reporte Grimoir en vivo (4 motores)',
        summary:
          'Herramienta open source en TypeScript (CLI y reporter nativo) que consolida resultados de pruebas E2E (Playwright), unitarias (Vitest), de carga (k6) y rendimiento web (Lighthouse) en un único reporte HTML visual, portable y 100% offline.',
        problem:
          'En proyectos reales, la calidad queda fragmentada en múltiples reportes aislados (UI, unitarias, carga y performance frontend), obligando a ingeniería y QA a revisar herramientas distintas o depender de servidores externos para evaluar un release.',
        solutionIntro: 'Grimoir unifica la observabilidad de pruebas en un solo entregable autocontenido:',
        solutionItems: [
          'Parsers multi-motor: consolida salidas de Playwright, Vitest, k6 y Lighthouse en un dashboard unificado con métricas globales, gráficas y drawer de fallos.',
          'Reporte HTML 100% portable (zero-server): genera un artefacto único con estilos, scripts y assets embebidos listo para abrir localmente o adjuntar en CI/CD.',
          'Explorador tipo Allure + historial: vista split-pane con pasos, duración, reintentos, adjuntos, filtros rápidos (Passed, Failed, Skipped) y seguimiento en .grimoir-history.json.',
          'Integración flexible: expone grimoir/reporter para conectarse directo a playwright.config.ts y CLI con modo --watch / serve.',
        ],
        impactItems: [
          'Un solo artefacto auditable por release para ingeniería y negocio sin infraestructura adicional.',
          'Integrado en el flujo real de cierre de releases de ZenIIx, consolidando pruebas funcionales y de rendimiento.',
          'Compatibilidad dual Bun y Node.js (>=18) verificada con pruebas unitarias, E2E y auditoría (gate).',
        ],
        highlights: [
          'Consolida Playwright, Vitest, k6 y Lighthouse en un único archivo HTML 100% offline.',
          'Integrado en el flujo real de cierre de releases de ZenIIx con historial y failure drawer.',
        ],
        architectureNote: 'Playwright + Vitest + k6 + Lighthouse → Grimoir CLI → Offline HTML',
        logo: '/images/projects/grimoir-logo.png',
        screenshots: [
          { src: '/images/projects/grimoir-overview-1.webp', caption: 'Execution Overview & Release Health Score' },
          { src: '/images/projects/grimoir-overview-2.webp', caption: 'Global Failure Drawer & k6 Summary' },
          { src: '/images/projects/grimoir-automated.webp', caption: 'Vista Automated (Split-Pane)' },
          { src: '/images/projects/grimoir-performance.webp', caption: 'Vista Performance (k6)' },
        ],
        diagram: '/images/projects/grimoir-diagram-es.png',
      },
      {
        id: 'meden',
        name: 'Meden',
        category: 'personal',
        stack: ['Hermes Agent', 'Telegram', 'Notion', 'Obsidian', 'SSH', 'Tailscale', 'Cron'],
        type: 'Proyecto personal · Asistente con IA',
        roleStatus: 'Proyecto personal · En uso diario',
        summary:
          'Meden es mi asistente personal. Vive en un servidor en casa, le hablo por Telegram con texto o voz y se encarga de tareas, pagos, hábitos y recordatorios. Lo construí sobre Hermes Agent, de Nous Research; mi trabajo fue diseñar la arquitectura, las integraciones y las reglas que definen qué puede hacer solo y cuándo debe pedirme confirmación.',
        problem:
          'Mis pendientes, pagos y notas vivían en herramientas distintas, y mantenerlas al día dependía de que me acordara. Un asistente con acceso a todo lo resuelve, pero abre otra pregunta: ¿cuánta autonomía le das a un agente que puede borrar, enviar mensajes o tocar tus finanzas?',
        solutionIntro: 'Diseñé Meden con una sola entrada y responsabilidades separadas:',
        solutionItems: [
          'Una sola conversación: le escribo o le hablo por Telegram y adapta la respuesta, breve y natural en voz, estructurada en texto.',
          'Acción y conocimiento separados: Notion guarda lo que se hace (tareas, pagos, hábitos y proyectos) y Obsidian lo que se sabe (decisiones y conclusiones). La documentación técnica vive en una bóveda aparte.',
          'Registro en lenguaje natural: le reporto un gasto y lo registra, convierte entre MXN y USD con el tipo de cambio FIX de Banxico y actualiza el saldo correspondiente.',
          'Coordinación entre equipos: desde el servidor delega trabajo a agentes de código locales en mi MacBook, por SSH sobre Tailscale.',
          'Rutinas programadas: resumen matutino, avisos de pagos próximos, check-in de hábitos y planeación semanal.',
        ],
        autonomy: {
          intro:
            'Meden está configurado para pedir confirmación antes de las acciones delicadas. Es una regla en su prompt de sistema, no un bloqueo por código.',
          levels: [
            { title: 'Actúa por su cuenta', items: ['Leer información', 'Resumir', 'Proponer opciones'] },
            { title: 'Ejecuta si se lo reporto', items: ['Registrar gastos y pagos', 'Marcar hábitos', 'Actualizar tareas'] },
            {
              title: 'Pide confirmación',
              items: ['Borrar información', 'Enviar mensajes externos', 'Hacer otros cambios en finanzas'],
              requiresConfirmation: true,
            },
          ],
        },
        impactItems: [
          'Consulto y actualizo mi día desde una sola conversación, por texto o voz.',
          'Cada dato tiene un lugar definido: lo accionable en Notion y el conocimiento en Obsidian.',
          'Aplico el mismo principio que en QA con IA: automatizar lo repetible y mantener a una persona en las decisiones de riesgo.',
        ],
        highlights: [
          'Asistente personal por Telegram, con texto y voz, sobre Hermes Agent.',
          'Reglas de autonomía configuradas para pedir confirmación en acciones delicadas.',
        ],
        architectureNote: 'Telegram → Meden (Hermes Agent) → Notion / Obsidian / agentes de código locales',
        logo: '/images/projects/meden-logo.svg',
        screenshots: [
          {
            src: '/images/projects/meden-telegram.webp',
            caption: 'Consulta real por voz en Telegram: Meden transcribe la pregunta, consulta GitHub y responde con audio y texto. Los datos internos están ocultos.',
            alt: 'Conversación de Telegram con Meden: una nota de voz, su transcripción, la llamada a una herramienta de GitHub y la respuesta en audio y texto, con datos internos ocultos.',
            portrait: true,
          },
        ],
        diagram: '/images/projects/meden-diagram-es.png',
        diagramAlt:
          'Arquitectura de Meden: los mensajes de Telegram y las rutinas programadas llegan a Meden en un servidor en casa. Si la acción es delicada, está configurado para pedir confirmación; después ejecuta en Notion, Obsidian, Banxico o agentes de código locales.',
      },
    ],
    caseStudies: [
      {
        id: 'zenix-regression-ci',
        title: 'Regresión de 1 semana a 20–30 minutos en CI/CD',
        context: 'ZenIIx (Racing Cargo) · QA Developer (construyendo y liderando el área desde cero) · Plataforma logística B2B',
        metric: '>90% menos tiempo de regresión',
        problem:
          'La plataforma logística B2B de ZenIIx operaba sin un área de QA previa sobre cuatro módulos críticos para el negocio (embarques, cotizaciones, CRM y finanzas/SRM). Antes de cada release, validar los flujos principales dependía de alrededor de una semana completa de pruebas manuales repetitivas, frenando entregas y dejando margen a regresiones.',
        solution:
          'Diseñé e implementé desde cero la arquitectura de calidad continua en CI/CD:',
        solutionItems: [
          'Arquitectura modular con Playwright + POM: más de 220 casos automatizados distribuidos en 68 suites (E2E, regresión y API) y respaldados por 11 Page Objects y fixtures reutilizables.',
          'Ejecución aislada con Composite Action en Docker: construí una GitHub Action compuesta propia (Dockerfile dedicado) para correr las suites en contenedores reproducibles sin diferencias entre local y CI.',
          'Pipelines separados por riesgo: regresión nocturna programada (cron) en GitHub Actions, validación rápida de APIs con Bruno en cada Pull Request y 11 scripts de carga/estrés en k6 para cotizaciones y embarques.',
          'Trazabilidad automática a Qase TestOps + Reportes: los resultados de Playwright y k6 se reportan directo a Qase desde CI, junto con artefactos en Allure y Playwright/Grimoir.',
        ],
        impact:
          'Reducción >90% en tiempo de regresión (de ~1 semana manual a 20–30 minutos automatizados) y detección temprana de 3 a 7 defectos críticos por ciclo antes de salir a producción.',
        impactItems: [
          'Reducción >90% en tiempo de regresión: de ~1 semana manual a 20–30 minutos automatizados.',
          'Detección temprana de 3 a 7 defectos críticos por ciclo antes de salir a producción, con trazabilidad directa entre ejecución en CI y casos en Qase.',
        ],
        stack: ['Playwright', 'TypeScript', 'Docker', 'GitHub Actions', 'k6', 'Bruno', 'Qase TestOps', 'Allure'],
        diagram: '/images/cases/ci-pipeline-es.png',
      },
      {
        id: 'ai-qa-pipeline',
        title: 'Pipeline QA multi-agente asistido por IA (Jira → Qase)',
        context: 'Flujo de trabajo actual en ZenIIx · QA Automation & AI Workflow Architect',
        metric: 'End-to-end trazable · 3 checkpoints humanos',
        problem:
          'Al arranque de cada sprint, traducir épicas de Jira y especificaciones de Confluence en análisis de riesgos, matrices de prueba en Qase y scripts de ejecución consumía horas clave, con riesgo de perder trazabilidad entre el criterio de aceptación (CA-NN), la automatización y la evidencia final.',
        solution:
          'Diseñé mi flujo actual de trabajo como una máquina de estados multi-agente (/flujo-qa) conectada por MCP a Jira, Confluence, Qase y Obsidian, con 3 checkpoints humanos obligatorios:',
        solutionItems: [
          'Etapa 1 — Planificación y Riesgos (planificacion-pruebas): lee épicas/historias en Jira, DDRs en Confluence y bugs recientes; genera un Brief QA en Obsidian con matriz de riesgos, tipos de prueba y triage (Automatizar / Manual / Diferir). Se detiene en Checkpoint 1 hasta aprobación humana.',
          'Etapa 2 — Diseño y Publicación (test-case-design): diseña casos con técnicas ISTQB (particiones, límites, máquinas de estado), valida deduplicación y, tras confirmación, los publica directo en Qase con tags de trazabilidad (jira-epic, CA-NN) y carril de ejecución.',
          'Etapa 3 — Ejecución paralela por carril: despacha subagentes especializados según triage: Playwright (E2E/UI), k6/LHCI (performance), Bruno (API), AppSec/OWASP (seguridad) y UX/UI/a11y, además de lista accionable de casos manuales. Consolida veredictos en Checkpoint 2.',
          'Etapa 4 — Evidencia y Cierre: genera reporte formal (.docx) o comentario resumen para Jira y persiste el estado de la ola (ola-*.json) con soporte de reanudación (resume) y revalidación (retest).',
        ],
        impact:
          'Cobertura estructurada desde el día 1 del sprint con trazabilidad completa de punta a punta y control humano en cada decisión crítica.',
        impactItems: [
          'Cobertura estructurada desde el día 1 del sprint sin sacrificar control humano en decisiones de riesgo, alcance ni publicación.',
          'Trazabilidad completa de punta a punta: Requerimiento (Jira / Confluence) → Caso (Qase) → Ejecución (Playwright / k6 / Bruno) → Evidencia final.',
          'Flujo reproducible y reanudable ante bloqueos o cambios de sprint gracias a la persistencia de estado por ola.',
        ],
        stack: ['Cursor / Subagents', 'MCP (Jira, Confluence, Qase, Obsidian)', 'Playwright', 'k6', 'Bruno', 'ISTQB'],
        diagram: '/images/cases/ai-qa-flow-es.png',
      },
      {
        id: 'retail-pos-gtim-oxxo',
        title: 'Validación End-to-End en Retail Crítico: POS Físico, Integraciones y Jobs Masivos',
        context: 'GTIM · Proyecto FEMSA / OXXO · QA Tester (Mayo 2022 – Julio 2025)',
        metric: 'POS físico + webMethods + Jobs (miles a millones)',
        problem:
          'Los sistemas de retail de alto volumen operan sobre un ecosistema crítico donde conviven terminales POS físicas con múltiples periféricos, integraciones de mensajería en tiempo real (programas de lealtad y pagos) y procesos internos masivos que actualizan catálogos y planogramas en miles de tiendas.',
        solution:
          'Participé en la validación integral de tres frentes críticos del ecosistema durante más de 3 años:',
        solutionItems: [
          'POS Físico y Hardware–Software (Front & Back Office): ambientación completa de imágenes POS y configuración de periféricos reales (escáneres, pinpads bancarios, lectores de INE, básculas, dispositivos Feria e impresoras). Validación de ventas, pagos de servicios, tiempo aire, tarjetas de regalo, OXXO Pay, cortes X/Y/Z, cambios de turno y catálogos vía Excel.',
          'Programa de Lealtad (OXXO Lealtad / Spin Premia) — Front & Backend: validación de reglas de acumulación de puntos y mecánicas de sellos, además de pruebas de integración backend vía webMethods y verificación de códigos y persistencia en MySQL.',
          'Automatización de Planchado y Cargas Masivas: pruebas funcionales, de regresión, smoke e integración sobre Jobs masivos de miles a millones de registros entre Excel, ambientes (OXXO, RMS, DAS) y tablas MySQL, asegurando equivalencia exacta frente al proceso manual y correcta actualización de catálogos y legos por plaza.',
        ],
        impact:
          'Cobertura de extremo a extremo desde la caja física hasta el middleware (webMethods) y la base de datos (MySQL), sin incidentes de alteración de datos en las migraciones y cargas masivas validadas.',
        impactItems: [
          'Cobertura de extremo a extremo en producción crítica: hardware POS → middleware webMethods → persistencia masiva en MySQL.',
          'Sin incidentes de alteración de datos en las migraciones y cargas masivas de tienda/plaza validadas antes de despliegue.',
          'Gestión estructurada en entornos enterprise con ALM Octane y Azure DevOps (hasta 200 casos/sprint en hasta 3 proyectos en paralelo).',
        ],
        stack: ['POS Hardware–Software', 'MySQL', 'webMethods', 'Postman (REST API)', 'Batch Jobs / Excel', 'ALM Octane', 'Azure DevOps'],
        diagram: '/images/cases/retail-pos-es.png',
      },
    ],
    services: [
      {
        id: 'manual-exploratory-qa',
        title: 'QA Manual, Pruebas Exploratorias y Reporte de Hallazgos',
        deliverable: 'Plan en Qase + Evidencia paso a paso + Reporte de bugs (.docx / Jira)',
        description:
          'Ideal para equipos sin QA o lanzamientos próximos: validación funcional, regresión y exploratoria por sprint o pre-release, con evidencias reproducibles y seguimiento claro de defectos.',
        exampleUrl:
          'https://github.com/meden2010/qa-automation-blueprint/blob/main/docs/qa-artifacts/test-plan-and-istqb-cases.md',
        exampleLabel: 'Ver plan y casos ISTQB',
      },
      {
        id: 'e2e-setup',
        title: 'Arquitectura QA & E2E desde cero (Playwright + CI/CD)',
        deliverable: 'Suite POM + Bruno API + Docker + GitHub Actions + Grimoir / Qase',
        description:
          'Implementación completa de automatización UI y API confiable, aislada en contenedores y conectada a tu pipeline para reducir regresiones de días a minutos.',
        exampleUrl: 'https://github.com/meden2010/qa-automation-blueprint/tree/main/tests/e2e',
        exampleLabel: 'Ver código Playwright POM',
      },
      {
        id: 'pr-unit-shift-left',
        title: 'Validación de Pull Requests y Pruebas Unitarias (Shift-Left QA)',
        deliverable: 'Checks en PR + Suite Unitaria (Vitest / Pest) + Smoke API',
        description:
          'Revisión técnica de cambios antes del merge, ejecución y ampliación de pruebas unitarias e integración temprana para frenar regresiones antes de llegar a staging.',
        exampleUrl: 'https://github.com/meden2010/qa-automation-blueprint/tree/main/tests/unit',
        exampleLabel: 'Ver suite Vitest + Guardian',
      },
      {
        id: 'k6-performance',
        title: 'Performance Backend & Web (k6 + Lighthouse)',
        deliverable: 'Scripts smoke/load/spike + Core Web Vitals + Umbrales en CI',
        description:
          'Detección de cuellos de botella en endpoints críticos y métricas de rendimiento frontend antes de lanzamientos o picos de tráfico.',
        exampleUrl: 'https://github.com/meden2010/qa-automation-blueprint/tree/main/tests/perf/k6',
        exampleLabel: 'Ver scripts k6 + reporte',
      },
      {
        id: 'jira-qase-ai',
        title: 'Flujo QA asistido por IA con Control Humano (Jira → Qase)',
        deliverable: 'Orquestación MCP + Matriz de riesgos + Casos ISTQB trazables',
        description:
          'Estandarización del diseño de pruebas desde épicas y documentación real (Jira/Confluence) con puntos de aprobación humana para acelerar sprints sin perder criterio técnico.',
        exampleUrl:
          'https://github.com/meden2010/qa-automation-blueprint/blob/main/docs/ai-qa-workflow.md',
        exampleLabel: 'Ver flujo con 3 checkpoints',
      },
      {
        id: 'qa-audit',
        title: 'Auditoría QA, Datos & Integraciones Críticas',
        deliverable: 'Diagnóstico de flakiness + Validación SQL/MySQL y APIs + Hoja de ruta',
        description:
          'Revisión de suites lentas o inestables, validación de integridad de datos (SQL/MySQL), integraciones backend y estrategia de calidad basada en riesgo.',
        exampleUrl:
          'https://github.com/meden2010/qa-automation-blueprint/blob/main/tests/e2e/specs/rbac-security.spec.ts',
        exampleLabel: 'Ver pruebas RBAC / OWASP',
      },
    ],
    skills: {
      testingAndQa: [
        'Playwright',
        'Page Object Model',
        'k6',
        'Lighthouse',
        'Qase TestOps',
        'Allure',
        'Grimoir',
        'Postman',
        'Bruno',
        'Vitest',
        'Pest',
        'ISTQB',
        'Seguridad QA (OWASP Top 10 / Permisos RBAC)',
        'POS Hardware–Software',
        'Pruebas funcionales',
        'Exploratorias',
        'Regresión',
        'E2E',
        'Visual Testing',
      ],
      ciCdAndManagement: [
        'GitHub Actions (Composite Actions & Runners)',
        'Docker',
        'Docker Compose',
        'MCP / Agentes IA',
        'webMethods',
        'Jira',
        'Confluence',
        'Azure DevOps',
        'ALM Octane',
        'SCRUM',
      ],
      languagesAndData: [
        'TypeScript',
        'JavaScript',
        'Bun',
        'MySQL / SQL',
        'PHP (Laravel/Vue lectura QA)',
        'Rust',
        'HTML',
        'CSS',
      ],
      softSkills: [
        {
          name: 'Ownership y autonomía',
          evidence:
            'Construcción desde cero del área, procesos y pipeline de QA como primer QA en Racing Cargo.',
        },
        {
          name: 'Comunicación con negocio',
          evidence:
            'Sesiones de Product Discovery con usuarios para levantar requerimientos, historias de usuario y nuevos módulos.',
        },
        {
          name: 'Pensamiento analítico y atención al detalle',
          evidence:
            'Pruebas exploratorias, validación POS/UI/API/MySQL y detección de 3–7 defectos críticos por ciclo antes de producción.',
        },
        {
          name: 'Priorización y multitarea',
          evidence:
            'Gestión simultánea de hasta 3 módulos y 3 proyectos en paralelo por sprint en GTIM (FEMSA / OXXO).',
        },
        {
          name: 'Documentación y estandarización',
          evidence:
            'Briefs QA para 25+ épicas, matrices de trazabilidad y orquestador multi-agente (/flujo-qa) con 3 checkpoints humanos reutilizable para el equipo.',
        },
        {
          name: 'Adaptabilidad',
          evidence:
            'Transición fluida entre retail/POS físico (FEMSA / OXXO) y logística B2B (ZenIIx), adoptando automatización e IA.',
        },
        {
          name: 'Trabajo en equipo',
          evidence:
            'Colaboración continua con desarrollo, negocio y usuarios finales en discovery, validación de PRs y cierre de releases.',
        },
      ],
    },
    certificates: [
      {
        id: 'n8n-ai',
        title: 'Curso de Automatizaciones con n8n e Inteligencia Artificial',
        issuer: 'Raiola Networks',
        date: 'Julio 2026',
        file: '/cert-previews/n8n-ai.jpg',
      },
      {
        id: 'ai-agents-bigschool',
        title: 'Iniciación al Desarrollo con IA: Programa con Agentes',
        issuer: 'mouredev · BIG school',
        date: 'Junio 2026',
        hours: '6 horas',
        file: '/cert-previews/ai-agents-bigschool.jpg',
      },
      {
        id: 'owasp-linkedin',
        title: 'Seguridad defensiva: OWASP como framework',
        issuer: 'LinkedIn Learning',
        date: 'Febrero 2026',
        file: '/cert-previews/owasp-linkedin.jpg',
      },
      {
        id: 'qa-foundations',
        title: 'Fundamentos de la programación: Pruebas de software y QA',
        issuer: 'LinkedIn Learning',
        date: 'Enero 2026',
        file: '/cert-previews/qa-foundations.jpg',
      },
      {
        id: 'python-santander',
        title: 'Python',
        issuer: 'Santander Open Academy',
        date: 'Octubre 2025',
        hours: '8 horas',
        file: '/cert-previews/python-santander.jpg',
      },
    ],
    events: [
      {
        id: 'hackathon-ia-nexo-2026',
        badge: '🏆 1.er lugar',
        role: 'Equipo Ganador · Prototipo "Nexo"',
        title: 'Hackathon de Agentes de IA — Nexo (Agente autónomo de conciliación de facturas)',
        organizer: 'Racing Cargo · Equipo de Tecnología',
        date: '16 de diciembre de 2026',
        location: 'Digital Hub Monterrey, Nuevo León',
        summary:
          'Prototipo funcional construido en un día con Claude (@anthropic-ai/sdk) para resolver el retraso y rebote de facturación en transportistas pequeños y reducir la carga manual en Cuentas por Pagar. Implementa arquitectura Orquestador + Subagentes de solo lectura (Zod), 11 reglas fiscales deterministas (fast-xml-parser), bitácora inmutable en SQLite (better-sqlite3), streaming en vivo (Express SSE + React/Tailwind), aislamiento anti-prompt-injection y 46 pruebas automatizadas en Vitest.',
        stack: ['TypeScript', 'Claude SDK', 'Zod', 'Express SSE', 'React + Tailwind', 'SQLite', 'Vitest (46 tests)'],
        images: [
          { src: '/images/events/hackathon-flyer.jpg', alt: 'Flyer Hackathon de Agentes de IA Racing Cargo' },
          { src: '/images/events/hackathon-team.webp', alt: 'Equipo del Hackathon de Agentes de IA en Digital Hub Monterrey' },
        ],
      },
      {
        id: 'mty-techweek-2026',
        badge: '🎤 Speaker',
        role: 'Speaker · QA Developer @Racing Cargo',
        title: 'Workshop: "Tu metodología ya caducó: Cómo trabajan y se miden los equipos de desarrollo con IA en 2026"',
        organizer: 'Monterrey TechWeek · Visionaries Hub · Digital Hub MTY',
        date: '28 Sep – 03 Oct 2026',
        location: 'Digital Hub MTY · Monterrey, Nuevo León',
        summary:
          'Participación como speaker en workshop presencial enfocado en la evolución del QA y cómo trabajan, automatizan y miden su impacto los equipos de desarrollo impulsados por IA en 2026.',
        link: 'https://www.linkedin.com/feed/update/urn:li:activity:7512971288504692736/',
        linkLabel: 'Ver publicación en LinkedIn',
        images: [
          { src: '/images/events/mty-techweek-2026.jpg', alt: 'Flyer Workshop Monterrey TechWeek 2026' },
        ],
      },
    ],
    trashItems: [
      {
        name: 'flaky_sleep_5000.spec.ts',
        note: 'Eliminado por usar waitForTimeout(5000) en vez de web-first assertions.',
      },
      {
        name: 'funciona_en_mi_maquina.log',
        note: 'Reemplazado por contenedores Docker reproducibles en CI.',
      },
      {
        name: 'regresion_manual_viernes_6pm.xlsx',
        note: 'Archivado desde que Playwright corre en 20 minutos.',
      },
      {
        name: 'pr_review_alucinado_lineas_falsas.json',
        note: 'Filtrado por el embudo determinista de 7 etapas de Guardian.',
      },
      {
        name: 'reporte_evidencia_final_FINAL_v4.docx',
        note: 'Reemplazado por reportes offline de Grimoir y Qase TestOps.',
      },
    ],
    ui: {
      topBar: {
        contact: 'Contacto',
        resume: 'CV',
        replay3d: 'Intro 3D',
        skipIntro: 'Saltar intro',
        themeDark: 'Oscuro',
        themeLight: 'Claro',
      },
      apps: {
        about: { title: 'Sobre mí', desktopLabel: 'Sobre mí' },
        experience: { title: 'Experiencia y Clientes', desktopLabel: 'Experiencia' },
        projects: { title: 'Proyectos y Casos de Estudio', desktopLabel: 'Proyectos' },
        services: { title: 'Servicios Freelance', desktopLabel: 'Servicios' },
        skills: { title: 'QA & Habilidades', desktopLabel: 'QA & Skills' },
        certificates: { title: 'Certificados', desktopLabel: 'Certificados' },
        events: { title: 'Eventos', desktopLabel: 'Eventos' },
        terminal: { title: 'Terminal — saul@sdet-os', desktopLabel: 'Terminal.sh' },
        contact: { title: 'Contacto', desktopLabel: 'Contacto' },
        trash: { title: 'Papelera', desktopLabel: 'Papelera' },
        bugroids: { title: 'BUG-ROIDS — SDET-OS Arcade', desktopLabel: 'BUG-ROIDS' },
      },
      labels: {
        openSource: 'Open Source',
        personalProject: 'Proyecto personal',
        caseStudies: 'Casos de Estudio',
        clientsHeader: 'Clientes y Empresas',
        experienceHeader: 'Trayectoria Profesional',
        problem: 'Problema',
        solution: 'Solución e implementación',
        impact: 'Impacto y resultados',
        autonomy: 'Reglas de autonomía',
        viewRepo: 'Abrir repositorio en GitHub',
        downloadCv: 'Descargar CV',
        recommendedForLang: 'Recomendado en Español',
        openPdf: 'Ver vista protegida',
        requestService: 'Consultar por este servicio',
        technicalSkills: 'Habilidades Técnicas',
        softSkills: 'Habilidades Blandas',
        testingQa: 'Testing y QA',
        cicdMgmt: 'CI/CD, Contenedores y Gestión',
        langsData: 'Lenguajes y Datos',
        education: 'Educación',
        languages: 'Idiomas',
        credits: 'Créditos 3D',
        copyEmail: 'Copiar correo',
        copied: 'Correo copiado',
        sendEmail: 'Enviar correo',
        mobileDockHint: 'Toca cualquier carpeta para explorar',
      },
    },
  },
  en: {
    heroPrefix: 'welcome to my',
    heroTitle: 'portfolio.',
    lockScreenHint: 'Signing into Saúl Sosa’s workspace…',
    profile: {
      name: 'Saúl Sosa Salazar',
      shortName: 'Saúl Sosa',
      handle: 'meden2010',
      role: 'QA Automation Engineer | SDET',
      tagline: '',
      location: 'Nuevo León, Mexico',
      workMode: 'Remote / Hybrid · Freelance & Full-Time',
      email: 'saul.sosa.qa@gmail.com',
      linkedin: 'https://linkedin.com/in/saul-sosa-salazar',
      github: 'https://github.com/meden2010',
      avatar: '/avatar.webp',
      secondaryPhoto: '/images/about-plantel.webp',
      aboutParagraphs: [
        'Hi, I’m Saúl, a Software Technology Engineer specialized in QA Automation based in Nuevo León, Mexico.',
        'I started in manual QA at GTIM on projects for FEMSA / OXXO, where for over three years I validated mission-critical retail systems end to end: physical POS terminals and peripherals (scanners, bank pinpads, ID readers, scales, transit card readers, receipt printers), Front & Back Office flows, webMethods and MySQL integrations for OXXO Loyalty (Spin Premia), and high-volume batch Jobs processing thousands to millions of records. That taught me to understand complex systems deeply before automating them.',
        'With that foundation, at Racing Cargo (ZenIIx) I built the QA area from scratch: strategy, 220+ automated test cases in Playwright (68 suites with Page Object Model), Bruno API tests, GitHub Actions pipelines with a custom Docker Composite Action, automated Qase TestOps reporting, and k6 performance testing — cutting regressions from one week to 20–30 minutes.',
        'In my personal projects I explore ideas born from day-to-day QA work, such as Guardian, an AI-powered PR reviewer in Rust, and Grimoir, a unified offline HTML test reporter for Playwright, Vitest, k6, and Lighthouse. I also built Meden, my personal assistant over Telegram.',
      ],
      summary:
        'Software Technology Engineer with 4+ years of experience in manual and automated QA across B2B logistics and enterprise retail/POS. As the first QA at Racing Cargo, I built the QA function from scratch, cutting regression times by >90% using Playwright, Docker, CI/CD, and multi-agent AI workflows.',
      availability: 'Available for freelance projects & QA / SDET consulting',
      education: {
        degree: 'B.S. in Software Technology Engineering',
        institution: 'Universidad Autónoma de Nuevo León (FIME)',
        period: 'May 2019 – June 2024',
        location: 'Nuevo León, Mexico',
      },
      languages: [
        { name: 'Spanish', level: 'Native' },
        { name: 'English', level: 'Intermediate (B1) — Technical reading & documentation' },
      ],
      cvFiles: {
        ats_es: '/CV/Saul_Sosa_CV_ATS.pdf',
        modern_es: '/CV/Saul_Sosa_CV_Moderno.pdf',
        ats_en: '/CV/Saul_Sosa_CV_ATS_EN.pdf',
        modern_en: '/CV/Saul_Sosa_CV_Modern_EN.pdf',
      },
      modelCredit:
        '3D work based on "MacBook Pro ProledXDR" by Adreamyouvehadbefore (Sketchfab), licensed under CC-BY-4.0.',
    },
    clients: [
      {
        name: 'Racing Cargo',
        project: 'ZenIIx Logistics Platform',
        sector: 'B2B International Logistics',
        period: 'Sep 2025 – Present',
        logo: '/images/logos/racing-cargo-logo.png',
        accentColor: '#ef4444',
      },
      {
        name: 'GTIM (Grupo TI México)',
        project: 'Enterprise QA Consulting',
        sector: 'Information Technology',
        period: 'May 2022 – Jul 2025',
        logo: '/images/logos/gtim-logo.png',
        accentColor: '#1e3a5f',
      },
      {
        name: 'OXXO (FEMSA)',
        project: 'Physical POS, Loyalty & Batch Loads',
        sector: 'Retail & Point-of-Sale (POS)',
        period: 'May 2022 – Jul 2025',
        logo: '/images/logos/oxxo-logo.jpg',
        accentColor: '#e11d48',
        secondaryColor: '#f59e0b',
      },
    ],
    experience: [
      {
        role: 'QA Developer',
        company: 'Racing Cargo (ZenIIx Logistics Platform)',
        location: 'Nuevo León, Mexico',
        period: 'September 2025 – Present',
        evolutionNote:
          'Evolution: From E2E automation to full quality architecture and multi-agent AI workflows.',
        highlights: [
          'Built the QA function, strategy, and release pipeline from scratch as the company’s first QA: test planning, QA briefs across 25+ epics/modules, PR validation, and release sign-off.',
          'Architected a multi-agent QA orchestrator (/flujo-qa) connected via MCP to Jira, Confluence, Qase, and Obsidian with 3 human checkpoints to plan, design ISTQB cases, and dispatch parallel test lanes.',
          'Automated 220+ UI/API test cases across 68 suites using Playwright and Page Object Model (11 Page Objects) for critical modules (shipments, quotes, CRM, finance, SRM), cutting regression from ~1 week to 20–30 minutes.',
          'Built a custom Docker Composite GitHub Action, segmented CI pipelines (nightly regression, Bruno API smoke on PRs, and 11 k6 load scripts), and automated reporting to Qase TestOps, Allure, and Grimoir.',
          'Caught 3–7 critical defects per cycle prior to production (UI, API, data, and RBAC/permission checks under OWASP Top 10) and led Product Discovery sessions with end users to define requirements and user stories.',
        ],
      },
      {
        role: 'QA Tester',
        company: 'GTIM (Project: FEMSA / OXXO)',
        location: 'Nuevo León, Mexico',
        period: 'May 2022 – July 2025',
        evolutionNote:
          'Foundation: End-to-end validation across physical retail POS, middleware, and large-scale data.',
        highlights: [
          'Designed and executed up to 200 test cases per sprint across up to 3 modules and 3 concurrent projects with full traceability matrices in ALM Octane and Azure DevOps.',
          'Provisioned physical POS terminals and validated hardware–software integration with real peripherals (scanners, bank pinpads, ID readers, scales, transit cards, receipt printers) across Front & Back Office flows.',
          'Validated backend integrations for OXXO Loyalty (Spin Premia) via webMethods and MySQL, verifying points/stamps rules, response codes, and REST APIs with Postman.',
          'Tested automated batch Jobs (Catalog Sync & Bulk Loads) processing thousands to millions of records across Excel, environments (OXXO, RMS, DAS), and MySQL tables without altering business rules.',
        ],
      },
    ],
    projects: [
      {
        id: 'guardian',
        name: 'Guardian',
        category: 'open-source',
        stack: [
          'Rust',
          'Tokio / Axum',
          'Tree-sitter AST',
          'GitHub REST & GraphQL',
          'GitHub Actions',
          'Webhooks (HMAC SHA-256)',
          'OpenAI / Anthropic / Ollama / CLI',
        ],
        type: 'Open Source · CLI & GitHub Runner',
        roleStatus: 'Author & Maintainer · Open Source (v1.4.2, MIT / Apache-2.0) · Active',
        repo: 'https://github.com/meden2010/guardian',
        exampleUrl: 'https://github.com/meden2010/grimoir/pull/54',
        exampleLabel: 'View live reviewed PR (grimoir #54)',
        summary:
          'Zero-infra, BYOK open-source Pull Request reviewer written in Rust (OpenAI, Anthropic, Nous, xAI, Gemini, OpenRouter, Ollama, or subscription CLI adapters like claude-cli / agy-cli / hermes-cli). Combines Elephant–Goldfish multi-agent orchestration, a Critic verification pass, Tree-sitter AST context, and a deterministic 7-stage noise funnel to catch real bugs without hallucinations.',
        problem:
          'Most AI code reviewers flood Pull Requests with style nitpicks, hallucinated line numbers, repeated comments on resolved threads, and send source code to third-party SaaS servers.',
        solutionIntro: 'Guardian separates LLM reasoning from deterministic validation in Rust:',
        solutionItems: [
          'Elephant–Goldfish Orchestration & Large PR Pagination: runs small diffs in a single batch (≤ 4,500 chars) to cut latency and partitions large PRs by language/hunks without mega-batches.',
          '7-Stage Deterministic Funnel + Critic Pass (enabled by default): validates exact diff anchoring, checks code was introduced by the PR, requires a concrete failure scenario, deduplicates via SHA-256 + GraphQL isResolved, and runs a Critic verification pass to curb false positives.',
          'Multi-Provider, Local Profiles (--use) & Cross-Provider Fallback: presets for OpenAI, Anthropic (/v1/messages), Nous, xAI, Gemini, OpenRouter, Ollama, and CLI adapters (claude-cli, agy-cli, hermes-cli) with the guardian providers command.',
          'Tree-sitter AST Context + PR Collisions: parses Rust, TypeScript/JS, Python, PHP, Go, and SQL with cross-file resolution and detects collisions against other open PRs.',
          'In-Place Reactive Challenger & Fix Advisor: automatically validates comments from external bots (CodeRabbit, Copilot, Qodo), updating its existing threaded reply in-place when verdicts change, estimates fix model costs, and learns repo signals via guardian learn.',
          'Security & Privacy by Design: zero SaaS backend or telemetry; redacts secrets before sending snippets to the LLM, verifies webhooks with HMAC SHA-256, and always reads .guardian.yml and AGENTS.md from base_sha.',
        ],
        impactItems: [
          'Eliminates misaligned diff comments and repeated noise across pushes via deterministic funneling, SHA-256 deduplication, and the default Critic verification pass.',
          'Real cost and privacy control: runs 100% locally/self-hosted with Ollama (qwen2.5-coder:7b / gemma4:e4b), subscription CLIs, or in GitHub Actions (meden2010/guardian@v1) with automatic fallback and per-run token metrics.',
          'Validated in live CI/CD workflows via continuous dogfooding on this portfolio (PR #9 & PR #12) and an evaluation suite (evals/).',
        ],
        highlights: [
          'Elephant–Goldfish + default Critic pass + cross-file Tree-sitter AST across 6 languages.',
          'Multi-provider BYOK (OpenAI, Anthropic, Ollama, CLIs) with --use profiles and cross-provider fallback.',
          'In-place Reactive Challenger thread replies and security by design (base_sha + secret redaction).',
        ],
        architectureNote: 'PR diff → Tree-sitter AST → Elephant–Goldfish → Critic → 7-stage filter → GitHub PR',
        logo: '/images/projects/guardian-logo.png',
        animation: '/images/projects/guardian-processing.svg',
        screenshots: [
          {
            src: '/images/projects/guardian-pr-example.png',
            caption: 'Live PR #29 review: Reactive Challenger, severity breakdown, fix cost estimate & token metrics',
          },
          {
            src: '/images/projects/guardian-pr-9-finding.webp',
            caption: 'Dogfooding on this portfolio (PR #9): caught missing ErrorBoundary around React.lazy with failure scenario & estimated fix cost',
          },
        ],
        diagram: '/images/projects/guardian-diagram-en.png',
      },
      {
        id: 'grimoir',
        name: 'Grimoir',
        category: 'open-source',
        stack: ['TypeScript', 'Bun / Node.js', 'Playwright', 'Vitest', 'k6', 'Lighthouse', 'Chart.js'],
        type: 'Open Source · Unified QA Reporter',
        roleStatus: 'Author & Maintainer · Open Source (v0.1.0, MIT) · Active',
        repo: 'https://github.com/meden2010/grimoir',
        exampleUrl: 'https://meden2010.github.io/qa-automation-blueprint/',
        exampleLabel: 'View live Grimoir report (4 engines)',
        summary:
          'Open-source TypeScript CLI and native reporter that consolidates E2E (Playwright), unit (Vitest), load (k6), and web performance (Lighthouse) test results into a single, portable, 100% offline visual HTML report.',
        problem:
          'In real-world projects, quality signals end up fragmented across isolated reports (UI, unit, load, and frontend performance), forcing engineering and QA teams to juggle multiple tools or host external servers to evaluate release readiness.',
        solutionIntro: 'Grimoir unifies test observability into a single self-contained artifact:',
        solutionItems: [
          'Multi-Engine Parsers: consolidates Playwright, Vitest, k6, and Lighthouse outputs into one unified dashboard with health metrics, charts, and a global failure drawer.',
          '100% Portable HTML Report (Zero-Server): bundles styles, scripts, and assets into a single file ready to open locally or attach as a CI/CD artifact.',
          'Allure-Style Explorer + History: split-pane view with test steps, duration, retries, attachments, instant filters (Passed, Failed, Skipped), and run history in .grimoir-history.json.',
          'Flexible Integration: exposes grimoir/reporter for playwright.config.ts plus CLI --watch and serve modes.',
        ],
        impactItems: [
          'One auditable artifact per release for engineering and stakeholders with zero extra infrastructure.',
          'Integrated into ZenIIx’s live release sign-off workflow, unifying functional and performance evidence.',
          'Dual Bun and Node.js (>=18) compatibility verified via unit, E2E, and audit scripts (gate).',
        ],
        highlights: [
          'Consolidates Playwright, Vitest, k6, and Lighthouse into a single 100% offline HTML file.',
          'Integrated into ZenIIx release sign-off with historical trends and failure drawer.',
        ],
        architectureNote: 'Playwright + Vitest + k6 + Lighthouse → Grimoir CLI → Offline HTML',
        logo: '/images/projects/grimoir-logo.png',
        screenshots: [
          { src: '/images/projects/grimoir-overview-1.webp', caption: 'Execution Overview & Release Health Score' },
          { src: '/images/projects/grimoir-overview-2.webp', caption: 'Global Failure Drawer & k6 Summary' },
          { src: '/images/projects/grimoir-automated.webp', caption: 'Automated Tab (Split-Pane)' },
          { src: '/images/projects/grimoir-performance.webp', caption: 'Performance Tab (k6)' },
        ],
        diagram: '/images/projects/grimoir-diagram-en.png',
      },
      {
        id: 'meden',
        name: 'Meden',
        category: 'personal',
        stack: ['Hermes Agent', 'Telegram', 'Notion', 'Obsidian', 'SSH', 'Tailscale', 'Cron'],
        type: 'Personal Project · AI Assistant',
        roleStatus: 'Personal Project · In daily use',
        summary:
          'Meden is my personal assistant. It runs on a home server, I talk to it over Telegram by text or voice, and it handles tasks, payments, habits, and reminders. I built it on Hermes Agent by Nous Research; my work was designing the architecture, the integrations, and the rules that define what it can do alone and when it should ask me to confirm.',
        problem:
          'My to-dos, payments, and notes lived in separate tools, and keeping them current depended on my remembering to do it. An assistant with access to everything solves that, but raises another question: how much autonomy do you give an agent that can delete things, send messages, or touch your finances?',
        solutionIntro: 'I designed Meden with a single entry point and separate responsibilities:',
        solutionItems: [
          'One conversation: I type or talk over Telegram and it adapts its reply, brief and natural for voice, structured for text.',
          'Action and knowledge kept apart: Notion holds what gets done (tasks, payments, habits, and projects) and Obsidian holds what is known (decisions and conclusions). Technical documentation lives in a separate vault.',
          'Natural-language logging: I report an expense and it records it, converts between MXN and USD using the Banxico FIX exchange rate, and updates the matching balance.',
          'Cross-machine coordination: from the server, it delegates work to local coding agents on my MacBook through SSH over Tailscale.',
          'Scheduled routines: morning summary, upcoming payment reminders, habit check-in, and weekly planning.',
        ],
        autonomy: {
          intro:
            'Meden is configured to ask for confirmation before sensitive actions. This is a rule in its system prompt, not a block enforced in code.',
          levels: [
            { title: 'Acts on its own', items: ['Read information', 'Summarize', 'Suggest options'] },
            { title: 'Acts when I report it', items: ['Log expenses and payments', 'Check off habits', 'Update tasks'] },
            {
              title: 'Asks for confirmation',
              items: ['Delete information', 'Send external messages', 'Make other financial changes'],
              requiresConfirmation: true,
            },
          ],
        },
        impactItems: [
          'I check and update my day from a single conversation, by text or voice.',
          'Every piece of data has a defined home: actionable items in Notion and knowledge in Obsidian.',
          'I apply the same principle as in AI-assisted QA: automate the repeatable work and keep a person in the risky decisions.',
        ],
        highlights: [
          'Personal assistant over Telegram, by text and voice, built on Hermes Agent.',
          'Autonomy rules configured to ask for confirmation on sensitive actions.',
        ],
        architectureNote: 'Telegram → Meden (Hermes Agent) → Notion / Obsidian / local coding agents',
        logo: '/images/projects/meden-logo.svg',
        screenshots: [
          {
            src: '/images/projects/meden-telegram.webp',
            caption: 'Real voice request on Telegram (reply in Spanish): Meden transcribes the question, checks GitHub, and answers with audio and text. Internal details are redacted.',
            alt: 'Telegram conversation with Meden: a voice note, its transcript, a GitHub tool call, and a reply in audio and Spanish text, with internal details redacted.',
            portrait: true,
          },
        ],
        diagram: '/images/projects/meden-diagram-en.png',
        diagramAlt:
          'Meden architecture: Telegram messages and scheduled routines reach Meden on a home server. If an action is sensitive, it is configured to ask for confirmation; it then acts through Notion, Obsidian, Banxico, or local coding agents.',
      },
    ],
    caseStudies: [
      {
        id: 'zenix-regression-ci',
        title: '1-Week Manual Regression Down to 20–30 Minutes in CI/CD',
        context: 'ZenIIx (Racing Cargo) · QA Developer (building & leading QA from scratch) · B2B Logistics Platform',
        metric: '>90% faster regression',
        problem:
          'ZenIIx’s B2B logistics platform operated with no prior QA function across four mission-critical modules (shipments, quotes, CRM, and finance/SRM). Every release required roughly a full week of repetitive manual testing, slowing down deployments and risking regressions.',
        solution: 'Designed and built the continuous quality architecture in CI/CD from scratch:',
        solutionItems: [
          'Modular Playwright + POM Architecture: 220+ automated test cases across 68 suites (E2E, regression, and API) backed by 11 Page Objects and reusable fixtures.',
          'Isolated Docker Composite Action: authored a custom GitHub Composite Action with a dedicated Dockerfile for reproducible runs across local and CI environments.',
          'Risk-Segmented Pipelines: scheduled nightly regression (cron) in GitHub Actions, fast Bruno API smoke checks on every Pull Request, and 11 k6 load/spike scripts for quotes and shipments.',
          'Automated Qase TestOps + Reporting: Playwright and k6 runs report automatically to Qase from CI alongside Allure and Playwright/Grimoir artifacts.',
        ],
        impact:
          'Cut regression cycles by >90% (from ~1 week manual down to 20–30 minutes automated) and caught 3–7 critical defects per cycle before production.',
        impactItems: [
          '>90% reduction in regression time: from ~1 week manual down to 20–30 minutes automated.',
          'Early detection of 3–7 critical defects per cycle prior to production, with full CI-to-Qase traceability.',
        ],
        stack: ['Playwright', 'TypeScript', 'Docker', 'GitHub Actions', 'k6', 'Bruno', 'Qase TestOps', 'Allure'],
        diagram: '/images/cases/ci-pipeline-en.png',
      },
      {
        id: 'ai-qa-pipeline',
        title: 'Multi-Agent AI-Assisted QA Pipeline (Jira → Qase)',
        context: 'Current QA workflow at ZenIIx · QA Automation & AI Workflow Architect',
        metric: 'End-to-end traceable · 3 human checkpoints',
        problem:
          'At the start of every sprint, translating Jira epics and Confluence specs into risk analyses, Qase test matrices, and executable test scripts consumed critical hours while risking traceability gaps between acceptance criteria (CA-NN), automation, and final evidence.',
        solution:
          'Designed my current workflow as a multi-agent state machine (/flujo-qa) connected via MCP to Jira, Confluence, Qase, and Obsidian, enforced by 3 mandatory human checkpoints:',
        solutionItems: [
          'Stage 1 — Planning & Risks (planificacion-pruebas): reads Jira epics/stories, Confluence DDRs, and recent bugs; produces an Obsidian QA Brief with a risk matrix, test types, and triage (Automate / Manual / Defer). Halts at Checkpoint 1 for human approval.',
          'Stage 2 — Design & Publish (test-case-design): designs cases using ISTQB techniques (partitions, boundaries, state machines), checks deduplication, and publishes directly to Qase with traceability tags (jira-epic, CA-NN) after approval.',
          'Stage 3 — Parallel Lane Execution: dispatches specialized subagents by triage: Playwright (E2E/UI), k6/LHCI (performance), Bruno (API), AppSec/OWASP (security), and UX/UI/a11y, plus an actionable manual test list. Consolidates gates at Checkpoint 2.',
          'Stage 4 — Evidence & Sign-Off: generates formal evidence reports (.docx) or Jira summaries and persists wave state (ola-*.json) supporting resume and targeted retest.',
        ],
        impact:
          'Structured coverage from Day 1 of every sprint with full end-to-end traceability and human oversight on every critical decision.',
        impactItems: [
          'Structured coverage from Day 1 of the sprint without sacrificing human judgment on risk, scope, or publishing.',
          'Full end-to-end traceability: Requirement (Jira / Confluence) → Case (Qase) → Execution (Playwright / k6 / Bruno) → Final Evidence.',
          'Reproducible and resumable workflow across sprint blockers via persistent wave state.',
        ],
        stack: ['Cursor / Subagents', 'MCP (Jira, Confluence, Qase, Obsidian)', 'Playwright', 'k6', 'Bruno', 'ISTQB'],
        diagram: '/images/cases/ai-qa-flow-en.png',
      },
      {
        id: 'retail-pos-gtim-oxxo',
        title: 'End-to-End Validation in Critical Retail: Physical POS, Integrations & Batch Jobs',
        context: 'GTIM · FEMSA / OXXO Project · QA Tester (May 2022 – July 2025)',
        metric: 'Physical POS + webMethods + Batch Jobs',
        problem:
          'High-volume retail systems run on a mission-critical ecosystem combining physical POS terminals and peripherals, real-time messaging integrations (loyalty and payments), and massive internal batch jobs updating catalogs and planograms across thousands of stores.',
        solution:
          'Contributed to end-to-end validation across three critical ecosystem layers for over 3 years:',
        solutionItems: [
          'Physical POS & Hardware–Software (Front & Back Office): provisioned POS images and configured real peripherals (scanners, bank pinpads, ID readers, scales, transit card readers, receipt printers). Validated sales, bill payments, airtime, gift cards, OXXO Pay, X/Y/Z closings, shift changes, and Excel catalog updates.',
          'Loyalty Program (OXXO Loyalty / Spin Premia) — Front & Backend: validated points accumulation and stamp mechanics alongside backend integration testing through webMethods, verifying response codes and MySQL persistence.',
          'Automated Catalog Sync & Bulk Loads: executed functional, regression, smoke, and integration testing on batch Jobs processing thousands to millions of records across Excel, environments (OXXO, RMS, DAS), and MySQL tables, ensuring exact parity with manual processes.',
        ],
        impact:
          'End-to-end coverage from physical checkout hardware through middleware (webMethods) to MySQL persistence, with no data corruption incidents across validated batch migrations and catalog loads.',
        impactItems: [
          'End-to-end coverage in mission-critical retail: POS hardware → webMethods middleware → large-scale MySQL persistence.',
          'No data corruption incidents across validated batch migrations and store/region catalog loads prior to rollout.',
          'Structured enterprise defect and cycle management in ALM Octane and Azure DevOps (up to 200 cases/sprint across 3 parallel projects).',
        ],
        stack: ['POS Hardware–Software', 'MySQL', 'webMethods', 'Postman (REST API)', 'Batch Jobs / Excel', 'ALM Octane', 'Azure DevOps'],
        diagram: '/images/cases/retail-pos-en.png',
      },
    ],
    services: [
      {
        id: 'manual-exploratory-qa',
        title: 'Manual QA, Exploratory Testing & Bug Reporting',
        deliverable: 'Qase test plan + Step-by-step evidence + Bug report (.docx / Jira)',
        description:
          'Ideal for teams without QA or upcoming launches: functional, regression, and exploratory validation per sprint or pre-release with reproducible evidence and clear defect tracking.',
        exampleUrl:
          'https://github.com/meden2010/qa-automation-blueprint/blob/main/docs/qa-artifacts/test-plan-and-istqb-cases.md',
        exampleLabel: 'View test plan & ISTQB cases',
      },
      {
        id: 'e2e-setup',
        title: 'QA & E2E Architecture from Scratch (Playwright + CI/CD)',
        deliverable: 'POM Suite + Bruno API + Docker + GitHub Actions + Grimoir / Qase',
        description:
          'End-to-end implementation of reliable UI and API automation, isolated in containers and wired into your CI/CD pipeline to cut regressions from days to minutes.',
        exampleUrl: 'https://github.com/meden2010/qa-automation-blueprint/tree/main/tests/e2e',
        exampleLabel: 'View Playwright POM code',
      },
      {
        id: 'pr-unit-shift-left',
        title: 'Pull Request Validation & Unit Testing (Shift-Left QA)',
        deliverable: 'PR Checks + Unit Test Suite (Vitest / Pest) + API Smoke',
        description:
          'Technical review of code changes before merge, running and expanding unit and early integration tests to catch regressions before staging.',
        exampleUrl: 'https://github.com/meden2010/qa-automation-blueprint/tree/main/tests/unit',
        exampleLabel: 'View Vitest + Guardian setup',
      },
      {
        id: 'k6-performance',
        title: 'Backend & Web Performance Testing (k6 + Lighthouse)',
        deliverable: 'Smoke/load/spike scripts + Core Web Vitals + CI Thresholds',
        description:
          'Surface bottlenecks in critical endpoints and frontend performance metrics ahead of product launches or traffic spikes.',
        exampleUrl: 'https://github.com/meden2010/qa-automation-blueprint/tree/main/tests/perf/k6',
        exampleLabel: 'View k6 scripts & report',
      },
      {
        id: 'jira-qase-ai',
        title: 'Human-in-the-Loop AI QA Workflow (Jira → Qase)',
        deliverable: 'MCP Orchestration + Risk Matrix + Traceable ISTQB Cases',
        description:
          'Standardize test design from real epics and documentation (Jira/Confluence) with human approval gates to accelerate sprints without losing engineering rigor.',
        exampleUrl:
          'https://github.com/meden2010/qa-automation-blueprint/blob/main/docs/ai-qa-workflow.md',
        exampleLabel: 'View 3-checkpoint workflow',
      },
      {
        id: 'qa-audit',
        title: 'QA, Data & Critical Integrations Audit',
        deliverable: 'Flakiness diagnosis + SQL/MySQL & API validation + Roadmap',
        description:
          'Review slow or flaky suites, validate data integrity (SQL/MySQL) and backend integrations, and establish a risk-based quality strategy.',
        exampleUrl:
          'https://github.com/meden2010/qa-automation-blueprint/blob/main/tests/e2e/specs/rbac-security.spec.ts',
        exampleLabel: 'View RBAC / OWASP tests',
      },
    ],
    skills: {
      testingAndQa: [
        'Playwright',
        'Page Object Model',
        'k6',
        'Lighthouse',
        'Qase TestOps',
        'Allure',
        'Grimoir',
        'Postman',
        'Bruno',
        'Vitest',
        'Pest',
        'ISTQB',
        'QA Security (OWASP Top 10 / RBAC Permissions)',
        'POS Hardware–Software',
        'Functional Testing',
        'Exploratory Testing',
        'Regression',
        'E2E',
        'Visual Testing',
      ],
      ciCdAndManagement: [
        'GitHub Actions (Composite Actions & Runners)',
        'Docker',
        'Docker Compose',
        'MCP / AI Agents',
        'webMethods',
        'Jira',
        'Confluence',
        'Azure DevOps',
        'ALM Octane',
        'SCRUM',
      ],
      languagesAndData: [
        'TypeScript',
        'JavaScript',
        'Bun',
        'MySQL / SQL',
        'PHP (Laravel/Vue QA reading)',
        'Rust',
        'HTML',
        'CSS',
      ],
      softSkills: [
        {
          name: 'Ownership & autonomy',
          evidence:
            'Built the QA function, processes, and CI/CD pipeline from scratch as the first QA at Racing Cargo.',
        },
        {
          name: 'Business communication',
          evidence:
            'Led Product Discovery sessions with end users to gather requirements, write user stories, and shape new modules.',
        },
        {
          name: 'Analytical thinking & attention to detail',
          evidence:
            'Exploratory testing, POS/UI/API/MySQL validation, catching 3–7 critical bugs per cycle before production.',
        },
        {
          name: 'Prioritization & multitasking',
          evidence:
            'Simultaneous execution across up to 3 modules and 3 parallel projects per sprint at GTIM (FEMSA / OXXO).',
        },
        {
          name: 'Documentation & standardization',
          evidence:
            'QA briefs across 25+ epics, traceability matrices, and a reusable multi-agent orchestrator (/flujo-qa) with 3 human checkpoints.',
        },
        {
          name: 'Adaptability',
          evidence:
            'Seamless transition from physical retail/POS (FEMSA / OXXO) to B2B logistics (ZenIIx), adopting automation & AI.',
        },
        {
          name: 'Team collaboration',
          evidence:
            'Continuous collaboration with engineering, product, and end users across discovery, PR validation, and release sign-off.',
        },
      ],
    },
    certificates: [
      {
        id: 'n8n-ai',
        title: 'AI & n8n Workflow Automations Course',
        issuer: 'Raiola Networks',
        date: 'July 2026',
        file: '/cert-previews/n8n-ai.jpg',
      },
      {
        id: 'ai-agents-bigschool',
        title: 'AI Development Foundations: Programming with Agents',
        issuer: 'mouredev · BIG school',
        date: 'June 2026',
        hours: '6 hours',
        file: '/cert-previews/ai-agents-bigschool.jpg',
      },
      {
        id: 'owasp-linkedin',
        title: 'Defensive Security: OWASP as a Framework',
        issuer: 'LinkedIn Learning',
        date: 'February 2026',
        file: '/cert-previews/owasp-linkedin.jpg',
      },
      {
        id: 'qa-foundations',
        title: 'Programming Foundations: Software Testing & QA',
        issuer: 'LinkedIn Learning',
        date: 'January 2026',
        file: '/cert-previews/qa-foundations.jpg',
      },
      {
        id: 'python-santander',
        title: 'Python',
        issuer: 'Santander Open Academy',
        date: 'October 2025',
        hours: '8 hours',
        file: '/cert-previews/python-santander.jpg',
      },
    ],
    events: [
      {
        id: 'hackathon-ia-nexo-2026',
        badge: '🏆 1st Place',
        role: 'Winning Team · "Nexo" Prototype',
        title: 'AI Agents Hackathon — Nexo (Autonomous Invoice Validation & Reconciliation Agent)',
        organizer: 'Racing Cargo · Engineering Team',
        date: 'December 16, 2026',
        location: 'Digital Hub Monterrey, Nuevo León',
        summary:
          'Working prototype built in one day with Claude (@anthropic-ai/sdk) to solve invoicing delays and rejections for small freight carriers while reducing manual AP workload. Features an Orchestrator + Read-Only Subagents architecture (Zod contracts), 11 deterministic tax/reconciliation rules (fast-xml-parser), append-only SQLite audit log (better-sqlite3), real-time streaming (Express SSE + React/Tailwind), prompt-injection isolation, and 46 automated Vitest tests.',
        stack: ['TypeScript', 'Claude SDK', 'Zod', 'Express SSE', 'React + Tailwind', 'SQLite', 'Vitest (46 tests)'],
        images: [
          { src: '/images/events/hackathon-flyer.jpg', alt: 'Racing Cargo AI Agents Hackathon Flyer' },
          { src: '/images/events/hackathon-team.webp', alt: 'AI Agents Hackathon Team at Digital Hub Monterrey' },
        ],
      },
      {
        id: 'mty-techweek-2026',
        badge: '🎤 Speaker',
        role: 'Speaker · QA Developer @Racing Cargo',
        title: 'Workshop: "Your Methodology Expired: How AI-Driven Engineering Teams Work & Measure Impact in 2026"',
        organizer: 'Monterrey TechWeek · Visionaries Hub · Digital Hub MTY',
        date: 'Sep 28 – Oct 03, 2026',
        location: 'Digital Hub MTY · Monterrey, Nuevo León',
        summary:
          'Spoke at an in-person Monterrey TechWeek workshop focused on how QA has evolved and how modern AI-powered software teams work, automate, and measure delivery quality in 2026.',
        link: 'https://www.linkedin.com/feed/update/urn:li:activity:7512971288504692736/',
        linkLabel: 'View LinkedIn post',
        images: [
          { src: '/images/events/mty-techweek-2026.jpg', alt: 'Monterrey TechWeek 2026 Workshop Flyer' },
        ],
      },
    ],
    trashItems: [
      {
        name: 'flaky_sleep_5000.spec.ts',
        note: 'Deleted for using waitForTimeout(5000) instead of web-first assertions.',
      },
      {
        name: 'works_on_my_machine.log',
        note: 'Replaced with reproducible Docker containers in CI.',
      },
      {
        name: 'friday_6pm_manual_regression.xlsx',
        note: 'Retired ever since Playwright runs in 20 minutes.',
      },
      {
        name: 'hallucinated_llm_pr_review.json',
        note: 'Filtered out by Guardian’s 7-stage deterministic funnel.',
      },
      {
        name: 'evidence_report_FINAL_v4_ok.docx',
        note: 'Replaced with Grimoir offline HTML reports and Qase TestOps.',
      },
    ],
    ui: {
      topBar: {
        contact: 'Contact',
        resume: 'Resume',
        replay3d: '3D Intro',
        skipIntro: 'Skip intro',
        themeDark: 'Dark',
        themeLight: 'Light',
      },
      apps: {
        about: { title: 'About Me', desktopLabel: 'About Me' },
        experience: { title: 'Experience & Clients', desktopLabel: 'Experience' },
        projects: { title: 'Projects & Case Studies', desktopLabel: 'Projects' },
        services: { title: 'Freelance Services', desktopLabel: 'Services' },
        skills: { title: 'QA & Skills', desktopLabel: 'QA & Skills' },
        certificates: { title: 'Certificates', desktopLabel: 'Certificates' },
        events: { title: 'Events', desktopLabel: 'Events' },
        terminal: { title: 'Terminal — saul@sdet-os', desktopLabel: 'Terminal.sh' },
        contact: { title: 'Contact', desktopLabel: 'Contact' },
        trash: { title: 'Trash', desktopLabel: 'Trash' },
        bugroids: { title: 'BUG-ROIDS — SDET-OS Arcade', desktopLabel: 'BUG-ROIDS' },
      },
      labels: {
        openSource: 'Open Source',
        personalProject: 'Personal Project',
        caseStudies: 'Case Studies',
        clientsHeader: 'Clients & Companies',
        experienceHeader: 'Work Experience',
        problem: 'Problem',
        solution: 'Solution & Architecture',
        impact: 'Impact & Results',
        autonomy: 'Autonomy rules',
        viewRepo: 'Open GitHub repository',
        downloadCv: 'Download Resume',
        recommendedForLang: 'Recommended in English',
        openPdf: 'View protected preview',
        requestService: 'Inquire about this service',
        technicalSkills: 'Technical Skills',
        softSkills: 'Soft Skills',
        testingQa: 'Testing & QA',
        cicdMgmt: 'CI/CD, Containers & Management',
        langsData: 'Languages & Data',
        education: 'Education',
        languages: 'Languages',
        credits: '3D Credits',
        copyEmail: 'Copy email',
        copied: 'Email copied',
        sendEmail: 'Send email',
        mobileDockHint: 'Tap any folder to explore',
      },
    },
  },
};
