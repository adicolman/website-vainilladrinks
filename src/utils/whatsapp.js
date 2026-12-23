// Lógica pura del mensaje de consulta por WhatsApp (sin dependencias de UI).

import { MARCA } from '../config.js'

/**
 * Arma el texto del mensaje con el saludo y un renglón por trago.
 * @param {{ id: string, nombre: string, cantidad: number }[]} items
 * @returns {string}
 */
export function armarMensaje(items) {
  const base = `¡Hola, ${MARCA}! 🍹 Quisiera consultar por los siguientes tragos:`
  if (!Array.isArray(items) || items.length === 0) return base
  const lineas = items
    .filter((i) => i && i.nombre)
    .map((i) => `• ${i.cantidad}x ${i.nombre}`)
  return [base, '', ...lineas].join('\n')
}

/**
 * Construye la URL de WhatsApp con el mensaje codificado.
 * Devuelve null cuando no hay número configurado (CTA deshabilitado).
 *
 * @param {string} numero número en formato internacional
 * @param {string} mensaje texto del mensaje
 * @returns {string|null}
 */
export function armarUrlWhatsApp(numero, mensaje) {
  const limpio = String(numero ?? '').replace(/\D/g, '')
  if (!limpio) return null
  return `https://wa.me/${limpio}?text=${encodeURIComponent(mensaje ?? '')}`
}
