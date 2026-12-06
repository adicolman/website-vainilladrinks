# Sitio web Vainilla Drinks — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir el sitio web de Vainilla Drinks (portada + /tragos con filtros, detalle, carrito y consulta por WhatsApp) fiel a la maqueta V1 aprobada.

**Architecture:** Vue 3 + Vite + Vue Router en la raíz del repositorio, estilos con Tailwind CSS v4 + daisyUI, datos del catálogo en un archivo, carrito en un store reactivo con localStorage, lógica pura separada en `src/utils/` para testear con Vitest. El sitio es 100% estático: sin backend, sin pagos, sin datos personales.

**Tech Stack:** vue ^3.5, vue-router ^4, vite ^7, @vitejs/plugin-vue, tailwindcss ^4 (plugin `@tailwindcss/vite`), daisyui ^5, vitest + @vue/test-utils + jsdom, Git.

**Spec:** `docs/superpowers/specs/2026-12-05-sitio-web-vainilla-design.md` (diseño aprobado) y `docs/superpowers/specs/2026-11-21-catalogo-tragos-design.md` (spec funcional vigente).

## Global Constraints

- Copy **verbatim** de la maqueta V1: no inventar productos, precios, promociones ni textos nuevos. Los frames V1 son la fuente: documento Pen `file:///C:/Users/adaco/.pencil/documents/54b0d33b-083d-4214-bf17-a607e6fe1728/untitled.pen` (IDs en la tabla del spec).
- Fuera de alcance: checkout, cobros, registro, datos personales, backend, panel de admin, más páginas que `/`, `/tragos` y 404.
- `WHATSAPP_NUMBER` en `src/config.js` inicia vacío (`''`); nunca inventar un número real. CTA deshabilitado hasta que se configure.
- Paleta: crema `#FFF9EE`, navy `#12396E`, pasteles `#F391B5 #FFCA58 #8EC7D8 #B2CD9D #F19791 #F5D76C #CDB8DE #E9AABD #F28CB3`, grises `#536A82 #7E8996 #E3DDCE #F0EDDF #F3F0E5`. Tipografía Montserrat (400/500/700/800/900). Controles redondeados (radius ≥ 12px; botones pill).
- Catálogo: exactamente 8 tragos, 5 categorías (`Todos, De autor, Clásicos, Frozen, Sin alcohol`), 6 tarjetas por página, 2 páginas. Precios como strings (`"$6.500"`); sin aritmética de precios en ninguna parte (no hay totales).
- Fotos temporales: solo recortes de `inspiracion-diseño/Vainilla Drinks · Inicio y carta.jpg` hacia `public/fotos/`; reemplazo futuro = cambiar archivos/entradas de `src/data/tragos.js` sin tocar componentes.
- La app vive en la raíz del repo; `docs/`, `inspiracion-diseño/`, `marca/` quedan fuera del build. Un commit por tarea. UI y docs en español.

## Review Focus

Los cinco casos que el spec implica pero que ninguna tarea testea "de paso" — cada uno con su prueba en la tarea dueña:

1. **Filtro con menos de 6 resultados + página 2 → grilla en blanco.** Seleccionar categoría debe resetear la página a 1. → Test en Task 7: con `?categoria=clasicos` en página 2, la grilla muestra sus elementos y `pagina` vuelve a 1.
2. **El query string es la fuente de verdad del filtro** (refresh, deep-link, botón atrás). → Test en Task 7: montar `CatalogPage` con `route.query.categoria='frozen'` deja el chip Frozen activo y la grilla filtrada.
3. **WhatsApp sin número no debe producir un enlace roto, y con número debe codificar el mensaje.** → Tests en Task 4 (`armarUrlWhatsApp('')` → `null`; con número → `wa.me/...?text=` encoded) y render en Task 9 (CTA `aria-disabled` sin `href`).
4. **localStorage corrupto o con datos viejos no debe romper la app.** → Test en Task 3: sembrar JSON inválido e inicializar el store vacío sin lanzar.
5. **Layout móvil a 390px** (tarjetas en 2 columnas, dialog y drawer sin scroll horizontal, CTA visible). → Verificación visual en Task 10 contra los frames móviles `qh0Of`, `wcnEO`, `SkV3f`, `QsOfj` a ancho 390.

---

### Task 1: Scaffolding (Git + Vue + Vite + Tailwind + daisyUI)

**Files:**
- Create: `package.json`, `vite.config.js`, `.gitignore`, `index.html`, `README.md`
- Create: `src/main.js`, `src/App.vue`, `src/style.css`, `src/router/index.js`, `src/pages/HomePage.vue` (placeholder)
- Test: `tests/smoke.spec.js`

