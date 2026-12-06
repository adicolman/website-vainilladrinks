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
    expect(w.text()).toContain('Mango Sunset')
    expect(w.text()).not.toContain('Vainilla Berry')
    expect(w.get('[data-test="chip-frozen"]').classes()).toContain('is-active')
    expect(w.text()).toContain('2 tragos para descubrir')
  })

  it('sin query muestra los 8 tragos y la página 1', async () => {
    const w = await montar('/tragos')
    expect(w.text()).toContain('8 tragos para descubrir')
    expect(w.findAll('article')).toHaveLength(6)
    expect(w.get('[data-test="chip-todos"]').classes()).toContain('is-active')
  })

  it('cambiar de filtro resetea la página a 1 (Review Focus #1)', async () => {
    const w = await montar('/tragos')

    await w.get('[data-test="page-2"]').trigger('click')
    expect(w.text()).toContain('Cookies & Cream')

    await w.get('[data-test="chip-clasicos"]').trigger('click')
    await flushPromises()

    expect(w.text()).toContain('Mojito de la casa')
    expect(router.currentRoute.value.query.categoria).toBe('clasicos')
    // 1 resultado → 1 sola página: el botón de página 2 ya no existe
    expect(w.find('[data-test="page-2"]').exists()).toBe(false)
    expect(w.text()).toContain('1 tragos para descubrir')
  })

  it('el botón siguiente muestra la página 2', async () => {
    const w = await montar('/tragos')
    await w.get('[data-test="next"]').trigger('click')
    expect(w.text()).toContain('Cookies & Cream')
    expect(w.get('[data-test="page-2"]').attributes('aria-current')).toBe('page')
  })

  it('un deep-link a la página 2 conserva el filtro', async () => {
    const w = await montar('/tragos?categoria=sin-alcohol')
    expect(w.text()).toContain('Cookies & Cream')
    expect(w.text()).toContain('Limonada rosa')
    expect(w.text()).not.toContain('Mojito de la casa')
    expect(w.text()).toContain('2 tragos para descubrir')
  })
})
