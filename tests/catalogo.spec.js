import { describe, it, expect } from 'vitest'
import { filtrarPorCategoria, paginar } from '../src/utils/catalogo'
import { tragos } from '../src/data/tragos'

describe('catálogo', () => {
  it('Todos devuelve los 10 tragos en orden', () => {
    expect(tragos).toHaveLength(10)
    expect(filtrarPorCategoria(tragos, 'Todos').map((t) => t.nombre)).toEqual([
      'Baileys Helado',
      'Daikiri de Frutilla',
      'Gancia',
      'Daikiri frutal',
      'Fernet',
      'London pink',
      'Baileys Oreo',
      'Sex on the Beach',
      'Lemonchamp',
      'Daikiri de Frutilla',
    ])
  })

  it('filtra por categoría', () => {
    expect(filtrarPorCategoria(tragos, 'Con crema').map((t) => t.nombre)).toEqual([
      'Baileys Helado',
      'Daikiri de Frutilla',
      'Baileys Oreo',
    ])
    expect(filtrarPorCategoria(tragos, 'Frozen')).toHaveLength(6)
    expect(filtrarPorCategoria(tragos, 'Aperitivo').map((t) => t.nombre)).toEqual([
      'Gancia',
      'Fernet',
      'London pink',
    ])
    expect(filtrarPorCategoria(tragos, 'Cócteles').map((t) => t.nombre)).toEqual([
      'Sex on the Beach',
    ])
    expect(filtrarPorCategoria(tragos, 'Inexistente')).toEqual([])
  })

  it('compara la categoría sin importar mayúsculas', () => {
    expect(filtrarPorCategoria(tragos, 'frozen')).toHaveLength(6)
    expect(filtrarPorCategoria(tragos, 'CON CREMA')).toHaveLength(3)
  })

  it('acepta el slug de la URL (sin acentos ni espacios)', () => {
    expect(filtrarPorCategoria(tragos, 'aperitivo')).toHaveLength(3)
    expect(filtrarPorCategoria(tragos, 'con-crema')).toHaveLength(3)
    expect(filtrarPorCategoria(tragos, 'cocteles')).toHaveLength(1)
  })

  it('pagina de a 6 con 2 páginas', () => {
    const p1 = paginar(tragos, 1)
    expect(p1).toHaveLength(6)
    expect(p1[0].nombre).toBe('Baileys Helado')
    expect(paginar(tragos, 2).map((t) => t.nombre)).toEqual([
      'Baileys Oreo',
      'Sex on the Beach',
      'Lemonchamp',
      'Daikiri de Frutilla',
    ])
    expect(paginar(tragos, 3)).toEqual([])
    expect(paginar(tragos, 0)).toEqual([])
  })
})