**Interfaces:**
- Produces: `vite.config.js` con plugins `vue()` y `tailwindcss()` y bloque `test: { environment: 'jsdom' }` (importar `defineConfig` de `vitest/config`); scripts `dev`, `build`, `preview`, `test` (`vitest run`). Router exporta `router` con rutas `/` y (placeholder) cualquier otra → futuro 404.

- [ ] **Step 1: Git e init**

  `git init -b main` en la raíz. Crear `.gitignore` (`node_modules/`, `dist/`, `.env*`) y `README.md` con: `npm install`, `npm run dev`, `npm test`, `npm run build`.

- [ ] **Step 2: Escribir el test fallido**

```js
// tests/smoke.spec.js
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '../src/App.vue'
import { router } from '../src/router'

describe('smoke', () => {
  it('la app monta y la ruta / renderiza la portada', async () => {
    router.push('/')
    await router.isReady()
    const wrapper = mount(App, { global: { plugins: [router] } })
    expect(wrapper.text()).toContain('Portada (placeholder)')
  })
})
```

- [ ] **Step 3: Correr el test y verlo fallar**

  Run: `npm test` — Expected: FAIL (falta `package.json` / dependencias).

- [ ] **Step 4: Instalar dependencias**

  `npm init -y` luego `npm i vue vue-router` y `npm i -D vite @vitejs/plugin-vue vitest @vue/test-utils jsdom tailwindcss @tailwindcss/vite daisyui`. Dejar scripts en `package.json` (`dev: vite`, `build: vite build`, `preview: vite preview`, `test: vitest run`).

- [ ] **Step 5: Crear la app mínima**

  - `index.html`: Montserrat vía Google Fonts (`family=Montserrat:wght@400;500;700;800;900`), `<div id="app">`, `<script type="module" src="/src/main.js">`.
  - `src/style.css`: `@import "tailwindcss";` + `@plugin "daisyui";` + tema `vainilla` (según docs daisyUI v5 para Tailwind v4: base `#FFF9EE`, primary `#12396E`, radius redondeado) + `@theme { --font-sans: "Montserrat", sans-serif; }`.
  - `src/App.vue`: `<router-view />`.
  - `src/pages/HomePage.vue`: renderiza `Portada (placeholder)`.
  - `src/router/index.js`: `createWebHistory`, ruta `/` → HomePage, exporta `router`.
  - `src/main.js`: `createApp(App).use(router).mount('#app')` e importa `./style.css`.

- [ ] **Step 6: Test y build en verde**

  Run: `npm test` → PASS; `npm run build` → exit 0.

- [ ] **Step 7: Commit**

  `git add -A && git commit -m "chore: scaffolding del sitio Vue + Vite + Tailwind + daisyUI"`

---

### Task 2: Datos del catálogo, fotos temporales y lógica de filtros/paginación

**Files:**
- Create: `scripts/recortar-fotos.ps1`, `public/fotos/*.jpg` (9 archivos)
- Create: `src/data/tragos.js`, `src/utils/catalogo.js`
- Test: `tests/catalogo.spec.js`

**Interfaces:**
- Produces: `Trago = { id, nombre, categoria, descripcion, precio, color, foto }` (foto = `"/fotos/<id>.jpg"`); `src/data/tragos.js` exporta `tragos: Trago[]` (8, en orden de la maqueta) y `categorias: string[]` (`['Todos','De autor','Clásicos','Frozen','Sin alcohol']`); `filtrarPorCategoria(tragos: Trago[], categoria: string): Trago[]`; `paginar(lista: Trago[], pagina: number, porPagina = 6): Trago[]`.

- [ ] **Step 1: Escribir los tests fallidos**

```js
// tests/catalogo.spec.js
import { describe, it, expect } from 'vitest'
import { filtrarPorCategoria, paginar } from '../src/utils/catalogo'
import { tragos } from '../src/data/tragos'

describe('catálogo', () => {
  it('Todos devuelve los 8 tragos en orden', () => {
    expect(tragos).toHaveLength(8)
    expect(filtrarPorCategoria(tragos, 'Todos').map(t => t.nombre)).toEqual([
      'Vainilla Berry', 'Mango Sunset', 'Blue Paradise', 'Mojito de la casa',
      'Daiquiri de frutilla', 'Maracuyá Spritz', 'Cookies & Cream', 'Limonada rosa'
    ])
  })
  it('filtra por categoría', () => {
    expect(filtrarPorCategoria(tragos, 'De autor').map(t => t.nombre))
      .toEqual(['Vainilla Berry', 'Blue Paradise', 'Maracuyá Spritz'])
    expect(filtrarPorCategoria(tragos, 'Frozen')).toHaveLength(2)
    expect(filtrarPorCategoria(tragos, 'Clásicos').map(t => t.nombre))
      .toEqual(['Mojito de la casa'])
    expect(filtrarPorCategoria(tragos, 'Inexistente')).toEqual([])
  })
  it('pagina de a 6 con 2 páginas', () => {
    const p1 = paginar(tragos, 1)
    expect(p1).toHaveLength(6)
    expect(p1[0].nombre).toBe('Vainilla Berry')
    expect(paginar(tragos, 2).map(t => t.nombre))
      .toEqual(['Cookies & Cream', 'Limonada rosa'])
    expect(paginar(tragos, 3)).toEqual([])
  })
})
```

