import { reactive } from 'vue'

// Store del carrito: solo tragos y cantidades (ningún dato personal).
// Persiste en localStorage; la lectura es tolerante a JSON corrupto o con
// forma incorrecta → se comporta como un carrito vacío (Review Focus #4).

const CLAVE = 'vainilla-cart'

/** @param {unknown} i */
function esItemValido(i) {
  return (
    !!i &&
    typeof i === 'object' &&
    typeof i.id === 'string' &&
    i.id.length > 0 &&
    typeof i.nombre === 'string' &&
    Number.isFinite(Number(i.cantidad)) &&
    Number(i.cantidad) >= 1
  )
}

/** @param {unknown} i */
function normalizar(i) {
  return { id: i.id, nombre: i.nombre, cantidad: Math.round(Number(i.cantidad)) }
}

function leer() {
  try {
    const crudo = localStorage.getItem(CLAVE)
    if (!crudo) return []
    const datos = JSON.parse(crudo)
    if (!Array.isArray(datos)) return []
    return datos.filter(esItemValido).map(normalizar)
  } catch {
    return []
  }
}

function guardar() {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(estado.items))
  } catch {
    // localStorage puede no estar disponible (modo privado); el carrito
    // sigue funcionando en memoria.
  }
}

const estado = reactive({ items: leer() })

/**
 * Agrega un trago al carrito. Si el id ya existe, suma la cantidad.
 * @param {{ id: string, nombre: string }} trago
 * @param {number} cantidad
 */
function agregar(trago, cantidad = 1) {
  const n = Math.round(Number(cantidad))
  if (!trago || !trago.id || !Number.isFinite(n) || n < 1) return
  const existente = estado.items.find((i) => i.id === trago.id)
  if (existente) {
    existente.cantidad += n
  } else {
    estado.items.push({ id: trago.id, nombre: trago.nombre, cantidad: n })
  }
  guardar()
}

/**
 * Ajusta la cantidad de un ítem. Cantidad < 1 lo elimina.
 * @param {string} id
 * @param {number} cantidad
 */
function setCantidad(id, cantidad) {
  const n = Math.round(Number(cantidad))
  const idx = estado.items.findIndex((i) => i.id === id)
  if (idx === -1) return
  if (!Number.isFinite(n) || n < 1) {
    estado.items.splice(idx, 1)
  } else {
    estado.items[idx].cantidad = n
  }
  guardar()
}

/** @param {string} id */
function quitar(id) {
  const idx = estado.items.findIndex((i) => i.id === id)
  if (idx !== -1) {
    estado.items.splice(idx, 1)
    guardar()
  }
}

function vaciar() {
  estado.items.splice(0, estado.items.length)
  guardar()
}

const carrito = {
  get items() {
    return estado.items
  },
  get cantidadTotal() {
    return estado.items.reduce((suma, i) => suma + i.cantidad, 0)
  },
  agregar,
  setCantidad,
  quitar,
  vaciar,
}

/** @returns {typeof carrito} instancia singleton reactiva */
export function useCarrito() {
  return carrito
}
