# Catálogo de tragos en Pen — Plan de maqueta

> **Estado/revisión:** este plan registra la primera maqueta y conserva sus pasos completados como historial. Para completar el alcance con la estética nueva, seguir `docs/superpowers/plans/2026-11-21-catalogo-tragos-estetica-vainilla.md` y el diseño `docs/superpowers/specs/2026-11-21-catalogo-tragos-estetica-vainilla-design.md`. En el documento Pen activo se preservan `Vainilla Drinks · Inicio y carta` y `Vainilla Drinks · Carta`.

> **Para agentes de implementación:** SUB-SKILL REQUERIDA: usar `superpowers:executing-plans` para ejecutar este plan paso a paso. Los pasos usan casillas (`- [ ]`) para el seguimiento.

**Objetivo:** Crear en el canvas Pen una maqueta responsive de la portada y el catálogo `/tragos`, incluyendo popup de detalle y carrito de consulta por WhatsApp.

**Arquitectura:** Trabajar en el documento Pen activo, conservando el frame existente y añadiendo frames de página separados para escritorio y móvil. Definir un pequeño lenguaje visual y componentes reutilizables; usar placeholders para fotos y contenido aún no proporcionados. No implementar código de sitio.

**Stack:** pen.dev canvas y archivo `.pen` activo; assets de referencia en `inspiracion-diseño/` y logo en `marca/vainilladrinks-logo.png`. El sitio aún no tiene stack de código.

**Especificación:** `docs/superpowers/specs/2026-11-21-catalogo-tragos-design.md`

## Restricciones globales

- El sitio es una cartelera y canal de consulta, no una tienda con checkout.
- No incluir cobros, transacciones, registro ni recopilación/almacenamiento de datos personales.
- El pedido se revisa y se envía por WhatsApp; no se envía automáticamente.
- La portada contiene banner y promociones; el catálogo vive en una página independiente `/tragos`.
- El catálogo debe contemplar filtros por tipo de trago y paginación.
- El detalle se muestra en un popup y permite agregar cantidad al pedido.
- Debe verse usable en celular y escritorio.
- Las imágenes compartidas son referencias visuales, no fotos definitivas para publicar; usar placeholders para contenido fotográfico.
- No inventar precios, ingredientes, descripciones, categorías ni datos reales del emprendimiento.
- Para la primera versión, catálogo y promociones se plantean como datos estructurados del proyecto; no diseñar un panel de administración.

## Enfoque de revisión

- Texto sobre fotografía de banner con contraste insuficiente: revisar el contraste en la captura de la portada y añadir overlay o superficie de texto si hace falta.
- Tarjetas, popup o carrito recortados: revisar límites y problemas de clipping de todos los frames de Pen.
- Filtros, paginación o acciones difíciles de usar en móvil: revisar captura del catálogo móvil y que no haya controles demasiado apretados.
- Jerarquía confusa entre productos y promociones: confirmar que `/tragos` muestre solo catálogo y que promociones permanezcan en portada.
- Carrito con apariencia de checkout o solicitud de datos: confirmar que la acción final se presente como consulta por WhatsApp, sin formularios ni cobros.

---

### Tarea 1: Preparar el lenguaje visual y la portada de escritorio

**Archivos:**
- Modificar: documento Pen activo `file:///C:/Users/adaco/.pencil/documents/965f5505-e6ba-4e68-8ff1-71b38d2d2d88/untitled.pen`
- Referencia: `marca/vainilladrinks-logo.png`
- Referencias visuales: `inspiracion-diseño/imagen.jpeg`, `inspiracion-diseño/imagen2.jpeg`, `inspiracion-diseño/imagen3.jpeg`, `inspiracion-diseño/imagen4.jpeg`

**Interfaces:**
- Consume: dirección visual aprobada en la especificación.
- Produce: componentes visuales base (encabezado, botones, tarjeta de trago y etiquetas de filtro) y frame de portada de escritorio; conservar el frame vacío preexistente.

- [x] **Paso 1: Definir tokens visuales y componentes reutilizables**

Crear una paleta compacta inspirada por el logo y las referencias: fondos neutros oscuros/claros, azul marino y rosa como acentos; establecer jerarquía tipográfica y espaciado. Crear componentes para encabezado, acción principal, tarjeta y etiqueta de filtro.