- [ ] **Step 2: Correr y ver fallar** — `npm test` → FAIL (archivos inexistentes).

- [ ] **Step 3: Script de recorte de fotos**

  Crear `scripts/recortar-fotos.ps1` (System.Drawing, sin dependencias) que recorta de la referencia y guarda en `public/fotos/`:

  | archivo | x | y | w | h |
  |---|---|---|---|---|
  | vainilla-berry.jpg | 64 | 1146 | 310 | 282 |
  | mango-sunset.jpg | 398 | 1146 | 310 | 282 |
  | blue-paradise.jpg | 732 | 1146 | 310 | 282 |
  | mojito-casa.jpg | 1066 | 1146 | 310 | 282 |
  | daiquiri-frutilla.jpg | 64 | 1608 | 310 | 282 |
  | maracuya-spritz.jpg | 398 | 1608 | 310 | 282 |
  | cookies-cream.jpg | 732 | 1608 | 310 | 282 |
  | limonada-rosa.jpg | 1066 | 1608 | 310 | 282 |
  | hero.jpg | 760 | 110 | 680 | 430 |

  Fuente: `inspiracion-diseño/Vainilla Drinks · Inicio y carta.jpg`. Ejecutar el script y verificar: `Get-ChildItem public/fotos | Measure-Object` → 9 archivos; abrir dos y confirmar que son fotos de tragos (no texto).

- [ ] **Step 4: Implementar datos y utilidades**

  `src/data/tragos.js` con los 8 tragos verbatim:

  | id | nombre | categoria | descripcion | precio | color |
  |---|---|---|---|---|---|
  | vainilla-berry | Vainilla Berry | DE AUTOR | Frutilla · vainilla · frutos rojos | $6.500 | #F391B5 |
  | mango-sunset | Mango Sunset | FROZEN | Mango · maracuyá · ron | $6.800 | #FFCA58 |
  | blue-paradise | Blue Paradise | DE AUTOR | Curaçao · ananá · vodka | $6.800 | #8EC7D8 |
  | mojito-casa | Mojito de la casa | CLÁSICO | Ron · lima · menta fresca | $6.000 | #B2CD9D |
  | daiquiri-frutilla | Daiquiri de frutilla | FROZEN | Frutilla · ron · limón | $6.500 | #F19791 |
  | maracuya-spritz | Maracuyá Spritz | DE AUTOR | Maracuyá · espumante · soda | $7.000 | #F5D76C |
  | cookies-cream | Cookies & Cream | SIN ALCOHOL | Vainilla · cookies · crema | $5.800 | #CDB8DE |
  | limonada-rosa | Limonada rosa | SIN ALCOHOL | Limón · frutos rojos · menta | $4.800 | #E9AABD |

  (Nota: `categoria` es el valor en mayúsculas de la tarjeta; el filtro compara contra las categorías de `categorias` sin importar mayúsculas — normalizar con `toLowerCase()` en `filtrarPorCategoria`.) `src/utils/catalogo.js`: `filtrarPorCategoria` (devuelve todo si `categoria === 'Todos'` o no coincide) y `paginar` (índices fuera de rango → `[]`).

- [ ] **Step 5: Tests en verde** — `npm test` → PASS.

- [ ] **Step 6: Commit** — `git add -A && git commit -m "feat: datos del catálogo, fotos temporales y lógica de filtros"`

---

### Task 3: Store del carrito

**Files:**
- Create: `src/stores/cart.js`
- Test: `tests/cart.spec.js`

**Interfaces:**
- Produces: `useCarrito()` → objeto reactivo singleton con `items: { id, nombre, cantidad }[]`, `agregar(trago: {id,nombre}, cantidad: number): void` (suma si el id ya existe), `setCantidad(id: string, cantidad: number): void` (si `cantidad < 1` elimina el ítem), `quitar(id: string): void`, `vaciar(): void`, `cantidadTotal: number` (getter). Persiste en `localStorage` con clave `vainilla-cart` tras cada mutación; lectura inicial tolerante a JSON inválido o forma incorrecta (→ `[]`).

- [ ] **Step 1: Tests fallidos**

