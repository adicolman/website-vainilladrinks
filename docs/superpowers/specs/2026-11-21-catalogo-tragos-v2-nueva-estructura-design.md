# Diseño V2: nueva estructura para Vainilla Drinks

## Intención

Crear desde cero un segundo conjunto de nueve pantallas Pen para Vainilla Drinks. Las nueve pantallas actuales se conservan como V1, sin cambios; V2 mantiene la estética reconocible de Vainilla, pero propone una estructura y jerarquía de contenido distintas.

La revisión cambia la composición visual, no el recorrido funcional aprobado: descubrir la marca → explorar la carta → consultar un detalle → revisar el pedido → decidir si se envía por WhatsApp.

## Objetivos

- Añadir nueve frames top-level V2 al mismo documento Pen, separados y rotulados claramente para compararlos con V1.
- Diseñar de cero una nueva composición para escritorio y móvil; no copiar, reemplazar, mover ni editar los árboles de capas existentes.
- Mantener una identidad Vainilla reconocible: fondo crema, azul marino, tipografía Montserrat, tarjetas pastel, logo y controles redondeados.
- Reutilizar únicamente los ocho tragos, categorías, descripciones y precios ilustrativos ya existentes.
- Mantener fotografías como placeholders temporales, reemplazables después sin reestructurar las pantallas.
- Mantener el flujo de consulta por WhatsApp sin convertirlo en una compra.

## Fuera de alcance

- Modificar o eliminar cualquiera de los nueve frames V1.
- Implementar interacciones reales, sitio web, enlaces, backend o datos dinámicos.
- Añadir productos, precios definitivos, ingredientes, promociones o afirmaciones no proporcionadas.
- Procesar pagos, recopilar datos personales o enviar pedidos automáticamente.
- Reemplazar las imágenes temporales en esta revisión.

## Antiestilo / antiobjetivos

- No reproducir las composiciones actuales de V1 con solo cambios de color o posición.
- No volver al tema negro genérico de `imagen.jpeg`; esa referencia solo informa densidad de catálogo.
- No presentar el carrito como checkout ni inventar un total de compra.
- No mezclar los frames V1 y V2 en una misma secuencia sin distinguir cuál conjunto se está revisando.

## Enfoques considerados

1. **Crear un conjunto V2 paralelo dentro del mismo documento (elegido).** Se conservan los nueve frames V1 como archivo/comparación y se agregan nueve nuevos frames construidos desde cero. Mantiene ambas propuestas accesibles en el mismo canvas.
2. **Modificar los nueve frames existentes.** Se descarta porque contradice la instrucción explícita de conservarlos y perdería la comparación.
3. **Crear otro documento Pen.** También preservaría V1, pero separaría la comparación y haría menos evidente el cambio de estructura.

## Dirección visual

- Mantener la paleta y personalidad de Vainilla: crema `#FFF9EE`, azul marino `#12396E`, tonos pastel ya usados, Montserrat y logo existente.
- Las nuevas composiciones deben reorganizar bloques, jerarquía y navegación de manera visible; no derivarlas copiando frames existentes.
- La portada nueva será editorial y centrada en hero, accesos a categorías y promoción; no repetirá la larga grilla de productos de V1.
- La carta nueva usará un panel lateral de filtros, barra de búsqueda/orden y grilla de tres columnas en escritorio; en móvil, búsqueda y filtros preceden una grilla de dos columnas.
- El detalle abrirá como diálogo de producto con una composición fotográfica distinta de V1; el carrito de escritorio será una vista de revisión dedicada, no un drawer.
- En móvil, detalle y pedido serán estados de pantalla completa con contenido reordenado y CTA principal visible.
- Todas las fotografías son placeholders; su selección/procedencia queda para una etapa posterior.

## Inventario de pantallas V2

1. **V2 · Inicio · Escritorio** — navegación, hero editorial, accesos a las categorías existentes, promoción y pie. Reutilizar como bloque temporal la promoción de V1 (`EL UNIVERSO VAINILLA` / `ACÁ EL PLAN ES DISFRUTAR`); no inventar descuentos ni vigencias.
2. **V2 · Carta · Escritorio** — filtros laterales, búsqueda/orden, grilla de tres columnas, conteo y paginación.
3. **V2 · Detalle · Escritorio** — diálogo de detalle con imagen destacada, datos existentes, cantidad y “Agregar al pedido”.
4. **V2 · Pedido · Escritorio** — vista completa de revisión con ítems, cantidades y CTA “Consultar por WhatsApp”; sin total, pago ni datos personales.
5. **V2 · Sin resultados · Escritorio** — estado vacío integrado a la nueva carta, con filtros visibles y acción para limpiarlos.
6. **V2 · Inicio · Móvil** — composición vertical nueva de marca, hero, accesos de categoría, el mismo bloque promocional temporal de V1 y pie.
7. **V2 · Carta · Móvil** — encabezado compacto, búsqueda, filtros reorganizados, dos columnas de productos y paginación.
8. **V2 · Detalle · Móvil** — estado de detalle de pantalla completa, con imagen arriba y acción fija/visible al pie.
9. **V2 · Pedido · Móvil** — revisión de pedido de pantalla completa y CTA de WhatsApp visible al pie.

## Contenido y comportamiento

- Usar exactamente los ocho productos ya presentes; mostrar seis en la primera página y representar dos páginas.
- Usar las categorías existentes: `Todos`, `De autor`, `Clásicos`, `Frozen`, `Sin alcohol`.
- El detalle puede usar `Vainilla Berry` como ejemplo; conservar copy y precio ilustrativo existentes.
- El pedido puede incluir hasta dos productos ya existentes con cantidades de muestra; no mostrar total de compra.
- Para la promoción V2, reutilizar únicamente el texto e imagen placeholder del bloque de V1; no presentar una oferta, descuento o vigencia nueva.
- Filtros, búsqueda, cantidad, paginación, cierre del detalle y CTAs son representaciones estáticas, no interacciones funcionales.
- Rotular la acción final como consulta por WhatsApp; no mostrar número o URL inventados.

## Restricciones de Pen

- Mantener intactos los nueve frames V1 actuales.
- Añadir nueve frames V2 top-level en un grupo espacial separado dentro del documento activo; usar `FindEmptySpace` para evitar solapamientos.
- Crear las estructuras V2 desde cero; se permite reutilizar paleta, copy existente, logo y recortes de fotos temporales, pero no copiar árboles de capas V1.
- Cada frame debe mostrar su contenido completo en el canvas y usar una altura suficiente para evitar clipping.

## Revisión

- Comparar V2 con V1: verificar la nueva estructura, no solo una nueva distribución de los mismos componentes.
- Confirmar nueve frames V2, nueve V1 preservados y nombres inequívocos.
- Revisar copy, precios ilustrativos, filtros, paginación, detalle, pedido y estados móviles.
- Capturar los 18 frames y revisar bounds/clipping antes de guardar.

## Revisión previa

- Builder check preguntó qué contenido usar en la promoción V2. El proyecto ya contiene un bloque V1 aprobado (`EL UNIVERSO VAINILLA` / `ACÁ EL PLAN ES DISFRUTAR`); se reutiliza como placeholder, sin inventar una promoción comercial.
