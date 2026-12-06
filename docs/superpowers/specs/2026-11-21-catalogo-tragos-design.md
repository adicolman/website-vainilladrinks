# Diseño: catálogo de tragos y pedidos por WhatsApp

> **Revisión visual:** la dirección visual oscura descrita abajo queda supersedida por `docs/superpowers/specs/2026-11-21-catalogo-tragos-estetica-vainilla-design.md`. Se conservan los recorridos, las restricciones de privacidad/contenido y el flujo de consulta por WhatsApp de este documento.
> **V2 actual:** para la nueva estructura visual, sin cambios al recorrido funcional, consultar `docs/superpowers/specs/2026-11-21-catalogo-tragos-v2-nueva-estructura-design.md`. La V1 y sus nueve frames se conservan para comparación.
> **Nueva V2 desde cero:** se agregará un segundo conjunto de nueve pantallas con composiciones nuevas; todas las pantallas V1 existentes permanecen intactas.

## Intención

Crear un sitio web para presentar el emprendimiento y su catálogo de tragos. La persona visitante debe poder descubrir promociones, explorar la carta, consultar el detalle de un trago y preparar un pedido para enviarlo por WhatsApp. El sitio funciona como cartelera y canal de consulta, no como tienda con checkout.

## Objetivos

- Presentar la marca con una portada visual y un banner introductorio.
- Mostrar las promociones en una sección reconocible de la portada.
- Ofrecer una página dedicada `/tragos`, centrada únicamente en el catálogo.
- Permitir filtros por tipo de trago, paginación y acceso al detalle en un popup.
- Permitir agregar tragos y cantidades al carrito, revisar el pedido y abrir WhatsApp con un mensaje prearmado.
- Mantener la navegación clara y usable en celular y escritorio.

## Fuera de alcance

- Cobros, carrito de checkout o procesamiento de transacciones.
- Registro, inicio de sesión, perfiles o recopilación/almacenamiento de datos personales.
- Panel administrativo o backend en la primera versión; se podría evaluar como mejora futura.
- Envío automático del pedido: la persona lo revisa y lo envía desde WhatsApp.

## Enfoques considerados

1. **Catálogo dentro de una única página larga.** Es el recorrido más directo, pero mezcla la portada/promociones con una carta extensa y no satisface la preferencia de una vista limpia dedicada a los tragos.
2. **Portada más página de catálogo independiente (seleccionado).** La portada presenta la marca, el banner y las promociones; `/tragos` ofrece una vista enfocada en buscar y explorar la carta. El popup permite consultar un producto sin perder el contexto del catálogo. Equilibra la presentación de imagen4 con la cuadrícula de imagen1.
3. **Una página separada por cada trago y un flujo de compra tradicional.** Se descarta porque agrega navegación y complejidad que no hacen falta para una consulta informal por WhatsApp.

## Estructura y experiencia

### Portada

- Encabezado de navegación con marca/logo y enlaces a Inicio, Tragos y Promociones; acceso visible al carrito.
- Banner introductorio fotográfico inspirado en imagen4, con mensaje breve y llamada a ver la carta.
- Vista/llamada a promociones, claramente diferenciada de la carta completa.
- Pie de página sencillo con datos del emprendimiento que se definan más adelante.

### Página `/tragos`

- Encabezado compacto y filtros por tipo de trago.
- Rejilla de tarjetas inspirada en imagen2, adaptada a la identidad del logo: fotografía, nombre, breve descripción y acción de detalle/agregado. Precio, ingredientes y otros datos solo se muestran cuando el emprendimiento los confirme.
- Paginación para listas largas; al cambiar filtro o página, la vista permanece en el catálogo.
- El popup de detalle toma como referencia imagen3: foto destacada, nombre, descripción e información que exista para ese producto, cantidad y acción para agregar al pedido. Cerrar vuelve a la misma posición del catálogo.
- Estado vacío claro cuando un filtro no devuelve tragos.

### Carrito y WhatsApp

- El carrito muestra los tragos seleccionados, cantidades y acciones para ajustar o quitar ítems.
- La acción de consulta crea un enlace de WhatsApp con un mensaje codificado que incluye el nombre y la cantidad de cada trago. El número de WhatsApp del emprendimiento debe configurarse cuando se proporcione.
- No se solicita nombre, teléfono ni otra información personal en el sitio; no se procesa ni se guarda el pedido. La persona revisa y envía el mensaje en WhatsApp.

## Dirección visual

- Imagen4 define la composición de portada: banner dominante y navegación sencilla; su bloque de menú es referencia para la transición a la carta.
- Imagen1 inspira la sensación de catálogo amplio y oscuro; imagen2 guía el lenguaje de las tarjetas; imagen3 guía la jerarquía del popup de detalle.
- El logo existente en `marca/vainilladrinks-logo.png` es el activo de marca disponible.
- Las imágenes compartidas son referencias visuales, no fotos definitivas ni contenido para publicar. Para la maqueta se usarán marcadores o imágenes temporales; las fotos reales de tragos quedan pendientes.
- La interfaz deberá adaptarse a móvil y escritorio, priorizando que catálogo, popup y carrito funcionen cómodamente en móvil.

## Restricciones y pendientes de contenido

- No existe aún una aplicación en el directorio: por ahora hay carpetas con referencias y un logo.
- Quedan por aportar el catálogo (nombres, categorías y detalles), las promociones y sus vigencias, las fotos reales, el número de WhatsApp y cualquier precio que se quiera mostrar.
- Las categorías concretas, el tamaño de página y los datos opcionales de cada trago se decidirán al organizar el contenido; no se inventarán como información real.
- La maqueta solicitada se realizará en Pen antes de implementar el sitio, para validar jerarquía y distribución visual.
- **Decisión propuesta para la primera versión:** mantener catálogo y promociones como datos estructurados en el proyecto, sin panel de administración ni base de datos. Esto reduce costo y complejidad mientras una sola persona gestiona una cartelera estática. Si los cambios se vuelven frecuentes o se suma otra persona editora, el panel puede evaluarse después.

## Decisiones abiertas para la implementación

- Tecnología y alojamiento se elegirán después de validar la maqueta y revisar los requisitos del catálogo.
- El número de WhatsApp, catálogo, promociones, imágenes reales y datos opcionales de cada trago se deben aportar antes de implementar contenido real.
