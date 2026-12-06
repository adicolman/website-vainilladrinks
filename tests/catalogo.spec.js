import { describe, it, expect } from 'vitest'
import { filtrarPorCategoria, paginar } from '../src/utils/catalogo'
import { tragos } from '../src/data/tragos'

describe('catálogo', () => {
  it('Todos devuelve los 8 tragos en orden', () => {
    expect(tragos).toHaveLength(8)
    expect(filtrarPorCategoria(tragos, 'Todos').map((t) => t.nombre)).toEqual([
      'Vainilla Berry',
      'Mango Sunset',
      'Blue Paradise',
      'Mojito de la casa',
      'Daiquiri de frutilla',
      'Maracuyá Spritz',
      'Cookies & Cream',
      'Limonada rosa',
    ])
  })

  it('filtra por categoría', () => {
    expect(filtrarPorCategoria(tragos, 'De autor').map((t) => t.nombre)).toEqual([
      'Vainilla Berry',
      'Blue Paradise',
      'Maracuyá Spritz',
    ])
    expect(filtrarPorCategoria(tragos, 'Frozen')).toHaveLength(2)
    expect(filtrarPorCategoria(tragos, 'Clásicos').map((t) => t.nombre)).toEqual([
      'Mojito de la casa',
    ])
    expect(filtrarPorCategoria(tragos, 'Sin alcohol').map((t) => t.nombre)).toEqual([
      'Cookies & Cream',
      'Limonada rosa',
    ])
    expect(filtrarPorCategoria(tragos, 'Inexistente')).toEqual([])
  })

  it('compara la categoría sin importar mayúsculas', () => {
    expect(filtrarPorCategoria(tragos, 'frozen')).toHaveLength(2)
    expect(filtrarPorCategoria(tragos, 'SIN ALCOHOL')).toHaveLength(2)
  })

  it('acepta el slug de la URL (sin acentos ni espacios)', () => {
    expect(filtrarPorCategoria(tragos, 'clasicos')).toHaveLength(1)
    expect(filtrarPorCategoria(tragos, 'sin-alcohol')).toHaveLength(2)
    expect(filtrarPorCategoria(tragos, 'de-autor')).toHaveLength(3)
  })

  it('pagina de a 6 con 2 páginas', () => {
    const p1 = paginar(tragos, 1)
    expect(p1).toHaveLength(6)
    expect(p1[0].nombre).toBe('Vainilla Berry')
    expect(paginar(tragos, 2).map((t) => t.nombre)).toEqual([
      'Cookies & Cream',
      'Limonada rosa',
    ])
    expect(paginar(tragos, 3)).toEqual([])
    expect(paginar(tragos, 0)).toEqual([])
  })
})
