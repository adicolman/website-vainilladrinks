# Diseño: sitio web de Vainilla Drinks (Vue + Tailwind)

> **Spec funcional original:** `docs/superpowers/specs/2026-11-21-catalogo-tragos-design.md` (recorrido, restricciones de privacidad y flujo por WhatsApp siguen vigentes allí).
> **Diseño visual aprobado:** la maqueta V1 en Pen — los nueve frames `Vainilla Drinks · Inicio y carta`, `Vainilla Drinks · Carta`, `Carta · Detalle abierto`, `Carta · Carrito abierto`, `Carta · Sin resultados`, `Inicio · Móvil`, `Carta · Móvil`, `Detalle · Móvil`, `Carrito · Móvil`. Son la fuente de verdad visual de este sitio.
> **V2 descartada:** el segundo conjunto de frames fue eliminado a propósito por la usuaria; no se usa como referencia.

## Intención

Construir el sitio web real de Vainilla Drinks tomando la maqueta V1 ya validada como diseño. El sitio es una cartelera con canal de consulta: la persona visitante descubre la marca, explora la carta, consulta el detalle de un trago, arma un pedido en el carrito y lo envía por WhatsApp. No hay checkout ni cobros.

Por qué ahora: la maqueta cumpió su función de validar jerarquía y distribución; el spec original pospuso la elección de tecnología "para después de validar la maqueta" — ese momento llegó, y la usuaria eligió **Vue + Tailwind**, delegándome la elección de librería de componentes.

## Objetivos

- Reproducir en código las nueve pantallas V1 (escritorio y móvil) con su estética: crema `#FFF9EE`, azul marino `#12396E`, Montserrat, tarjetas pastel, controles redondeados.
- Portada (`/`) con banner, promociones (ancla "El universo Vainilla") y pie; página `/tragos` con filtros, grilla paginada, popup de detalle, estado vacío, carrito y consulta por WhatsApp.
- Catálogo como **dato estructurado** en el proyecto: un solo archivo para editar tragos, precios o fotos sin tocar el diseño.
- Responsive: móvil se rige por los frames móviles V1; escritorio por los frames de escritorio.
- Build estático publicable gratis (Netlify o GitHub Pages) cuando el contenido real esté listo.

## Fuera de alcance (non-goals) y anti-goals

- Pagos, checkout, registro, datos personales, backend, panel de administración.
- Inventar productos, precios, promociones o texto nuevo: solo el contenido de la maqueta.
- Número real de WhatsApp: se usa un placeholder hasta que se aporte (nunca un número inventado).
- SEO avanzado/SSR (migración a Nuxt evaluada después si hace falta).
- Más páginas que `/`, `/tragos` y un 404 simple.
- Tema oscuro, estilos ajenos a la maqueta V1, o reutilizar el diseño V2 (descartado).

## Restricciones

- Contenido verbatim de la maqueta: 8 tragos (Vainilla Berry, Mango Sunset, Blue Paradise, Mojito de la casa, Daiquiri de frutilla, Maracuyá Spritz, Cookies & Cream, Limonada rosa), 5 categorías (Todos, De autor, Clásicos, Frozen, Sin alcohol), 6 tarjetas por página, 2 páginas, precios ilustrativos con su marca de "ilustrativo".
- Textos de marca de la maqueta (hero, promo `EL UNIVERSO VAINILLA` / `ACÁ EL PLAN ES DISFRUTAR.`, footer, avisos "Carta ilustrativa", "Es una consulta, no una compra").
- Logo real: `marca/vainilladrinks-logo.png`.
- Fotos temporales: los mismos recortes de `inspiracion-diseño/Vainilla Drinks · Inicio y carta.jpg` que usa la maqueta; el reemplazo por fotos reales no debe requerir tocar componentes.
- Idioma: español. Accesibilidad básica: foco visible, navegación por teclado, labels ARIA en dialog/drawer, contraste navy sobre crema.

## Enfoques considerados

1. **HTML/CSS/JS puro.** Simple y sin build, pero la usuaria prefiere Vue + Tailwind y el sitio con componentes queda más mantenible. Descartado.
2. **Vue 3 + Vite (elegido) vs Nuxt.** Nuxt aporta SSR/SSG y rutas por archivos, pero para dos páginas agrega peso y curva; Vite + Vue Router entrega un build estático equivalente y es migrable a Nuxt después. Elegido: **Vue 3 + Vite + Vue Router**.
3. **Librería de componentes: daisyUI (elegida) vs Headless UI.** Headless UI da comportamiento sin estilos (control total del píxel, mucho CSS a mano). **daisyUI** se monta sobre Tailwind y aporta modal, drawer, botones, badges, paginación, navbar y chips ya funcionando, tematizable con los colores Vainilla en una sola configuración. Elegida: **daisyUI** por rapidez y riesgo menor de desviarse de la maqueta.

**Stack final:** Vue 3 + Vite + Vue Router + Tailwind CSS + daisyUI, datos en `src/data/`, estado del carrito con reactive + localStorage, tests con Vitest sobre la lógica pura. Repositorio Git nuevo en la raíz del proyecto (hoy no existe).

## Estructura del sitio

### Acceso a la maqueta (fuente visual)

Los nueve frames están en el documento Pen `file:///C:/Users/adaco/.pencil/documents/54b0d33b-083d-4214-bf17-a607e6fe1728/untitled.pen` (verificado intacto; los frames V2 fueron eliminados):

