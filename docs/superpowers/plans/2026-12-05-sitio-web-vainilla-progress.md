# Progreso — Sitio web Vainilla Drinks

**Plan:** `2026-12-05-sitio-web-vainilla.md`
**Modo:** ejecución nativa (inline), TDD por tarea, una revisión final con contexto fresco.

## Estado

| # | Tarea | Estado |
|---|---|---|
| 1 | Scaffolding (Git + Vue + Vite + Tailwind + daisyUI) | ✅ commit `174f408` |
| 2 | Datos del catálogo, fotos y lógica de filtros/paginación | ✅ commit `63feeaf` |
| 3 | Store del carrito | ✅ commit `3f73a41` |
| 4 | Utilidad de WhatsApp y configuración | ✅ commit `1f874b0` |
| 5 | Componentes DrinkCard y QtyStepper | ✅ commit `b68d6f6` |
| 6 | Shell del sitio y portada `/` | ✅ commit `2dd235e` (+ fix `82fccc7`) |
| 7 | Página `/tragos` | ✅ commit `2dd235e` |
| 8 | Popup de detalle y estado global de UI | ✅ commit `68babe5` |
| 9 | Drawer de carrito y botón de WhatsApp | 🔵 implementado y verificado; commit pendiente |
| 10 | 404, responsive móvil y verificación final | 🔵 implementado y verificado; commit pendiente |

## Notas y decisiones en ejecución

- Repo nuevo `git init -b main` en la raíz del proyecto (no había repositorio previo; worktree no aplica).
- Usuario configuró email/name local de git para los commits.
- `vue-router` instalado en **v5** (el plan preveía v4): API verificada compatible (`createRouter`, `createWebHistory`, `useRoute`, `useRouter`).
- **Task 2:** las 9 fotos se generan con `scripts/recortar-fotos.ps1` (System.Drawing, sin dependencias) y se verificaron visualmente — 8 tragos en el orden correcto + hero. El script evita literales no-ASCII porque PowerShell 5.1 lee los `.ps1` como ANSI sin BOM (la `ñ` de la carpeta se rompía); la ruta se descubre por comodín.
- **Verificación visual:** el navegador integrado de Pen quedó bloqueado ("A capture is already running"), así que se usa `scripts/capturar.mjs` (Chrome headless + CDP). Pitfalls detectados y resueltos en el script: perfil único por ejecución (Chrome restaura pestañas viejas), screenshot de calentamiento antes del real (el primer frame tras navegar venía viejo) y doble `requestAnimationFrame` + espera tras abrir el popup (el compositor pinta con retardo respecto al DOM).

### Discrepancias plan ↔ maqueta (resueltas al transcribir el copy)

1. **Etiqueta de categoría en la tarjeta:** la tarjeta del Mojito dice `CLÁSICO` (singular) pero el chip de filtro dice `Clásicos`. → `Trago` tiene dos campos: `categoria` (canónico, coincide con `categorias`) y `etiqueta` (verbatim de la tarjeta).
2. **Búsqueda y orden en la maqueta:** el frame de carta incluye un input "Buscar un sabor o ingrediente" y "Ordenar por: Recomendados ↓", pero **no están en el alcance aprobado** (el spec funcional dice solo "filtros por tipo de trago" y el diseño aprobado lista chips + paginación). → No se implementan.
3. **Textos del carrito distintos por breakpoint:** escritorio usa "Podés revisar las cantidades antes de consultar." arriba del CTA y "Es una consulta, no una compra." abajo; móvil invierte y usa "Revisá las cantidades antes de consultar." → resolver con variantes responsivas (Task 9).
4. **Precio en el popup de detalle:** escritorio = `$6.500` + línea "Precio ilustrativo"; móvil = `$6.500 · ilustrativo` → resolver con variantes responsivas (Task 8).
5. **El plan mencionaba el aviso "La consulta se revisa y se envía desde WhatsApp.", que NO existe en la maqueta.** → usar solo textos verbatim.
6. **El plan decía que el modal de detalle incluía el aviso "Carta la ilustrativa · Sabores y precios de referencia.", pero el frame `BslYx` (detalle escritorio) NO lo contiene.** → no se incluye; solo textos verbatim del frame.
7. **El plan describía el drawer sin encabezado, pero los frames `SzYS0`/`QsOfj` tienen "Tu pedido" + "N tragos seleccionados".** → se incluyen (verbatim). El contador cuenta tragos (filas), no unidades: el frame dice "2 tragos seleccionados" con cantidades 1 y 2; singular "1 trago seleccionado" es la forma mínima del plural.
8. **El plan decía "panel lateral derecho (daisyUI drawer-end o fixed)" para ambos breakpoints, pero el frame móvil `QsOfj` es un bottom-sheet con mangito** (y=214, alto 630) y el escritorio `SzYS0` es un panel derecho bajo el header (x=940, y=104, w=500) — no cubre el header. → se implementó según los frames.
9. **"Quitar" cambia de forma por breakpoint:** escritorio = texto al lado del stepper; móvil = pill `#F0EDDF` a la derecha. Divisores `#E3DDCE` solo entre filas (no después de la última); botón × con fondo `#F0EDDF`. → según frames.
10. **La portada móvil (`qh0Of`) muestra SOLO 2 destacados + botón "Ver toda →"**, no los 6 primeros tragos del plan. → decisión del usuario: seguir el frame (2 destacados + "Ver toda →" a `/tragos`); en escritorio siguen los 6 (`MtgAv`).
11. **El hero móvil (`qh0Of`) omite "Elegí el tuyo y poné el resto del mundo en pausa." y "Fruta de verdad / Mezclas con personalidad".** → decisión del usuario: ocultarlos en móvil; en escritorio siguen visibles (`MtgAv`).
12. **El header móvil de los frames tiene "Ver carta" + hamburguesa** (el menú abierto no está en ningún frame). → decisión del usuario: implementar ambos; la hamburguesa abre un panel con los 3 links existentes (Inicio / Nuestra carta / El universo Vainilla). El carrito se mantiene (decisión aprobada del spec). Además el CTA "Encontrá tu favorito ↗" pasa a `lg:` para no solaparse con "Ver carta".
13. **Chips de filtro inactivos llevan fondo `#F0EDDF`** (pill visible, no texto suelto) y en móvil se parten 3+2. Corrección de fidelidad aplicada en `FilterChips` y grids `grid-cols-2` (tarjetas 165px portada / 173px carta a 390px, exactas a los frames).

## Cambios pendientes / diferidos

- Deploy (Netlify), `WHATSAPP_NUMBER` real, fotos reales: fuera de este plan.
