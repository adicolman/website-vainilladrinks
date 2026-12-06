import { describe, it, expect, beforeEach, vi } from 'vitest'

const CLAVE = 'vainilla-cart'

async function cargarStore() {
  vi.resetModules()
  const mod = await import('../src/stores/cart')
  return mod.useCarrito()
}

beforeEach(() => {
  localStorage.clear()
})

describe('carrito', () => {
  it('agrega y acumula la misma bebida', async () => {
    const c = await cargarStore()
    c.agregar({ id: 'vainilla-berry', nombre: 'Vainilla Berry' }, 1)
    c.agregar({ id: 'vainilla-berry', nombre: 'Vainilla Berry' }, 2)
    expect(c.items).toHaveLength(1)
    expect(c.items[0].cantidad).toBe(3)
    expect(c.cantidadTotal).toBe(3)
  })

  it('agrega bebidas distintas como ítems separados', async () => {
    const c = await cargarStore()
    c.agregar({ id: 'vainilla-berry', nombre: 'Vainilla Berry' }, 1)
    c.agregar({ id: 'mango-sunset', nombre: 'Mango Sunset' }, 2)
    expect(c.items).toHaveLength(2)
    expect(c.cantidadTotal).toBe(3)
  })

  it('setCantidad actualiza y a 0 elimina el ítem', async () => {
    const c = await cargarStore()
    c.agregar({ id: 'mango-sunset', nombre: 'Mango Sunset' }, 2)
    c.setCantidad('mango-sunset', 5)
    expect(c.items[0].cantidad).toBe(5)
    c.setCantidad('mango-sunset', 0)
    expect(c.items).toEqual([])
    expect(c.cantidadTotal).toBe(0)
  })

  it('quitar elimina solo el ítem indicado', async () => {
    const c = await cargarStore()
    c.agregar({ id: 'vainilla-berry', nombre: 'Vainilla Berry' }, 1)
    c.agregar({ id: 'mango-sunset', nombre: 'Mango Sunset' }, 1)
    c.quitar('vainilla-berry')
    expect(c.items.map((i) => i.id)).toEqual(['mango-sunset'])
  })

  it('vaciar deja el carrito vacío', async () => {
    const c = await cargarStore()
    c.agregar({ id: 'vainilla-berry', nombre: 'Vainilla Berry' }, 2)
    c.vaciar()
    expect(c.items).toEqual([])
    expect(c.cantidadTotal).toBe(0)
  })

  it('persiste los ítems en localStorage', async () => {
    const c = await cargarStore()
    c.agregar({ id: 'vainilla-berry', nombre: 'Vainilla Berry' }, 2)
    const guardado = JSON.parse(localStorage.getItem(CLAVE))
    expect(guardado).toEqual([{ id: 'vainilla-berry', nombre: 'Vainilla Berry', cantidad: 2 }])
  })

  it('sobrevive a localStorage corrupto (Review Focus #4)', async () => {
    localStorage.setItem(CLAVE, '{oops')
    const c = await cargarStore()
    expect(c.items).toEqual([])
    expect(c.cantidadTotal).toBe(0)
  })

  it('sobrevive a un payload con forma inválida', async () => {
    localStorage.setItem(CLAVE, JSON.stringify({ no: 'es una lista' }))
    const c = await cargarStore()
    expect(c.items).toEqual([])
  })

  it('descarta ítems con forma inválida dentro de una lista válida', async () => {
    localStorage.setItem(
      CLAVE,
      JSON.stringify([
        { id: 'vainilla-berry', nombre: 'Vainilla Berry', cantidad: 2 },
        { id: 'sin-cantidad' },
        'basura',
      ])
    )
    const c = await cargarStore()
    expect(c.items).toHaveLength(1)
    expect(c.items[0].id).toBe('vainilla-berry')
  })
})