```js
// tests/cart.spec.js
import { describe, it, expect, beforeEach } from 'vitest'
import { useCarrito } from '../src/stores/cart'

beforeEach(() => { localStorage.clear(); useCarrito().vaciar() })

describe('carrito', () => {
  it('agrega y acumula la misma bebida', () => {
    const c = useCarrito()
    c.agregar({ id: 'vainilla-berry', nombre: 'Vainilla Berry' }, 1)
    c.agregar({ id: 'vainilla-berry', nombre: 'Vainilla Berry' }, 2)
    expect(c.items).toHaveLength(1)
    expect(c.items[0].cantidad).toBe(3)
    expect(c.cantidadTotal).toBe(3)
  })
  it('setCantidad a 0 elimina el ítem', () => {
    const c = useCarrito()
    c.agregar({ id: 'mango-sunset', nombre: 'Mango Sunset' }, 2)
    c.setCantidad('mango-sunset', 0)
    expect(c.items).toEqual([])
  })
  it('sobrevive a localStorage corrupto', () => {
    localStorage.setItem('vainilla-cart', '{oops')
    const c = useCarrito()
    expect(c.items).toEqual([])
  })
})
```

  Nota: como el store es singleton, el test de storage corrupto debe recrear el módulo — usar `vi.resetModules()` + `await import('../src/stores/cart')` en ese test.

- [ ] **Step 2: Correr y ver fallar** — `npm test` → FAIL.

- [ ] **Step 3: Implementar** — `src/stores/cart.js` con `reactive` + `watch`/guardado manual en cada mutación y `computed` para `cantidadTotal`.

- [ ] **Step 4: Tests en verde** — `npm test` → PASS.

- [ ] **Step 5: Commit** — `git commit -am "feat: store del carrito con persistencia"`

---

### Task 4: Utilidad de WhatsApp y configuración

**Files:**
- Create: `src/config.js`, `src/utils/whatsapp.js`
- Test: `tests/whatsapp.spec.js`

**Interfaces:**
- Produces: `src/config.js` exporta `WHATSAPP_NUMBER = ''` (con comentario: reemplazar por el número real en formato internacional cuando se aporte). `src/utils/whatsapp.js` exporta `armarMensaje(items: {id,nombre,cantidad}[]): string` y `armarUrlWhatsApp(numero: string, mensaje: string): string | null`.

- [ ] **Step 1: Tests fallidos**

```js
// tests/whatsapp.spec.js
import { describe, it, expect } from 'vitest'
import { armarMensaje, armarUrlWhatsApp } from '../src/utils/whatsapp'

describe('whatsapp', () => {
  it('arma el mensaje con nombre y cantidad de cada trago', () => {
    expect(armarMensaje([
      { id: 'vainilla-berry', nombre: 'Vainilla Berry', cantidad: 2 },
      { id: 'mango-sunset', nombre: 'Mango Sunset', cantidad: 1 }
    ])).toBe('Hola Vainilla Drinks, quiero consultar:\n- 2x Vainilla Berry\n- 1x Mango Sunset')
  })
  it('sin número devuelve null', () => {
    expect(armarUrlWhatsApp('', 'hola')).toBeNull()
  })
  it('con número arma wa.me con el mensaje codificado', () => {
    const msg = 'Hola Vainilla Drinks, quiero consultar:\n- 1x Mojito de la casa'
    expect(armarUrlWhatsApp('5491100000000', msg))
      .toBe('https://wa.me/5491100000000?text=' + encodeURIComponent(msg))
  })
  it('carrito vacío → mensaje solo con saludo', () => {
    expect(armarMensaje([])).toBe('Hola Vainilla Drinks, quiero consultar:')
  })
})
```

- [ ] **Step 2: Correr y ver fallar** — `npm test` → FAIL.

- [ ] **Step 3: Implementar** — `armarUrlWhatsApp` trimmea el número; vacío → `null`.

- [ ] **Step 4: Tests en verde** — `npm test` → PASS.

- [ ] **Step 5: Commit** — `git commit -am "feat: utilidad de mensaje y URL de WhatsApp"`

---

### Task 5: Componentes DrinkCard y QtyStepper

**Files:**
- Create: `src/components/DrinkCard.vue`, `src/components/QtyStepper.vue`
- Test: `tests/DrinkCard.spec.js`, `tests/QtyStepper.spec.js`

**Interfaces:**
- Consumes: `Trago` (Task 2).
- Produces: `DrinkCard`: props `{ trago: Trago }`, emits `select` con el trago. Tarjeta: foto arriba (`<img :src="trago.foto">` con `object-fit: cover`), panel inferior del color del trago, texto navy: categoría (uppercase, bold, 11-12px), nombre (bold 18-20px), descripción, precio bold, botón pill crema "Ver trago ↗". `QtyStepper`: props `{ cantidad: number, min?: number }` (default 1), emits `update:cantidad` (v-model); pill `#F0EDDF` con `−  valor  +`; botón `−` deshabilitado en `min`.

- [ ] **Step 1: Tests fallidos**

