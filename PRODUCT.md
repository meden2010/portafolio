# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Reclutadores y hiring managers de QA Automation / SDET que entran a evaluar el perfil técnico, experiencia y proyectos de Saúl Sosa Salazar, y a descargar su CV en el formato e idioma que necesiten.

## Product Purpose
Presentar la trayectoria, proyectos, servicios, certificados y eventos de Saúl Sosa Salazar en un portafolio web interactivo que facilite evaluar su perfil profesional y acceder rápido a su CV y canales de contacto. El éxito significa que un reclutador o hiring manager entienda rápidamente su valor como QA Automation Engineer / SDET, verifique evidencia real y descargue el CV o inicie contacto sin fricción.

## Positioning
Experiencia interactiva tipo sistema operativo de escritorio (gestor de ventanas, terminal interactiva, monitor de sistema y escena 3D) que demuestra ingeniería real en lugar de ser una landing estática convencional.

## Operating Context
- Visitantes que alternan entre escritorio y móvil durante procesos de reclutamiento o revisión de candidatos.
- Necesidad de acceso directo a versiones de CV ATS y Moderno tanto en español como en inglés.
- Flujo de validación automatizado existente con Playwright (`npm run test:e2e`).

## Capabilities and Constraints
- **Paridad bilingüe ES/EN:** todo el contenido visible y los CVs deben estar disponibles con paridad real en ambos idiomas.
- **Desktop y móvil:** la experiencia interactiva debe funcionar bien tanto en escritorio como en móvil sin perder claridad ni usabilidad.
- **Aplicaciones actuales:** `About`, `Experience`, `Projects`, `Services`, `Certificates`, `Events`, `Terminal`, `SystemMonitor`, `Contact` y `Trash`, gestionadas mediante un entorno de ventanas (`WindowManagerContext`) y preferencias (`PreferencesContext`).
- **Indefinido por ahora:** prioridades de accesibilidad específicas más allá de usabilidad general y contraste legible (sin estándar WCAG formal fijado en este documento).

## Brand Commitments
- **Identidad:** Saúl Sosa Salazar — QA Automation Engineer | SDET.
- **Temas clave de perfil:** Playwright, CI/CD, k6, Guardian (Rust) y Grimoir.
- **Activos comprometidos:** CVs en ES/EN (ATS y Moderno), avatar personal (`public/avatar.png`), vistas previas de certificados (`public/cert-previews/`), imágenes (`public/images/`), modelos 3D (`public/models/`) y wallpapers (`public/wallpapers/`).

## Evidence on Hand
- Datos estructurados del portafolio: `src/data/portfolio.ts`.
- CVs descargables (ES/EN, ATS y Moderno): `CV/` y `public/CV/` (`Saul_Sosa_CV_ATS.pdf`, `Saul_Sosa_CV_ATS_EN.pdf`, `Saul_Sosa_CV_Moderno.pdf`, `Saul_Sosa_CV_Modern_EN.pdf`).
- Certificados y previews: `Certificados/` y `public/cert-previews/`.
- Assets visuales y 3D: `public/avatar.png`, `public/images/`, `public/models/`, `public/wallpapers/`.
- Ausencias a no fabricar: no inventar testimonios, métricas de impacto no respaldadas por `src/data/portfolio.ts` ni claims externos de clientes.

## Product Principles
- **Claridad para reclutadores primero:** la metáfora de sistema operativo debe sumar personalidad sin ocultar ni retrasar el acceso al perfil, proyectos, contacto o descarga de CV.
- **Evidencia real sobre adornos:** priorizar proyectos verificables, certificados y CVs reales en lugar de contenido de relleno.
- **Paridad ES/EN real:** ningún cambio de contenido o UI debe dejar huecos entre español e inglés.
- **Usabilidad sin depender de pantalla grande:** la interacción debe sentirse natural y legible tanto en escritorio como en móvil.
