# Easter Egg — BUG-ROIDS (SDET-OS Asteroids)

Rama: `feat/easter-egg-asteroid`

## Concepto
Un Easter Egg 100% opcional y discreto inspirado en **Asteroids (1979)** con estética vectorial de **SDET-OS**. Quien navega el portafolio normalmente no ve ningún banner ni popup; quienes exploran a fondo encuentran **3 fragmentos de clave** y los introducen en la Terminal para desbloquear el minijuego **BUG-ROIDS**.

## Las 3 claves (dinámicas por sesión)
Cada sesión del navegador genera números aleatorios de 3 dígitos (persistidos en `sessionStorage` para mantenerse consistentes durante esa sesión):

| # | Formato | Ubicación | Cómo aparece |
|---|---------|-----------|--------------|
| 1 | `TEST###` | **Papelera / Trash** (`src/apps/TrashApp.tsx`) | Línea sutil de debug al final de la ventana (`[debug] frag 1/3: TEST### · prueba "unlock" en Terminal`). |
| 2 | `BUG###` | **Sobre mí / About Me** (`src/apps/AboutApp.tsx`) | Texto sutil junto a los créditos (visible tanto en desktop como en móvil). |
| 3 | `QA###` | **Nota "Explorar"** (`src/components/os/DesktopWidgets.tsx`) | Solo se revela al completar las **9/9** secciones del portafolio. |

## Comandos en Terminal (`src/apps/TerminalApp.tsx`)
- `ls -a` — muestra el archivo oculto `.keys_hint`.
- `cat .keys_hint` — muestra una pista corta sobre dónde buscar las 3 claves.
- `unlock <clave>` — registra una o varias claves de la sesión actual (ej. `unlock TEST482 BUG109 QA735`). Al llegar a `3/3`, guarda el progreso en `localStorage` y abre **BUG-ROIDS**.
- `play` / `asteroids` / `bugroids` — abre el minijuego cuando ya está desbloqueado.
- `help` — solo incluye `play` después de desbloquear el Easter Egg.

## Sprites y estética — 8-Bit Arcade (NES / Galaga, 1985) (`src/apps/bugroids/sprites.ts`)
- **Sprites pixel-art hechos a mano por matriz exacta** (renderizados con `imageSmoothingEnabled = false` e `image-rendering: pixelated`, sin suavizado ni imágenes externas):
  - **Fondo:** Espacio `#080814` con estrellas 8-bit parpadeantes de varios colores, borde doble arcade y *scanlines* sutiles.
  - **Nave Starfighter (`13×13` @ `3x`):** Fuselaje blanco/gris, cabina cian, puntas de alas rojas, propulsor animado en 2 frames (naranja/amarillo) y escudo pixelado.
  - **Enemigos = Bichos QA 8-bit animados en 2 frames (3 tamaños):**
    - Grande (`16×16` @ `3x`): escarabajo rojo P0 con patas y antenas animadas (`+20`) → se divide en 2 medianos.
    - Mediano (`12×12` @ `3x`): insecto ámbar `FLAKY` con alas animadas y parpadeo ocasional (`+50`) → se divide en 2 pequeños.
    - Pequeño (`8×8` @ `3x`): bichito cian rápido `TYPO` (`+100`).
  - **Bonus Bug (`14×10` @ `3x`):** Avispa/libélula magenta 8-bit con alas animadas en 2 frames y ojos amarillos (`+250` pts + power-up garantizado).
  - **Boss cada 5 oleadas (`24×18` @ `3x`):** **Mega Bug / Reina 8-bit** animada con pinzas y alas (`FRIDAY DEPLOY`, `PROD OUTAGE 500`, `LEGACY MONOLITH`). La cantidad de jefes escala con el nivel: **1 jefe** en oleada 5, **2 jefes** en oleada 10 y **3 jefes** a partir de la oleada 15. Al derrotarlos otorga `+1000 × tier` pts por jefe, suelta power-ups y suma `+1 SHIP` (hasta 4).
  - **Dificultad progresiva:** cada oleada incrementa cantidad de bichos, velocidad, escoltas `FLAKY` (a partir de oleada 6) y frecuencia de UFOs.
  - **Power-Ups QA (`9×9` @ `3x`, se recogen tocándolos o disparándoles):** Cápsulas `[A]` **ASSERT** (triple disparo, 10 s), `[R]` **RETRY** (escudo, 1 impacto) y `[P]` **PARALLEL** (fuego rápido, 10 s).

## Controles y persistencia
- **Desktop:** `←`/`→` o `A`/`D` girar, `↑`/`W` acelerar, `Space` disparar, `P` pausar, `Enter` iniciar/reiniciar.
- **Móvil / Táctil:** botones integrados (`↺`, `↻`, `▲`, `●`) debajo del canvas.
- **Persistencia:**
  - `sessionStorage` (`sdet_os_session_egg_codes`, `sdet_os_egg_keys`, `sdet_os_egg_unlocked`): claves aleatorias y desbloqueo por sesión (al abrir una nueva sesión se generan códigos nuevos y vuelve a estar bloqueado).
  - `localStorage` (`sdet_os_bugroids_highscore`): récord personal persistente.
- **Rendimiento:** `BugRoidsApp` se carga con `React.lazy()` únicamente al abrir la ventana, manteniendo **0 KB** extra en el bundle inicial.