| Pantalla | Frame ID |
|---|---|
| Portada escritorio (1440×2987) | `MtgAv` |
| Carta escritorio | `CZsut` |
| Detalle abierto escritorio | `BslYx` |
| Carrito abierto escritorio | `SzYS0` |
| Sin resultados escritorio | `tho20` |
| Inicio móvil | `qh0Of` |
| Carta móvil | `wcnEO` |
| Detalle móvil | `SkV3f` |
| Carrito móvil | `QsOfj` |

Secciones de la portada V1 (`MtgAv`): Header · Hero · Brand ticker · Carta (grid de 6 tarjetas) · El universo Vainilla (promoción) · Footer.

### Rutas

- `/` — portada: header (logo, nav Inicio/Nuestra carta/El universo Vainilla, ícono de carrito con contador), banner hero, brand ticker, grid con los 6 primeros tragos, sección promociones (ancla "El universo Vainilla"), pie con slogan, enlaces y aviso "Carta ilustrativa".
- `/tragos` — carta: header; título e intro; filtros por categoría (chips, con "Todos" activo por defecto, reflejados en el query string); grilla de 6 tarjetas × 2 páginas; contador "8 tragos para descubrir"; estado vacío con "Limpiar filtros"; popup de detalle; drawer de carrito.
- 404 simple, con vuelta a la portada.

### Componentes

- `SiteHeader`, `SiteFooter`
- `HeroBanner`, `BrandTicker`, `PromoSection`, `DrinkCard` (portada: los 6 primeros tragos, sin filtros ni paginación)
- `FilterChips`, `DrinkCard`, `DrinkGrid`, `Pagination`, `EmptyState`
- `DrinkDetailDialog` (foto, categoría, nombre, descripción, precio ilustrativo, `QtyStepper`, aviso, CTA "Agregar al pedido", cierre)
- `CartDrawer` (ítems con foto, nombre, precio, `QtyStepper`, "Quitar", aviso de que es consulta), CTA "Consultar por WhatsApp" + "Es una consulta, no una compra."
- `WhatsAppButton` (arma `wa.me/<número placeholder>?text=` con nombre y cantidad de cada trago)

### Datos y estado

- `src/data/tragos.js`: array con `{ id, nombre, categoria, descripcion, precio, colorPastel, foto }` — los 8 tragos existentes; paginación y filtros se derivan de él. Editar el catálogo = editar este archivo.
- `src/config.js`: `WHATSAPP_NUMBER` (placeholder vacío con comentario de reemplazo) y constantes de marca.
- Carrito: store reactivo persistido en localStorage; solo tragos y cantidades (ningún dato personal).

### Estilo

- Tailwind con tokens Vainilla: paleta (crema, navy, pasteles `#F391B5 #FFCA58 #8EC7D8 #B2CD9D #F19791 #F5D76C #F28CB3`), familia Montserrat, radios redondeados, sombras suaves del popup de la maqueta.
- Tema daisyUI "vainilla" mapeando esos tokens (primary = navy, base = crema).

## Decisiones de detalle (tras el builder check)

- **Ubicación del proyecto:** la app Vue vive en la raíz del repositorio (layout estándar de Vite: `package.json`, `src/`, `index.html`). `docs/`, `inspiracion-diseño/` y `marca/` quedan fuera del build y no se publican.
- **Deploy:** diferido hasta que esté el contenido real; hosting por defecto Netlify (build estático de Vite, con fallback SPA/404 al configurarlo). Esta primera etapa no genera configuración de deploy.
- **Carrito en la portada:** la maqueta no muestra un ícono de carrito en estado cerrado, pero el spec funcional exige "acceso visible al carrito"; el sitio agrega un ícono con contador en el header de ambas rutas que abre el `CartDrawer` (mismo componente que en `/tragos`).
- **Tarjetas de la portada:** abren el mismo popup de detalle (reutiliza componentes). Los CTAs de navegación ("Explorar la carta", "Encontrá tu favorito ↗") llevan a `/tragos`.
- **Filtros en URL:** en `/tragos` la categoría activa se refleja en el query string (p. ej. `?categoria=frozen`) para que refrescar y el botón "atrás" conserven el estado.
- **WhatsApp sin número:** mientras `WHATSAPP_NUMBER` esté vacío, el CTA se renderiza deshabilitado (`aria-disabled`, sin enlace). Al configurar el número en `src/config.js` queda como enlace `wa.me` real sin tocar otros archivos.

## Pendientes de contenido (bloquean publicar, no construir)

- Fotos reales de los tragos.
- Número de WhatsApp real.
- Precios y promociones definitivos (hoy son ilustrativos).
- Datos del pie: redes, contacto, copyright definitivo.

## Qué queda al builder

Todo lo implementativo: scaffolding del proyecto Git + Vue/Vite/Tailwind/daisyUI, componentes y rutas, lógica de filtros/paginación/detalle/carrito/mensaje de WhatsApp, mapeo de fotos temporales, tests de la lógica pura, build de producción y preparación del deploy. La verificación será comparar cada página/estado contra los frames V1 correspondientes (capturas) y confirmar que el build pasa.

## Riesgos conocidos

- **Fotos temporales:** los recortes de la imagen de referencia son placeholders; cambiar por fotos reales es reemplazar archivos/entradas de datos sin rehacer layout.
- **Número de WhatsApp placeholder:** el botón no enlazará a un número real hasta que se aporte; debe quedar documentado en `src/config.js`.
- **Mantenimiento del catálogo:** al ser un archivo de datos, los cambios de contenido son manuales (sin admin) — decisión explícita del spec original.
