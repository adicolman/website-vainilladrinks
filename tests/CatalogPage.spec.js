import { describe, it, expect } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import CatalogPage from '../src/pages/CatalogPage.vue'
import { router } from '../src/router'

async function montar(path) {
  await router.push(path)
  return mount(CatalogPage, { global: { plugins: [router] } })
}

describe('CatalogPage', () => {
  it('deep-link con query aplica el filtro (Review Focus #2)', async () => {
    const w = await montar('/tragos?categoria=frozen')
    expect(w.text()).toContain('Baileys Helado')
    expect(w.text()).not.toContain('Gancia')
    expect(w.get('[data-test="chip-frozen"]').classes()).toContain('is-active')
    expect(w.text()).toContain('6 tragos para descubrir')
  })

  it('sin query muestra los 10 tragos y la página 1', async () => {
    const w = await montar('/tragos')
    expect(w.text()).toContain('10 tragos para descubrir')
    expect(w.findAll('article')).toHaveLength(6)
    expect(w.get('[data-test="chip-todos"]').classes()).toContain('is-active')
  })

  it('cambiar de filtro resetea la página a 1 (Review Focus #1)', async () => {
    const w = await montar('/tragos')

    await w.get('[data-test="page-2"]').trigger('click')
    expect(w.text()).toContain('Baileys Oreo')

    await w.get('[data-test="chip-aperitivo"]').trigger('click')
    await flushPromises()

    expect(w.text()).toContain('Gancia')
    expect(router.currentRoute.value.query.categoria).toBe('aperitivo')
    // 3 resultados → 1 sola página: el botón de página 2 ya no existe
    expect(w.find('[data-test="page-2"]').exists()).toBe(false)
    expect(w.text()).toContain('3 tragos para descubrir')
  })

  it('el botón siguiente muestra la página 2', async () => {
    const w = await montar('/tragos')
    await w.get('[data-test="next"]').trigger('click')
    expect(w.text()).toContain('Baileys Oreo')
    expect(w.get('[data-test="page-2"]').attributes('aria-current')).toBe('page')
  })

  it('un deep-link con filtro lo conserva', async () => {
    const w = await montar('/tragos?categoria=con-crema')
    expect(w.text()).toContain('Baileys Helado')
    expect(w.text()).toContain('Baileys Oreo')
    expect(w.text()).not.toContain('Gancia')
    expect(w.text()).toContain('3 tragos para descubrir')
  })
})
