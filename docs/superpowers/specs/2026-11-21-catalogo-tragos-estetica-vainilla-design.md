# Diseño revisado: experiencia completa de Vainilla Drinks

> **V1 archivada para comparación:** sus nueve frames permanecen intactos. La propuesta visual más reciente crea una composición V2 paralela en `docs/superpowers/specs/2026-11-21-catalogo-tragos-v2-nueva-estructura-design.md`.
> El V2 aprobado crea sus nueve pantallas desde cero y cambia la estructura, no el recorrido.

## Intención

Recrear en Pen el alcance del documento `2026-11-21-catalogo-tragos-design.md` con la estética nueva ya validada en los frames `Vainilla Drinks · Inicio y carta` y `Vainilla Drinks · Carta`. El objetivo es una maqueta visual coherente de escritorio y móvil, no implementar un sitio funcional.

Esta revisión conserva los recorridos, las restricciones de contenido y la consulta por WhatsApp del diseño original. Reemplaza su antigua dirección visual oscura por el lenguaje Vainilla actual.

## Objetivos

- Conservar sin cambios los dos frames existentes: portada de escritorio y carta de escritorio.
- Completar los estados visuales que faltan del alcance original:
  - Carta de escritorio con detalle abierto.
  - Carta de escritorio con carrito abierto.
  - Carta de escritorio con estado vacío de filtros.
  - Portada móvil.
  - Carta móvil.
  - Detalle móvil.
  - Carrito móvil.
- Reutilizar la información ya presente en la maqueta: ocho tragos, categorías, descripciones y precios ilustrativos; no añadir productos ni datos reales nuevos.
- Mantener textos y estructuras editables en Pen. Las fotografías seguirán siendo placeholders temporales hasta que el usuario aporte/reemplace las imágenes.
- Presentar el carrito como una consulta que la persona revisa y envía por WhatsApp, no como una compra con checkout.

## Fuera de alcance

- Implementar una web, interacciones reales, enlaces funcionales o código de producción.
- Procesar pagos, crear cuentas, recopilar datos personales o enviar pedidos automáticamente.
- Agregar un número de WhatsApp, catálogo real, precios definitivos, ingredientes o promociones no proporcionados.
- Diseñar un panel de administración o una base de datos.
- Volver al tema negro de `imagen.jpeg`; esa referencia guía densidad y organización, no la identidad visual.

## Personas y uso

La persona visitante llega desde la portada, explora la carta, abre un detalle para entender un producto, arma una consulta con cantidades y decide si la envía desde WhatsApp. En móvil las mismas tareas deben caber en una interfaz clara con controles cómodos.

## Enfoques considerados

1. **Conservar los frames Vainilla aprobados y completar los estados faltantes (elegido).** Evita rehacer decisiones ya validadas; se añaden siete frames de estado/dispositivo con componentes y contenido coherentes con la portada y la carta actuales.
2. **Recrear todos los frames desde cero.** Podría unificar el conjunto, pero duplicaría trabajo y arriesgaría perder la portada y carta ya aprobadas.
3. **Implementar un sitio funcional.** Se descarta porque el pedido actual es una revisión de la maqueta Pen y faltan fotos, número de WhatsApp y contenido definitivo.

## Dirección visual

- Base: fondo crema (`#FFF9EE`), azul marino (`#12396E`), tipografía Montserrat y controles redondeados, en línea con los dos frames actuales.
- Catálogo: tarjetas de tres columnas en escritorio, con fotografía temporal y paneles pastel; en móvil, grilla compacta de dos columnas.
- Mantener la marca, jerarquía y lenguaje de botones existentes. Los overlays y paneles de detalle/carrito usan superficies claras, bordes suaves y un scrim sobrio; no introducir una estética oscura genérica.
- Las imágenes actuales son recursos temporales recortados de la referencia; el diseño debe permitir reemplazarlas sin reorganizar la estructura.

## Inventario de pantallas

### Frames existentes que se conservan

1. **Inicio · escritorio** — `Vainilla Drinks · Inicio y carta`, 1440×2987.
2. **Carta · escritorio** — `Vainilla Drinks · Carta`, 1440×1660; muestra seis productos de la primera página y paginación de dos páginas.

### Frames nuevos

3. **Carta · detalle abierto · escritorio** — duplicar la carta de escritorio como fondo visual y abrir un diálogo con un producto existente, fotografía temporal, nombre, categoría, descripción/precio ilustrativos, selector de cantidad estático y acción “Agregar al pedido”. Cerrar vuelve visualmente al catálogo.
4. **Carta · carrito abierto · escritorio** — carta de fondo con panel lateral de pedido; mostrar productos y cantidades, controles de ajuste/eliminación y CTA “Consultar por WhatsApp”. No incluir formularios ni pago.
5. **Carta · sin resultados · escritorio** — estado de búsqueda/filtro vacío con explicación breve y acción visual para limpiar filtros.
6. **Inicio · móvil** — adaptación vertical de marca, hero, llamada a la carta/promoción y pie.
7. **Carta · móvil** — encabezado compacto, título, filtros y búsqueda reorganizados, grilla de dos columnas y paginación.
8. **Detalle · móvil** — diálogo adaptado como panel inferior de pantalla; imagen, contenido existente, cantidad y CTA visibles.
9. **Carrito · móvil** — panel inferior/pantalla de resumen con cantidades editables visualmente y CTA de consulta por WhatsApp.

Las pantallas nuevas serán frames top-level independientes en el documento Pen. Los frames existentes no se mueven, renombran ni reemplazan.

## Flujos y contenido

- Catálogo: usar las cinco categorías ya presentes (`Todos`, `De autor`, `Clásicos`, `Frozen`, `Sin alcohol`), búsqueda y paginación. La página 1 muestra seis tragos; la página 2 representa los dos restantes.
- Detalle: usar `Vainilla Berry` como producto de muestra por ser la primera tarjeta existente. No agregar ingredientes ni afirmaciones que no estén ya en la maqueta.
- Carrito: mostrar hasta dos de los productos existentes con cantidades de ejemplo. El CTA es una consulta; no mostrar total de compra, pago ni datos personales.
- Estado vacío: comunicar que los filtros no encontraron tragos y ofrecer limpiar filtros.
- Todo control de filtros, búsqueda, cantidades y paginación es estático; solo se representa el estado visual.

## Móvil y accesibilidad visual

- Usar un ancho de teléfono de 390 px. Los frames serán lo bastante altos para mostrar el contenido previsto completo en el canvas, sin clipping.
- Carta móvil: controles de filtro y acciones con al menos 44 px de alto cuando el espacio lo permita; preservar jerarquía y contraste de la paleta actual.
- Detalle y carrito móvil deben mantener el CTA principal visible y no simular formularios de compra.

## Restricciones y decisiones abiertas

- El número de WhatsApp no está proporcionado; usar solo un CTA rotulado, sin URL ni número inventado.
- Los datos visibles son ilustrativos y temporales; conservar exactamente los ya usados en las dos pantallas existentes.
- La estética nueva prevalece sobre la referencia antigua: no copiar fondos negros ni tarjetas oscuras.
- Al terminar, revisar visualmente los siete frames nuevos contra los dos existentes, guardar el documento y actualizar la documentación del plan anterior para indicar qué se conserva y qué se completa.

## Revisión previa

- Builder check independiente: no quedaron preguntas importantes antes de preparar el plan de implementación.