```js
// tests/DrinkCard.spec.js
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import DrinkCard from '../src/components/DrinkCard.vue'
import { tragos } from '../src/data/tragos'

describe('DrinkCard', () => {
  it('renderiza el trago verbatim', () => {
    const w = mount(DrinkCard, { props: { trago: tragos[0] } })
    expect(w.text()).toContain('Vainilla Berry')
    expect(w.text()).toContain('DE AUTOR')
    expect(w.text()).toContain('Frutilla · vainilla · frutos rojos')
    expect(w.text()).toContain('$6.500')
    expect(w.find('img').attributes('src')).toBe('/fotos/vainilla-berry.jpg')
  })
  it('emite select al hacer clic en Ver trago', async () => {
    const w = mount(DrinkCard, { props: { trago: tragos[1] } })
    await w.get('button').trigger('click')
    expect(w.emitted('select')[0]).toEqual([tragos[1]])
  })
})
```

```js
// tests/QtyStepper.spec.js
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import QtyStepper from '../src/components/QtyStepper.vue'

describe('QtyStepper', () => {
  it('suma y resta emitiendo update:cantidad', async () => {
    const w = mount(QtyStepper, { props: { cantidad: 1 } })
    const [btnMenos, btnMas] = w.findAll('button')
    await btnMas.trigger('click')
    expect(w.emitted('update:cantidad')[0]).toEqual([2])
    expect(btnMenos.attributes('disabled')).toBeDefined()
    await btnMenos.trigger('click')
    expect(w.emitted('update:cantidad')).toHaveLength(1)
  })
})
```

- [ ] **Step 2: Correr y ver fallar** — `npm test` → FAIL.

- [ ] **Step 3: Implementar** — estilos Tailwind con los tokens del spec (navy sobre pastel, pill crema).

- [ ] **Step 4: Tests en verde** — `npm test` → PASS.

- [ ] **Step 5: Commit** — `git commit -am "feat: tarjeta de trago y control de cantidad"`

---

### Task 6: Shell del sitio y portada `/`

**Files:**
- Create: `src/components/SiteHeader.vue`, `SiteFooter.vue`, `HeroBanner.vue`, `BrandTicker.vue`, `PromoSection.vue`
- Modify: `src/pages/HomePage.vue`, `src/router/index.js`, `src/App.vue`
- Test: `tests/HomePage.spec.js`, `tests/SiteHeader.spec.js`

**Interfaces:**
- Consumes: `DrinkCard` (Task 5), `tragos` (Task 2).
- Produces: `SiteHeader` lee `useCarrito().cantidadTotal` y emite `abrir-carrito`. `HomePage` renderiza secciones en orden: header, hero (`gbfuQ`), ticker (`ihW7J`), sección `#carta` (grid de los **primeros 6** tragos con `DrinkCard`, títulos verbatim: "LA CARTA" / "¿Cuál es tu mood hoy?" / "Frutales, cremosos, clásicos o sin alcohol." / "Hay un Vainilla para cada plan."), promo `#universo` (`G6EwB`), footer (`CNCFS`).

- [ ] **Step 1: Tests fallidos**

```js
// tests/HomePage.spec.js
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import HomePage from '../src/pages/HomePage.vue'
import DrinkCard from '../src/components/DrinkCard.vue'
import { router } from '../src/router'

describe('HomePage', () => {
  it('renderiza hero, 6 tarjetas, promo y footer verbatim', async () => {
    router.push('/'); await router.isReady()
    const w = mount(HomePage, { global: { plugins: [router] } })
    expect(w.text()).toContain('HECHOS PARA DISFRUTAR. HECHOS PARA VOS.')
    expect(w.text()).toContain('UN SORBO.')
    expect(w.text()).toContain('OTRA ONDA.')
    expect(w.text()).toContain('Explorar la carta')
    expect(w.text()).toContain('ACÁ EL PLAN')
    expect(w.text()).toContain('ES DISFRUTAR.')
    expect(w.text()).toContain('Carta ilustrativa · Sabores y precios de referencia.')
    expect(w.findAllComponents(DrinkCard)).toHaveLength(6)
    expect(w.text()).not.toContain('Cookies & Cream') // es de la página 2
  })
})
```

```js
// tests/SiteHeader.spec.js
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SiteHeader from '../src/components/SiteHeader.vue'
import { router } from '../src/router'

describe('SiteHeader', () => {
  it('muestra nav, contador de carrito y emite abrir-carrito', async () => {
    const w = mount(SiteHeader, { global: { plugins: [router] } })
    expect(w.text()).toContain('Nuestra carta')
    expect(w.get('a[href="/tragos"]').exists()).toBe(true)
    await w.get('[data-test="cart-button"]').trigger('click')
    expect(w.emitted('abrir-carrito')).toHaveLength(1)
  })
})
```

