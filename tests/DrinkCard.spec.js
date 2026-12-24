import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import DrinkCard from '../src/components/DrinkCard.vue'
import { tragos } from '../src/data/tragos'

describe('DrinkCard', () => {
  it('renderiza el trago verbatim', () => {
    const w = mount(DrinkCard, { props: { trago: tragos[0] } })
    expect(w.text()).toContain('Baileys Helado')
    expect(w.text()).toContain('FROZEN')
    expect(w.text()).toContain('Baileys · helado de chocolate · crema')
    expect(w.text()).toContain('$8.500')
    expect(w.find('img').attributes('src')).toBe('/fotos/baileys-helado.webp')
  })

  it('usa la etiqueta de categoría de la tarjeta (APERITIVO)', () => {
    const gancia = tragos.find((t) => t.id === 'gancia')
    const w = mount(DrinkCard, { props: { trago: gancia } })
    expect(w.text()).toContain('APERITIVO')
  })

  it('emite select al hacer clic en Ver trago', async () => {
    const w = mount(DrinkCard, { props: { trago: tragos[1] } })
    await w.get('button').trigger('click')
    expect(w.emitted('select')).toHaveLength(1)
    expect(w.emitted('select')[0]).toEqual([tragos[1]])
  })

  it('el texto alternativo de la foto es el nombre del trago', () => {
    const w = mount(DrinkCard, { props: { trago: tragos[2] } })
    expect(w.find('img').attributes('alt')).toBe('Gancia')
    expect(w.find('img').attributes('src')).toBe('/fotos/gancia.webp')
  })
})