- [x] **Paso 2: Diseñar portada de escritorio**

Agregar un frame de página de escritorio con navegación, banner fotográfico placeholder y llamada “Ver carta”, sección de promociones y pie sencillo. Usar imagen4 para composición; no colocar capturas completas de referencia como contenido.

- [x] **Paso 3: Revisar la portada**

Tomar una captura del frame completo y comprobar jerarquía, contraste del banner, legibilidad y límites del frame. Ajustar antes de seguir.

**Verificación:** `TakeScreenshot` de la portada; `Get` para comprobar dimensiones y problemas de clipping.

### Tarea 2: Diseñar catálogo de escritorio y estados de pedido

**Archivos:**
- Modificar: documento Pen activo descrito en la Tarea 1.

**Interfaces:**
- Consume: paleta, componentes y logo definidos en la Tarea 1.
- Produce: frame independiente de `/tragos` con filtros, rejilla de productos y paginación; estado de popup de detalle y estado de carrito con CTA de WhatsApp.

- [x] **Paso 1: Construir la vista `/tragos`**

Crear encabezado compacto, filtros por tipo, tarjetas reutilizadas de la Tarea 1 y paginación. Mostrar una cantidad representativa de tarjetas con placeholders y contenido ficticio claramente temporal; seguir imagen1 para la idea de catálogo amplio e imagen2 para el lenguaje de tarjetas.

- [x] **Paso 2: Crear el popup de detalle y el carrito**

Representar un popup con foto placeholder, nombre y descripción de muestra, selector de cantidad y acción para agregar. Añadir un estado de carrito con ítems/cantidades, edición o eliminación y acción rotulada como consulta por WhatsApp. No incluir campos personales ni pago.

- [x] **Paso 3: Revisar catálogo y estados**

Tomar capturas del catálogo, popup, carrito y estado vacío de filtro. Comprobar que cada estado sea reconocible, la navegación de vuelta al catálogo sea clara y no haya datos presentados como reales.

**Verificación:** `TakeScreenshot` de cada estado; `Get` para revisar clipping, alineación y dimensiones.

### Tarea 3: Adaptar las vistas principales a móvil

**Archivos:**
- Modificar: documento Pen activo descrito en la Tarea 1.

**Interfaces:**
- Consume: componentes y contenido temporal de las Tareas 1 y 2.
- Produce: frames móviles para portada, catálogo, popup de detalle y carrito en un viewport angosto.

- [x] **Paso 1: Crear portada y catálogo móvil**

Reorganizar el encabezado, banner, promociones, filtros y tarjetas para un ancho de teléfono. Mantener `/tragos` como una vista de catálogo limpia; adaptar la paginación y acciones a una columna o distribución compacta.

- [x] **Paso 2: Adaptar popup y carrito a móvil**

Mostrar el detalle y el resumen del pedido en un formato que quepa en pantalla, con controles y CTA de WhatsApp visibles y fáciles de tocar.

- [x] **Paso 3: Revisar estados móviles**

Tomar capturas de los frames móviles y comprobar que no haya solapamientos, texto recortado ni controles excesivamente apretados.

**Verificación:** `TakeScreenshot` de los frames móviles; `Get` para revisar límites y clipping.

### Tarea 4: Revisión final y guardado

**Archivos:**
- Modificar: documento Pen activo descrito en la Tarea 1.

**Interfaces:**
- Consume: todas las vistas de las Tareas 1–3.
- Produce: documento Pen revisado y guardado para validación del emprendimiento.

- [x] **Paso 1: Ejecutar revisión visual completa**

Comprobar consistencia del lenguaje visual, contraste, orden de secciones, estados de filtro vacío, popup, carrito y adaptaciones móviles. Corregir problemas directamente en los frames existentes, sin borrar ni rehacer la maqueta completa.

- [x] **Paso 2: Guardar el documento Pen**

Guardar el documento activo y confirmar con una captura final que las páginas están visibles en el canvas.

**Verificación:** revisar dimensiones con `Get` y capturas finales de portada escritorio, catálogo escritorio, estados de popup/carrito y catálogo móvil. En esta maqueta `Get` reportó clipping para algunos hijos anidados que sí aparecen completos en las capturas; la discrepancia queda documentada en el ledger y no se tomó como clipping visual confirmado.