- [ ] **Step 2: Correr y ver fallar** — `npm test` → FAIL.

- [ ] **Step 3: Implementar componentes**

  - Copy exacto leyendo los frames del Pen: hero = 8 textos de `gbfuQ`, ticker = 7 de `ihW7J`, promo = 6 de `G6EwB`, footer = 10 de `CNCFS`, header = 4 de `nNzcQ` + logo `marca/vainilladrinks-logo.png` (copiar a `public/` en este paso) + ícono de carrito con contador (decisión del spec: "acceso visible al carrito").
  - Nav: Inicio → `/`, Nuestra carta → `/tragos`, El universo Vainilla → `/#universo`, CTA "Encontrá tu favorito ↗" → `/tragos`, hero CTA "Explorar la carta ↓" → ancla in-page `#carta`.
  - Ticker: marquee CSS con `prefers-reduced-motion` respetado.
  - `App.vue`: `<SiteHeader @abrir-carrito=...>` (estado del drawer se conecta en Task 9; por ahora stub que no hace nada) + `<router-view>` + `<SiteFooter />`.

- [ ] **Step 4: Tests en verde** — `npm test` → PASS; `npm run build` → exit 0.

- [ ] **Step 5: Verificación visual**

  `npm run dev` (background) → captura con el navegador del harness (`http://localhost:5173`) → comparar con el frame `MtgAv` (TakeScreenshot en el Pen). Ajustes de spacing/color permitidos; copy no.

- [ ] **Step 6: Commit** — `git commit -am "feat: shell del sitio y portada"`

---

### Task 7: Página `/tragos` — filtros, grilla, paginación y estado vacío

**Files:**
- Create: `src/components/FilterChips.vue`, `DrinkGrid.vue`, `Pagination.vue`, `EmptyState.vue`, `src/pages/CatalogPage.vue`
- Test: `tests/FilterChips.spec.js`, `tests/CatalogPage.spec.js`

**Interfaces:**
- Consumes: `filtrarPorCategoria`, `paginar`, `categorias`, `tragos` (Task 2); `DrinkCard` (Task 5).
- Produces: `FilterChips`: props `{ categorias: string[], activa: string }`, emite `seleccionar(categoria)`. `Pagination`: props `{ pagina: number, totalPaginas: number }`, emite `cambiar(pagina)`. `EmptyState`: emite `limpiar`. `CatalogPage`: sincroniza `route.query.categoria` (URL → estado y chip → `router.push({ query })`); `pagina` en `ref` local, reset a 1 en cada cambio de categoría; render: header, título "Elegí tu próximo favorito" + intro, chips, contador "8 tragos para descubrir" (o `N tragos...` según filtro), grilla 3 columnas desktop / 2 móvil, paginación "← 1 2 Siguiente →", `EmptyState` cuando el filtrado da 0.

- [ ] **Step 1: Tests fallidos**

```js
// tests/FilterChips.spec.js
it('emite la categoría elegida y marca la activa', async () => {
  const w = mount(FilterChips, { props: { categorias: ['Todos','Frozen'], activa: 'Todos' } })
  expect(w.findAll('button')).toHaveLength(2)
  await w.findAll('button')[1].trigger('click')
  expect(w.emitted('seleccionar')[0]).toEqual(['Frozen'])
})
```

```js
// tests/CatalogPage.spec.js
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import CatalogPage from '../src/pages/CatalogPage.vue'
import { router } from '../src/router'

describe('CatalogPage', () => {
  it('deep-link con query aplica el filtro (Review Focus #2)', async () => {
    router.push('/tragos?categoria=frozen'); await router.isReady()
    const w = mount(CatalogPage, { global: { plugins: [router] } })
    expect(w.text()).toContain('Mango Sunset')
    expect(w.text()).not.toContain('Vainilla Berry')
    expect(w.get('[data-test="chip-frozen"]').classes().join(' ')).toContain('active')
  })
  it('cambiar de filtro resetea la página a 1 (Review Focus #1)', async () => {
    router.push('/tragos'); await router.isReady()
    const w = mount(CatalogPage, { global: { plugins: [router] } })
    await w.get('[data-test="page-2"]').trigger('click')   // página 2: Cookies & Cream visible
    expect(w.text()).toContain('Cookies & Cream')
    await w.get('[data-test="chip-clasicos"]').trigger('click')
    expect(w.text()).toContain('Mojito de la casa')
    expect(router.currentRoute.value.query.categoria).toBe('clasicos')
    expect(w.get('[data-test="page-2"]').exists()).toBe(false) // 1 resultado → 1 página
  })
  it('estado vacío con filtro sin resultados (Review Focus del spec)', async () => {
    vi.mock('../src/data/tragos', () => ({ tragos: [], categorias: ['Todos','Frozen'] }))
    router.push('/tragos?categoria=frozen'); await router.isReady()
    const w = mount(CatalogPage, { global: { plugins: [router] } })
    expect(w.text()).toContain('Limpiar filtros')
    await w.get('[data-test="limpiar"]').trigger('click')
    expect(router.currentRoute.value.query.categoria).toBeUndefined()
  })
})
```

  Nota: en `CatalogPage` usar `data-test` en chips, paginación y limpiar. El mock de `vi.mock` va al inicio del archivo (hoisting) — si el test de deep-link necesita datos reales, separar los mocks en un archivo de test aparte (`tests/CatalogPage.empty.spec.js`).

