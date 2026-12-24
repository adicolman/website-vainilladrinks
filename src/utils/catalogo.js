// Lógica pura de filtrado y paginación del catálogo (sin dependencias de UI).

/**
 * Filtra el catálogo por categoría.
 * - 'Todos' (o categoría vacía/ausente) devuelve la lista completa.
 * - La comparación ignora mayúsculas, acentos y espacios: la URL usa slugs
 *   ('clasicos', 'sin-alcohol') mientras los datos guardan 'Clásicos'.
 * - `categoria` puede ser un texto o un array: el trago coincide si
 *   cualquiera de sus categorías coincide con la buscada.
 * - Una categoría que no coincide con ninguna devuelve una lista vacía.
 *
 * @param {Array} lista catálogo completo
 * @param {string} categoria valor del chip de filtro o slug de la URL
 * @returns {Array} tragos filtrados, conservando el orden original
 */
export function filtrarPorCategoria(lista, categoria) {
  if (!categoria) return lista
  const buscado = normalizar(categoria)
  if (buscado === 'todos') return lista
  return lista.filter((t) => {
    const categoriasTrago = Array.isArray(t.categoria) ? t.categoria : [t.categoria]
    return categoriasTrago.some((c) => normalizar(c) === buscado)
  })
}

/** Minúsculas sin acentos y con guiones unificados: 'Sin alcohol' y 'sin-alcohol' → 'sin alcohol'. */
function normalizar(valor) {
  return String(valor)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
    .replace(/[-\s]+/g, ' ')
}

/**
 * Devuelve una página de la lista.
 * - Índices fuera de rango (página 0, negativa o inexistente) → [].
 *
 * @param {Array} lista lista ya filtrada
 * @param {number} pagina número de página basado en 1
 * @param {number} porPagina tamaño de página (6 en la maqueta)
 * @returns {Array} elementos de la página
 */
export function paginar(lista, pagina, porPagina = 6) {
  const p = Number(pagina)
  if (!Number.isInteger(p) || p < 1) return []
  const inicio = (p - 1) * porPagina
  return lista.slice(inicio, inicio + porPagina)
}

/**
 * Cantidad total de páginas para una lista (mínimo 1 cuando hay resultados).
 *
 * @param {number} totalElementos cantidad tras el filtro
 * @param {number} porPagina tamaño de página
 * @returns {number} cantidad de páginas
 */
export function totalPaginas(totalElementos, porPagina = 6) {
  return Math.max(1, Math.ceil(totalElementos / porPagina))
}
