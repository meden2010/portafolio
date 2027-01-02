# SDET-OS — Portafolio de Saúl Sosa Salazar

Portafolio interactivo inspirado en un escritorio macOS (**SDET-OS**), construido con React, TypeScript, Vite y Three.js (con carga diferida y **0 KB** de Three.js en móvil y `prefers-reduced-motion`).

> **Bilingüe (ES / EN)** · **Tema Oscuro / Claro** · **4 versiones de CV (Moderno & ATS)** · **CI con Playwright E2E + Axe-core A11y**

---

## Características principales

- **Escritorio interactivo tipo OS:** ventanas arrastrables y redimensionables en desktop, navegación adaptada a móvil, Finder para Sobre mí / Certificados / Eventos, Dock y TopBar con cambio instantáneo de idioma y tema.
- **Proyectos Open Source & Casos de Estudio:** vista split-pane con arquitectura, problema, solución e impacto de [Guardian](https://github.com/meden2010/guardian) (`v1.4.2`, revisor de PRs con IA en Rust) y [Grimoir](https://github.com/meden2010/grimoir) (reporter HTML offline unificado para Playwright, Vitest, k6 y Lighthouse), además de Meden (asistente personal por Telegram sobre Hermes Agent) y casos reales de automatización QA y retail/POS.
- **Terminal interactiva (`Terminal.sh`):** comandos `help`, `whoami`, `ls`, `cat about`, `open <app>`, `theme`, `lang`, `report`, `contact` — y un **Easter Egg oculto** desbloqueable explorando el sistema (documentado en [EASTER_EGG.md](./EASTER_EGG.md)).
- **Certificados protegidos:** vistas previas en imagen con marca de agua (sin exponer los PDFs originales en el repositorio).
- **Calidad y accesibilidad verificadas en CI:**
  - Suite E2E y responsive en **Playwright** (desktop 1440/1280, tablet 768, móvil 390 y WebKit).
  - Auditoría automática de accesibilidad con **`@axe-core/playwright`**.
  - Reporte E2E publicado en vivo vía GitHub Actions.

## Stack

- **Frontend:** React 18, TypeScript, Vite 6, Lucide Icons
- **3D Intro (solo desktop):** Three.js, `@react-three/fiber`, `@react-three/drei` (lazy-loaded)
- **Testing & QA:** Playwright, `@axe-core/playwright`, GitHub Actions

## Desarrollo local

```bash
# Instalar dependencias
npm install

# Levantar servidor de desarrollo (http://localhost:5173)
npm run dev

# Compilar para producción (type-check + bundle)
npm run build

# Vista previa del build de producción
npm run preview

# Ejecutar suite E2E + A11y con Playwright
npm run test:e2e
```

## Estructura del proyecto

```text
src/
├── apps/                # Apps del escritorio (About, Projects, Experience, Terminal, Trash, BugRoids...)
├── components/
│   ├── 3d/              # Escena MacBook 3D (lazy-loaded solo en desktop)
│   └── os/              # Window, Dock, TopBar, DesktopWidgets, Finder, CvModal, Lightbox
├── data/portfolio.ts    # Contenido completo bilingüe (ES / EN)
├── state/               # WindowManagerContext y PreferencesContext
├── styles/theme.css     # Sistema de diseño (dark/light + responsive)
└── utils/               # Helpers de viewport y Easter Egg
tests/                   # Suites E2E, responsive, A11y y Easter Egg en Playwright
public/                  # Assets públicos (CVs, imágenes, vistas previas de certificados)
```

## Contacto

- **LinkedIn:** [linkedin.com/in/saul-sosa-salazar](https://www.linkedin.com/in/saul-sosa-salazar/)
- **GitHub:** [github.com/meden2010](https://github.com/meden2010)