- [ ] **Step 2: Correr y ver fallar** — `npm test` → FAIL.

- [ ] **Step 3: Implementar** — chips pill (`Todos` activo = navy/blanco), grid responsive (`grid-cols-2 lg:grid-cols-3`, gap del spec), paginación con círculo activo navy, estado vacío copiado verbatim del frame `tho20` (leer sus textos vía Pen MCP) con botón "Limpiar filtros".

- [ ] **Step 4: Tests en verde** — `npm test` → PASS; `npm run build` → exit 0.

- [ ] **Step 5: Verificación visual** — captura de `/tragos` → comparar con `CZsut`; con `?categoria=clasicos` vacío no aplica con datos reales → comparar estado vacío forzado (cambiar temporalmente un filtro en datos) contra `tho20`.

- [ ] **Step 6: Commit** — `git commit -am "feat: página de carta con filtros, paginación y estado vacío"`

---

### Task 8: Popup de detalle y estado global de UI

**Files:**
- Create: `src/stores/ui.js`, `src/components/DrinkDetailDialog.vue`
- Modify: `src/App.vue`, `src/pages/HomePage.vue`, `src/pages/CatalogPage.vue`
- Test: `tests/DrinkDetailDialog.spec.js`

**Interfaces:**
- Consumes: `useCarrito()` (Task 3), `QtyStepper` (Task 5).
- Produces: `src/stores/ui.js` exporta `ui = reactive({ detalle: Trago | null, drawerAbierto: false })`. `DrinkDetailDialog`: renderiza modal (daisyUI) cuando `ui.detalle`; contenido verbatim del frame `BslYx`: foto grande arriba, categoría, nombre, descripción, precio con "· ilustrativo", `QtyStepper`, aviso "Carta ilustrativa · Sabores y precios de referencia.", CTA pill navy "Agregar al pedido", botón "×" de cierre. Al agregar: `useCarrito().agregar(...)`, cierra `ui.detalle = null` y abre `ui.drawerAbierto = true`. Al cerrar (×, backdrop, ESC): solo `ui.detalle = null`. El clic en `select` de cualquier `DrinkCard` setea `ui.detalle`.

- [ ] **Step 1: Test fallido**

```js
// tests/DrinkDetailDialog.spec.js
import { describe, it, expect, nextTick } from 'vitest'
import { mount } from '@vue/test-utils'
import DrinkDetailDialog from '../src/components/DrinkDetailDialog.vue'
import { ui } from '../src/stores/ui'
import { useCarrito } from '../src/stores/cart'
import { tragos } from '../src/data/tragos'
import { router } from '../src/router'

describe('DrinkDetailDialog', () => {
  it('muestra el trago, agrega al carrito y abre el drawer', async () => {
    const w = mount(DrinkDetailDialog, { global: { plugins: [router] } })
    ui.detalle = tragos[0]
    await nextTick()
    expect(w.text()).toContain('Vainilla Berry')
    expect(w.text()).toContain('$6.500 · ilustrativo')
    await w.get('[data-test="agregar"]').trigger('click')
    expect(useCarrito().items[0]).toMatchObject({ id: 'vainilla-berry', cantidad: 1 })
    expect(ui.detalle).toBeNull()
    expect(ui.drawerAbierto).toBe(true)
  })
})
```

- [ ] **Step 2: Correr y ver fallar** — `npm test` → FAIL.

- [ ] **Step 3: Implementar** — modal centrado con sombra suave, esquinas 28px, foto panorámica; en grids, `@select="ui.detalle = $event"`.

- [ ] **Step 4: Tests en verde** — `npm test` → PASS.

- [ ] **Step 5: Verificación visual** — abrir un trago en dev → comparar con `BslYx` (escritorio) y `SkV3f` (móvil, full-screen: el dialog en móvil debe ocupar toda la pantalla con la foto arriba, como el frame).

- [ ] **Step 6: Commit** — `git commit -am "feat: popup de detalle con agregar al pedido"`

---

### Task 9: Drawer de carrito y botón de WhatsApp

**Files:**
- Create: `src/components/CartDrawer.vue`
- Modify: `src/components/SiteHeader.vue` (conectar `abrir-carrito` → `ui.drawerAbierto`), `src/App.vue`
- Test: `tests/CartDrawer.spec.js`

