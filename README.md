# Vainilla Drinks — sitio web

Sitio estático de Vainilla Drinks: portada y carta de tragos con filtros, detalle, carrito y consulta por WhatsApp.

## Requisitos

- Node.js 20+

## Comandos

```bash
npm install        # instalar dependencias
npm run dev        # servidor de desarrollo (Vite)
npm test           # correr tests (Vitest)
npm run build      # build de producción en dist/
npm run preview    # previsualizar el build
```

## Estructura

- `src/` — aplicación Vue 3 (Vite + Vue Router + Tailwind CSS + daisyUI)
- `public/fotos/` — fotos temporales (recortes de la imagen de referencia)
- `docs/` — specs y planes (fuera del build)
- `inspiracion-diseño/`, `marca/` — assets de referencia (fuera del build)

## Configuración

`src/config.js` → `WHATSAPP_NUMBER`: número en formato internacional para las consultas por WhatsApp. Mientras esté vacío, el CTA aparece deshabilitado.
