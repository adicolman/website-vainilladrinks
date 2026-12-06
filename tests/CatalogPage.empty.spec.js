import { describe, it, expect, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import CatalogPage from '../src/pages/CatalogPage.vue'
import { router } from '../src/router'

// Catálogo vacío para poder llegar al estado sin resultados con datos reales.
vi.mock('../src/data/tragos', () => ({
  tragos: [],
  categorias: ['Todos', 'De autor', 'Clásicos', 'Frozen', 'Sin alcohol'],
}))

async function montar(path) {
  await router.push(path)
  return mount(CatalogPage, { global: { plugins: [router] } })
}

describe('CatalogPage — estado vacío', () => {
  it('muestra el estado vacío y su botón de limpiar', async () => {
    const w = await montar('/tragos?categoria=frozen')
    expect(w.text()).toContain('No encontramos tragos')
    expect(w.text()).toContain('Probá con otra búsqueda o cambiá los filtros.')
    expect(w.text()).toContain('0 tragos para descubrir')
    expect(w.findAll('article')).toHaveLength(0)
  })

  it('limpiar filtros quita la categoría de la URL (Review Focus)', async () => {
    const w = await montar('/tragos?categoria=frozen')
    await w.get('[data-test="limpiar"]').trigger('click')
    await flushPromises()
    expect(router.currentRoute.value.query.categoria).toBeUndefined()
    expect(w.text()).toContain('No encontramos tragos')
  })
})