**Interfaces:**
- Consumes: `useCarrito()` (Task 3), `armarMensaje`/`armarUrlWhatsApp`/`WHATSAPP_NUMBER` (Task 4), `ui` (Task 8), `QtyStepper`.
- Produces: `CartDrawer`: panel lateral derecho (daisyUI drawer-end o fixed) cuando `ui.drawerAbierto`; ítems con foto, nombre, precio, `QtyStepper`, "Quitar"; divisor; aviso "La consulta se revisa y se envía desde WhatsApp." / "Es una consulta, no una compra."; CTA navy "Consultar por WhatsApp": `:href="url ?? undefined"`, `aria-disabled` + clase deshabilitada cuando `url === null`. Cerrar → `ui.drawerAbierto = false`. Header: contador = `cantidadTotal`.

- [ ] **Step 1: Test fallido**

```js
// tests/CartDrawer.spec.js
import { describe, it, expect, nextTick } from 'vitest'
import { mount } from '@vue/test-utils'
import CartDrawer from '../src/components/CartDrawer.vue'
import { ui } from '../src/stores/ui'
import { useCarrito } from '../src/stores/cart'
import { router } from '../src/router'

describe('CartDrawer', () => {
  it('renderiza ítems, permite quitar y gatea el CTA (Review Focus #3)', async () => {
    const c = useCarrito()
    c.agregar({ id: 'vainilla-berry', nombre: 'Vainilla Berry' }, 2)
    ui.drawerAbierto = true
    const w = mount(CartDrawer, { global: { plugins: [router] } })
    await nextTick()
    expect(w.text()).toContain('Vainilla Berry')
    expect(w.text()).toContain('Es una consulta, no una compra.')
    const cta = w.get('[data-test="cta-whatsapp"]')
    expect(cta.attributes('aria-disabled')).toBe('true')
    expect(cta.attributes('href')).toBeUndefined()
    await w.get('[data-test="quitar"]').trigger('click')
    expect(c.items).toEqual([])
  })
})
```

  Test aparte con `vi.mock('../src/config', () => ({ WHATSAPP_NUMBER: '5491100000000' }))`: el CTA tiene `href` que empieza con `https://wa.me/5491100000000?text=`.

- [ ] **Step 2: Correr y ver fallar** — `npm test` → FAIL.

- [ ] **Step 3: Implementar** — overlay oscuro `#12396E66`, panel crema con sombra, cierre por × y backdrop.

- [ ] **Step 4: Tests en verde** — `npm test` → PASS; `npm run build` → exit 0.

- [ ] **Step 5: Verificación visual** — con 2 ítems, comparar con `SzYS0` (escritorio) y `QsOfj` (móvil).

- [ ] **Step 6: Commit** — `git commit -am "feat: drawer de carrito con consulta por WhatsApp"`

---

### Task 10: 404, responsive móvil y verificación final

**Files:**
- Create: `src/pages/NotFoundPage.vue`
- Modify: `src/router/index.js` (catch-all), `src/style.css` (ajes finos), `README.md`
- Test: `tests/NotFound.spec.js`

**Interfaces:**
- Produces: ruta `/:pathMatch(.*)*` → NotFound con enlace a `/` ("Volver al inicio" — único texto nuevo permitido, marcado como copy de UI neutro).

- [ ] **Step 1: Test fallido** — montar router en `/no-existe` y esperar el texto de NotFound.

- [ ] **Step 2: Implementar** — página simple crema/navy.

- [ ] **Step 3: Tests en verde** — `npm test` → PASS.

- [ ] **Step 4: Verificación visual escritorio** — recorrer `/` y `/tragos` completos y comparar frame por frame con `MtgAv`, `CZsut`, `BslYx`, `SzYS0`, `tho20`. Registrar diferencias aceptadas (fotos temporales) en el ledger.

- [ ] **Step 5: Verificación móvil (Review Focus #5)** — con el navegador del harness a ancho 390: `/` vs `qh0Of`, `/tragos` vs `wcnEO`, detalle vs `SkV3f`, carrito vs `QsOfj`. Confirmar: sin scroll horizontal, tarjetas en 2 columnas, CTA "Consultar por WhatsApp" visible sin scroll, chips envueltos en 2 filas.

- [ ] **Step 6: Build final y commit** — `npm run build` → exit 0; `git add -A && git commit -m "feat: 404, responsive móvil y ajustes finales"`.

---

## Fuera de este plan (deferido por diseño)

- Deploy (Netlify) y `WHATSAPP_NUMBER` real: cuando el contenido esté listo (spec, "Pendientes de contenido").
- Fotos reales: reemplazar archivos en `public/fotos/` + `src/data/tragos.js`.
- Migración a Nuxt/SEO: evaluada después si hace falta.
