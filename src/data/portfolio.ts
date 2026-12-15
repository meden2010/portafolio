import type { Locale, PortfolioContent } from '../types/portfolio';

export const PORTFOLIO_DATA: Record<Locale, PortfolioContent> = {
  es: {
    heroPrefix: 'bienvenido a mi',
    heroTitle: 'portafolio.',
    lockScreenHint: 'Iniciando sesión en el entorno de Saúl Sosa…',
    profile: {
      name: 'Saúl Sosa Salazar',
      shortName: 'Saúl Sosa',
      handle: 'meden2010',
      role: 'QA Automation Engineer | SDET',
      tagline: 'Armo el sistema de calidad, no solo ejecuto casos.',
      location: 'Nuevo León, México',
      email: 'saul.sosa.qa@gmail.com',
      linkedin: 'https://linkedin.com/in/saul-sosa-salazar',
      github: 'https://github.com/meden2010',
      avatar: '/avatar.png',
      aboutParagraphs: [
        'Hola, soy Saúl — ingeniero en Tecnologías de Software enfocado en QA Automation y arquitectura de calidad desde Nuevo León, México.',
        'Empecé validando ecosistemas críticos de retail y puntos de venta físicos (FEMSA / OXXO) y después tomé el reto de construir desde cero toda el área, procesos y pipelines de QA en Racing Cargo (ZenIIx), bajando regresiones de una semana a 20–30 minutos.',
        'Cuando veo fricción repetitiva en el ciclo de desarrollo, construyo mis propias herramientas: por eso creé Guardian (revisor determinista de PRs con IA en Rust) y Grimoir (reportes unificados offline para Playwright, Vitest, Postman y k6).'
      ],
      summary:
        'Ingeniero en Tecnologías de Software con más de 4 años en QA manual y automatizado en logística y retail/POS. Como primer QA en Racing Cargo, construí el área desde cero, reduciendo los tiempos de regresión en >90% mediante Playwright, Docker y CI/CD.',
      availability: 'Disponible para proyectos freelance y consultoría QA / SDET',
      education: {
        degree: 'Ingeniería en Tecnologías de Software',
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
        'Modelo 3D basado en "MacBook Pro ProledXDR" por Adreamyouvehadbefore (Sketchfab), bajo licencia CC-BY-4.0.',
    },
    stickyNote: {
      title: 'To do:',
      items: [
        { text: 'Construir área QA desde cero', done: true },
        { text: 'Bajar regresión de 1 semana a 25 min', done: true },
        { text: 'Automatizar 200+ specs en Playwright', done: true },
        { text: 'Lanzar v1.0 de Guardian en Rust', done: false },
        { text: 'Tomar café antes del deploy', done: false },
      ],
    },
    clients: [
      {
        name: 'Racing Cargo',
        project: 'Plataforma logística ZenIIx',
        sector: 'Logística internacional B2B',
        period: 'Sep 2025 – Actualidad',
      },
      {
        name: 'GTIM',
        project: 'Proyecto FEMSA / OXXO',
        sector: 'Retail y Puntos de Venta (POS)',
        period: 'May 2022 – Jul 2025',
      },
    ],
    experience: [
      {
        role: 'QA Developer',
        company: 'Racing Cargo (Plataforma logística ZenIIx)',
        location: 'Nuevo León, México',
        period: 'Septiembre 2025 – Actualidad',
        highlights: [
          'Construí desde cero el área, ambiente y pipeline de QA como primer QA de la empresa: planificación, briefs para 25+ épicas/módulos, validación de PRs y cierre de releases.',
          'Implementé un pipeline asistido por IA (Cursor, Jira, Confluence) que genera entre 50 y 100 casos de prueba por módulo importables a Qase, acelerando el diseño de cobertura por sprint.',
          'Automaticé 200+ specs UI (E2E, regresión y visuales) con Playwright y Page Object Model en módulos críticos de logística (embarques, cotizaciones, CRM, finanzas y SRM), reduciendo la regresión de 4 módulos de ~1 semana a 20–30 minutos.',
          'Creé workflows de CI/CD en GitHub Actions y entornos Docker para automatizar pruebas Playwright y k6 (cotizaciones, embarques y smoke) con reportes unificados en Allure y Grimoir.',
          'Detecté de 3 a 7 defectos críticos por ciclo antes de producción, validando UI, API (Postman, Bruno) y datos (SQL).',
          'Conduje sesiones de Product Discovery con usuarios para levantar requerimientos, redactar historias de usuario y definir nuevos módulos para el equipo de desarrollo.',
        ],
      },
      {
        role: 'QA Tester',
        company: 'GTIM (Proyecto: FEMSA / OXXO)',
        location: 'Nuevo León, México',
        period: 'Mayo 2022 – Julio 2025',
        highlights: [
          'Elaboré y ejecuté hasta 200 casos de prueba por sprint cubriendo hasta 3 módulos y 3 proyectos en paralelo, con matrices de trazabilidad a partir de historias de usuario y documentación técnica.',
          'Ejecuté pruebas funcionales (integración, regresión, humo e interfaz) y pruebas exploratorias para comprender a fondo los flujos y reglas del sistema.',
          'Validé integridad y consistencia de datos mediante consultas SQL y ejecuté pruebas de integración sobre APIs REST con Postman.',
          'Ejecuté pruebas de integración hardware-software en puntos de venta físicos (POS) y gestioné defectos y ciclos de prueba en ALM Octane y Azure DevOps.',
        ],
      },
    ],
    projects: [
      {
        id: 'guardian',
        name: 'Guardian',
        stack: ['Rust', 'Tree-sitter AST', 'GitHub Actions', 'BYOK AI'],
        type: 'Open Source · CLI & GitHub Runner',
        repo: 'https://github.com/meden2010/guardian',
        summary:
          'Revisor de Pull Requests con IA zero-infra que elimina ruido y falsos positivos mediante análisis sintáctico AST (Tree-sitter) y un embudo determinista de 7 etapas.',
        highlights: [
          'Arquitectura Elephant–Goldfish para contexto preciso sin inflar costos de tokens.',
          'Filtrado determinista en 7 etapas antes de invocar al modelo.',
          'Probado en flujos reales de GitHub Actions con runners self-hosted.',
        ],
        architectureNote: 'diff → Tree-sitter AST → 7-stage filter → AI review → GitHub PR checks',
      },
      {
        id: 'grimoir',
        name: 'Grimoir',
        stack: ['TypeScript', 'Bun', 'Playwright', 'Vitest', 'k6', 'Postman'],
        type: 'Open Source · Unified QA Reporter',
        repo: 'https://github.com/meden2010/grimoir',
        summary:
          'CLI y generador de reportes HTML unificados (portables 100% offline) que consolida resultados de Playwright, Vitest/Jest, Postman/Newman y k6 en un solo entregable.',
        highlights: [
          'Unifica funcional E2E, unitarias, APIs y performance en un único archivo HTML.',
          'Integrado en el flujo real de cierre de releases de la plataforma ZenIIx.',
        ],
        architectureNote: 'Playwright + Vitest + Postman + k6 JSON → Grimoir CLI → Offline HTML',
      },
    ],
    caseStudies: [
      {
        id: 'zenix-regression-ci',
        title: 'Regresión de 1 semana a 20–30 minutos en CI/CD',
        context: 'ZenIIx (Racing Cargo) · 4 módulos críticos (embarques, cotizaciones, CRM, finanzas/SRM)',
        metric: '>90% menos tiempo de regresión',
        problem:
          'Sin área de QA previa, validar cada release requería alrededor de una semana de pruebas manuales repetitivas y propensas a regresiones.',
        solution:
          'Diseñé la arquitectura desde cero con Playwright + Page Object Model (200+ specs UI), contenedores Docker aislados y workflows en GitHub Actions con reportes en Allure y Grimoir.',
        impact:
          'Ciclos de regresión reducidos a 20–30 minutos y detección temprana de 3 a 7 defectos críticos por ciclo antes de salir a producción.',
      },
      {
        id: 'ai-qa-pipeline',
        title: 'Pipeline QA asistido por IA (Jira → Qase)',
        context: 'Cobertura ágil para 25+ épicas y módulos por sprint',
        metric: '50–100 casos por módulo',
        problem:
          'Traducir historias de Jira y documentación de Confluence en matrices de casos de prueba consumía horas clave al arranque de cada sprint.',
        solution:
          'Construí agentes y skills en Cursor conectados por MCP a Jira, Confluence y Qase para generar briefs de prueba y suites listas para importar.',
        impact:
          'Estandarización de cobertura desde el día 1 del sprint con trazabilidad completa entre requerimiento y ejecución.',
      },
      {
        id: 'unified-observability-grimoir',
        title: 'Visibilidad unificada E2E + API + Carga (Grimoir & k6)',
        context: 'Validación integral pre-release en logística B2B',
        metric: '4 herramientas en 1 reporte',
        problem:
          'Los reportes de UI (Playwright), API (Postman), unitarias (Vitest) y rendimiento (k6) quedaban fragmentados en distintos formatos.',
        solution:
          'Automaticé escenarios smoke y load en k6 para cotizaciones/embarques y consolidé todas las salidas en un único HTML portable con Grimoir.',
        impact:
          'Un solo artefacto auditable por release para ingeniería y negocio, sin depender de servidores externos.',
      },
    ],
    services: [
      {
        id: 'e2e-setup',
        title: 'Arquitectura E2E con Playwright + CI/CD',
        deliverable: 'Suite POM + Docker + GitHub Actions + Reporte',
        description:
          'Implementación completa desde cero de automatización UI/API confiable, aislada en contenedores y conectada a tu pipeline.',
      },
      {
        id: 'k6-performance',
        title: 'Pruebas de Rendimiento y Carga con k6',
        deliverable: 'Scripts smoke/load + umbrales automatizados en CI',
        description:
          'Detección de cuellos de botella en endpoints críticos antes de lanzamientos o picos de tráfico.',
      },
      {
        id: 'jira-qase-ai',
        title: 'Flujo Jira → Plan de Pruebas → Qase',
        deliverable: 'Estandarización QA + automatización asistida por IA',
        description:
          'Estructura profesional de casos, matrices de trazabilidad y generación acelerada desde tus épicas reales.',
      },
      {
        id: 'guardian-pr',
        title: 'Revisión Automática de PRs con Guardian',
        deliverable: 'Setup en GitHub Actions con cero infraestructura',
        description:
          'Filtro determinista con AST + IA en cada Pull Request para frenar bugs antes de que lleguen a QA.',
      },
      {
        id: 'qa-audit',
        title: 'Auditoría de Deuda de Tests y Shift-Left',
        deliverable: 'Diagnóstico de flakiness + hoja de ruta accionable',
        description:
          'Revisión de suites lentas o inestables, cobertura de rutas críticas y estrategia de calidad por riesgo.',
      },
    ],
    skills: {
      testingAndQa: [
        'Playwright',
        'Page Object Model',
        'k6',
        'Qase',
        'Allure',
        'Postman',
        'Bruno',
        'Vitest',
        'Pest',
        'Pruebas funcionales',
        'Exploratorias',
        'Regresión',
        'E2E',
        'Visual Testing',
      ],
      ciCdAndManagement: [
        'GitHub Actions (workflows y runners)',
        'Docker',
        'Docker Compose',
        'Jira',
        'Confluence',
        'Azure DevOps',
        'ALM Octane',
        'SCRUM',
      ],
      languagesAndData: [
        'TypeScript',
        'JavaScript',
        'SQL',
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
            'Pruebas exploratorias, validación UI/API/BD y detección de 3–7 defectos críticos por ciclo antes de producción.',
        },
        {
          name: 'Priorización y multitarea',
          evidence:
            'Gestión simultánea de hasta 3 módulos y 3 proyectos en paralelo por sprint en GTIM (FEMSA / OXXO).',
        },
        {
          name: 'Documentación y estandarización',
          evidence:
            'Briefs QA para 25+ épicas, matrices de trazabilidad y agentes/skills reutilizables para el equipo.',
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
        file: '/Certificados/_certificado-Curso_de_automatizaciones_con_N8N_e_Inteligencia_Artificial-Sa_l_Sosa_Salazar-20260709-003333.pdf',
      },
      {
        id: 'ai-agents-bigschool',
        title: 'Iniciación al Desarrollo con IA: Programa con Agentes',
        issuer: 'mouredev · BIG school',
        date: 'Junio 2026',
        hours: '6 horas',
        file: '/Certificados/Certificado-Saul-Sosa-Salazar-avm24ql1.pdf',
      },
      {
        id: 'owasp-linkedin',
        title: 'Seguridad defensiva: OWASP como framework',
        issuer: 'LinkedIn Learning',
        date: 'Febrero 2026',
        file: '/Certificados/CertificadoDeFinalizacion_Seguridad defensiva OWASP como framework.pdf',
      },
      {
        id: 'qa-foundations',
        title: 'Fundamentos de la programación: Pruebas de software y QA',
        issuer: 'LinkedIn Learning',
        date: 'Enero 2026',
        file: '/Certificados/CertificadoDeFinalizacion_Fundamentos de la programacion Pruebas de software y QA.pdf',
      },
      {
        id: 'python-santander',
        title: 'Python',
        issuer: 'Santander Open Academy',
        date: 'Octubre 2025',
        hours: '8 horas',
        file: '/Certificados/508_saulsosa2010@hotmail.com.pdf',
      },
    ],
    events: [
      {
        id: 'jornadas-ia-agents',
        title: 'Jornadas formativas: Desarrollo con IA — Programa con Agentes',
        organizer: 'mouredev & BIG school',
        date: 'Junio 2026',
        location: 'Formación intensiva (6 horas)',
        summary:
          'Participación en jornadas prácticas sobre desarrollo de software asistido por agentes de IA, flujos agénticos y automatización aplicada a ingeniería.',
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
        about: { title: 'Sobre mí — About.md', desktopLabel: 'Sobre mí' },
        experience: { title: 'Experiencia y Clientes', desktopLabel: 'Experiencia' },
        projects: { title: 'Proyectos y Casos de Estudio', desktopLabel: 'Proyectos' },
        services: { title: 'Servicios Freelance', desktopLabel: 'Servicios' },
        skills: { title: 'Habilidades — Monitor', desktopLabel: 'Habilidades' },
        certificates: { title: 'Certificados', desktopLabel: 'Certificados' },
        events: { title: 'Eventos', desktopLabel: 'Eventos' },
        terminal: { title: 'Terminal — saul@sdet-os', desktopLabel: 'Terminal.sh' },
        contact: { title: 'Contacto', desktopLabel: 'Contacto' },
        trash: { title: 'Papelera — No mirar', desktopLabel: 'No mirar' },
      },
      labels: {
        openSource: 'Open Source',
        caseStudies: 'Casos de Estudio',
        clientsHeader: 'Clientes y Empresas',
        experienceHeader: 'Trayectoria Profesional',
        problem: 'Problema',
        solution: 'Solución e implementación',
        impact: 'Impacto real',
        viewRepo: 'Abrir repositorio en GitHub',
        downloadCv: 'Descargar CV',
        recommendedForLang: 'Recomendado en Español',
        openPdf: 'Ver certificado PDF',
        requestService: 'Consultar por este servicio',
        technicalSkills: 'Habilidades Técnicas',
        softSkills: 'Habilidades Blandas (con evidencia)',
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
      tagline: 'I build the quality system, not just execute test cases.',
      location: 'Nuevo León, Mexico',
      email: 'saul.sosa.qa@gmail.com',
      linkedin: 'https://linkedin.com/in/saul-sosa-salazar',
      github: 'https://github.com/meden2010',
      avatar: '/avatar.png',
      aboutParagraphs: [
        'Hi, I’m Saúl — a Software Technology Engineer focused on QA Automation and quality architecture, based in Nuevo León, Mexico.',
        'I started out validating mission-critical retail and physical Point-of-Sale systems (FEMSA / OXXO), and later took on building the entire QA area, standards, and CI pipelines from scratch as the first QA at Racing Cargo (ZenIIx), cutting regression cycles from a full week down to 20–30 minutes.',
        'Whenever I spot repetitive friction in the engineering lifecycle, I build tools to eliminate it: including Guardian (a zero-infra Rust AI PR reviewer) and Grimoir (an offline unified HTML test reporter for Playwright, Vitest, Postman, and k6).'
      ],
      summary:
        'Software Technology Engineer with 4+ years of experience in manual and automated QA across logistics and retail/POS platforms. As the first QA at Racing Cargo, I built the QA function from scratch, cutting regression times by >90% using Playwright, Docker, and CI/CD.',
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
    stickyNote: {
      title: 'To do:',
      items: [
        { text: 'Build QA department from scratch', done: true },
        { text: 'Cut 1-week regression down to 25m', done: true },
        { text: 'Automate 200+ Playwright specs', done: true },
        { text: 'Ship Guardian v1.0 in Rust', done: false },
        { text: 'Grab coffee before Friday deploy', done: false },
      ],
    },
    clients: [
      {
        name: 'Racing Cargo',
        project: 'ZenIIx Logistics Platform',
        sector: 'B2B International Logistics',
        period: 'Sep 2025 – Present',
      },
      {
        name: 'GTIM',
        project: 'FEMSA / OXXO Project',
        sector: 'Retail & Point-of-Sale (POS)',
        period: 'May 2022 – Jul 2025',
      },
    ],
    experience: [
      {
        role: 'QA Developer',
        company: 'Racing Cargo (ZenIIx Logistics Platform)',
        location: 'Nuevo León, Mexico',
        period: 'September 2025 – Present',
        highlights: [
          'Built the QA function, environment, and pipeline from scratch as the company’s first QA: test planning, QA briefs across 25+ epics/modules, PR validation, and release sign-off.',
          'Implemented an AI-assisted QA pipeline (Cursor, Jira, Confluence) generating 50–100 importable test cases per module in Qase, accelerating sprint coverage design.',
          'Automated 200+ UI specs (E2E, regression, and visual) with Playwright and Page Object Model across core logistics modules (shipments, quotes, CRM, finance, and SRM), cutting 4-module regression from ~1 week to 20–30 minutes.',
          'Built CI/CD workflows in GitHub Actions and Docker environments to run Playwright and k6 (quotes, shipments, smoke) with unified reporting in Allure and Grimoir.',
          'Detected 3–7 critical defects per cycle prior to production by validating UI, APIs (Postman, Bruno), and data integrity (SQL).',
          'Led Product Discovery sessions with end users to gather requirements, write user stories, and define new modules for the engineering team.',
        ],
      },
      {
        role: 'QA Tester',
        company: 'GTIM (Project: FEMSA / OXXO)',
        location: 'Nuevo León, Mexico',
        period: 'May 2022 – July 2025',
        highlights: [
          'Authored and executed up to 200 test cases per sprint across up to 3 modules and 3 parallel projects, maintaining traceability matrices from user stories and technical specs.',
          'Executed functional testing (integration, regression, smoke, UI) alongside exploratory testing to deeply understand system workflows and business rules.',
          'Validated data integrity and consistency using SQL queries and performed REST API integration testing with Postman.',
          'Executed hardware-software integration testing on physical Point-of-Sale (POS) terminals and managed defects and test cycles in ALM Octane and Azure DevOps.',
        ],
      },
    ],
    projects: [
      {
        id: 'guardian',
        name: 'Guardian',
        stack: ['Rust', 'Tree-sitter AST', 'GitHub Actions', 'BYOK AI'],
        type: 'Open Source · CLI & GitHub Runner',
        repo: 'https://github.com/meden2010/guardian',
        summary:
          'Zero-infra AI Pull Request reviewer that cuts noise and false positives through Tree-sitter AST parsing and a 7-stage deterministic filter.',
        highlights: [
          'Elephant–Goldfish context architecture keeping token usage lean and accurate.',
          '7-stage deterministic filtering funnel prior to LLM evaluation.',
          'Battle-tested in real GitHub Actions workflows with self-hosted runners.',
        ],
        architectureNote: 'diff → Tree-sitter AST → 7-stage filter → AI review → GitHub PR checks',
      },
      {
        id: 'grimoir',
        name: 'Grimoir',
        stack: ['TypeScript', 'Bun', 'Playwright', 'Vitest', 'k6', 'Postman'],
        type: 'Open Source · Unified QA Reporter',
        repo: 'https://github.com/meden2010/grimoir',
        summary:
          'CLI and unified offline-portable HTML report generator consolidating Playwright, Vitest/Jest, Postman/Newman, and k6 runs into a single artifact.',
        highlights: [
          'Merges E2E, unit, API, and load testing results into one self-contained HTML file.',
          'Integrated into ZenIIx’s production release sign-off workflow.',
        ],
        architectureNote: 'Playwright + Vitest + Postman + k6 JSON → Grimoir CLI → Offline HTML',
      },
    ],
    caseStudies: [
      {
        id: 'zenix-regression-ci',
        title: 'From 1-Week Manual Regression to 20–30 Minutes in CI/CD',
        context: 'ZenIIx (Racing Cargo) · 4 core modules (shipments, quotes, CRM, finance/SRM)',
        metric: '>90% faster regression',
        problem:
          'With no prior QA infrastructure, validating each release took roughly a week of repetitive manual checks.',
        solution:
          'Architected Playwright + Page Object Model from scratch (200+ UI specs), isolated Docker test containers, and GitHub Actions pipelines reporting to Allure and Grimoir.',
        impact:
          'Regression cycles dropped to 20–30 minutes while catching 3–7 critical defects per cycle before production.',
      },
      {
        id: 'ai-qa-pipeline',
        title: 'AI-Assisted QA Planning Pipeline (Jira → Qase)',
        context: 'Sprint coverage across 25+ epics and modules',
        metric: '50–100 test cases / module',
        problem:
          'Manually translating Jira epics and Confluence specs into structured test suites created sprint-start bottlenecks.',
        solution:
          'Built Cursor agents and MCP workflows connected to Jira, Confluence, and Qase to generate QA briefs and import-ready test suites.',
        impact:
          'Standardized sprint test coverage from day one with full traceability from user stories to test runs.',
      },
      {
        id: 'unified-observability-grimoir',
        title: 'Unified E2E + API + Load Observability (Grimoir & k6)',
        context: 'Pre-release quality gates in B2B logistics',
        metric: '4 test runners in 1 report',
        problem:
          'Playwright, Vitest, Postman, and k6 outputs lived in separate tools and formats, slowing down release sign-off.',
        solution:
          'Added k6 smoke/load checks in CI for quotes and shipments and unified every suite output into one portable HTML via Grimoir.',
        impact:
          'Single shareable release quality artifact for engineering and business stakeholders.',
      },
    ],
    services: [
      {
        id: 'e2e-setup',
        title: 'Playwright E2E Architecture + CI/CD',
        deliverable: 'POM Suite + Docker + GitHub Actions + Reporting',
        description:
          'End-to-end automated UI & API test setup built from scratch, containerized, and wired into your CI pipeline.',
      },
      {
        id: 'k6-performance',
        title: 'Performance & Load Testing with k6',
        deliverable: 'Smoke/load scripts + automated CI thresholds',
        description:
          'Uncover latency and throughput bottlenecks on critical endpoints before launches or traffic spikes.',
      },
      {
        id: 'jira-qase-ai',
        title: 'Jira → Test Plan → Qase Workflow',
        deliverable: 'QA standardization + AI-assisted test design',
        description:
          'Structured test suites, traceability matrices, and accelerated test generation directly from your epics.',
      },
      {
        id: 'guardian-pr',
        title: 'Automated PR Reviews with Guardian',
        deliverable: 'Zero-infra GitHub Actions deployment',
        description:
          'Deterministic AST + AI pull request checks that catch defects before code ever reaches QA.',
      },
      {
        id: 'qa-audit',
        title: 'Test Debt & Shift-Left QA Audit',
        deliverable: 'Flakiness diagnosis + actionable quality roadmap',
        description:
          'Audit slow or flaky suites, map critical-path coverage gaps, and establish risk-based release gates.',
      },
    ],
    skills: {
      testingAndQa: [
        'Playwright',
        'Page Object Model',
        'k6',
        'Qase',
        'Allure',
        'Postman',
        'Bruno',
        'Vitest',
        'Pest',
        'Functional Testing',
        'Exploratory Testing',
        'Regression',
        'E2E',
        'Visual Testing',
      ],
      ciCdAndManagement: [
        'GitHub Actions (workflows & runners)',
        'Docker',
        'Docker Compose',
        'Jira',
        'Confluence',
        'Azure DevOps',
        'ALM Octane',
        'SCRUM',
      ],
      languagesAndData: [
        'TypeScript',
        'JavaScript',
        'SQL',
        'PHP (Laravel/Vue QA reading)',
        'Rust',
        'HTML',
        'CSS',
      ],
      softSkills: [
        {
          name: 'Ownership & Autonomy',
          evidence:
            'Built the QA function, standards, and CI pipeline from scratch as the first QA at Racing Cargo.',
        },
        {
          name: 'Stakeholder Communication',
          evidence:
            'Led Product Discovery sessions with end users to gather requirements, write user stories, and shape modules.',
        },
        {
          name: 'Analytical Thinking & Attention to Detail',
          evidence:
            'Exploratory testing, UI/API/DB validation, and detection of 3–7 critical bugs per cycle before production.',
        },
        {
          name: 'Prioritization & Multitasking',
          evidence:
            'Managed up to 3 modules and 3 parallel projects per sprint at GTIM (FEMSA / OXXO).',
        },
        {
          name: 'Documentation & Standardization',
          evidence:
            'Authored QA briefs across 25+ epics, traceability matrices, and reusable AI agents/skills.',
        },
        {
          name: 'Adaptability',
          evidence:
            'Transitioned seamlessly from physical retail/POS (FEMSA / OXXO) to B2B logistics (ZenIIx), adopting AI tooling.',
        },
        {
          name: 'Teamwork',
          evidence:
            'Close collaboration with engineering, product, and end users across discovery, PR reviews, and release sign-off.',
        },
      ],
    },
    certificates: [
      {
        id: 'n8n-ai',
        title: 'Automation with n8n & Artificial Intelligence',
        issuer: 'Raiola Networks',
        date: 'July 2026',
        file: '/Certificados/_certificado-Curso_de_automatizaciones_con_N8N_e_Inteligencia_Artificial-Sa_l_Sosa_Salazar-20260709-003333.pdf',
      },
      {
        id: 'ai-agents-bigschool',
        title: 'Intro to AI Development: Coding with Agents',
        issuer: 'mouredev · BIG school',
        date: 'June 2026',
        hours: '6 hours',
        file: '/Certificados/Certificado-Saul-Sosa-Salazar-avm24ql1.pdf',
      },
      {
        id: 'owasp-linkedin',
        title: 'Defensive Security: OWASP as a Framework',
        issuer: 'LinkedIn Learning',
        date: 'February 2026',
        file: '/Certificados/CertificadoDeFinalizacion_Seguridad defensiva OWASP como framework.pdf',
      },
      {
        id: 'qa-foundations',
        title: 'Programming Foundations: Software Testing & QA',
        issuer: 'LinkedIn Learning',
        date: 'January 2026',
        file: '/Certificados/CertificadoDeFinalizacion_Fundamentos de la programacion Pruebas de software y QA.pdf',
      },
      {
        id: 'python-santander',
        title: 'Python',
        issuer: 'Santander Open Academy',
        date: 'October 2025',
        hours: '8 hours',
        file: '/Certificados/508_saulsosa2010@hotmail.com.pdf',
      },
    ],
    events: [
      {
        id: 'jornadas-ia-agents',
        title: 'Training Workshop: AI Development — Coding with Agents',
        organizer: 'mouredev & BIG school',
        date: 'June 2026',
        location: 'Intensive Workshop (6 hours)',
        summary:
          'Hands-on sessions focused on agentic software engineering, AI-assisted development workflows, and practical engineering automation.',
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
        about: { title: 'About Me — About.md', desktopLabel: 'About Me' },
        experience: { title: 'Experience & Clients', desktopLabel: 'Experience' },
        projects: { title: 'Projects & Case Studies', desktopLabel: 'Projects' },
        services: { title: 'Freelance Services', desktopLabel: 'Services' },
        skills: { title: 'Skills — Monitor', desktopLabel: 'Skills' },
        certificates: { title: 'Certificates', desktopLabel: 'Certificates' },
        events: { title: 'Events', desktopLabel: 'Events' },
        terminal: { title: 'Terminal — saul@sdet-os', desktopLabel: 'Terminal.sh' },
        contact: { title: 'Contact', desktopLabel: 'Contact' },
        trash: { title: "Trash — Don't Look", desktopLabel: "Don't Look" },
      },
      labels: {
        openSource: 'Open Source',
        caseStudies: 'Case Studies',
        clientsHeader: 'Clients & Companies',
        experienceHeader: 'Work Experience',
        problem: 'Problem',
        solution: 'Solution & Architecture',
        impact: 'Measured Impact',
        viewRepo: 'Open GitHub repository',
        downloadCv: 'Download Resume',
        recommendedForLang: 'Recommended in English',
        openPdf: 'Open PDF certificate',
        requestService: 'Inquire about this service',
        technicalSkills: 'Technical Skills',
        softSkills: 'Soft Skills (backed by evidence)',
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
