import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import DrinkCard from '../src/components/DrinkCard.vue'
import { tragos } from '../src/data/tragos'

describe('DrinkCard', () => {
  it('renderiza el trago verbatim', () => {
    const w = mount(DrinkCard, { props: { trago: tragos[0] } })
    expect(w.text()).toContain('Vainilla Berry')
    expect(w.text()).toContain('DE AUTOR')
    expect(w.text()).toContain('Frutilla · vainilla · frutos rojos')
    expect(w.text()).toContain('$6.500')
    expect(w.find('img').attributes('src')).toBe('/fotos/vainilla-berry.jpg')
  })

  it('usa la etiqueta de categoría de la tarjeta (CLÁSICO singular)', () => {
    const mojito = tragos.find((t) => t.id === 'mojito-casa')
    const w = mount(DrinkCard, { props: { trago: mojito } })
    expect(w.text()).toContain('CLÁSICO')
  })

  it('emite select al hacer clic en Ver trago', async () => {
    const w = mount(DrinkCard, { props: { trago: tragos[1] } })
    await w.get('button').trigger('click')
    expect(w.emitted('select')).toHaveLength(1)
    expect(w.emitted('select')[0]).toEqual([tragos[1]])
  })

  it('el texto alternativo de la foto es el nombre del trago', () => {
    const w = mount(DrinkCard, { props: { trago: tragos[2] } })
    expect(w.find('img').attributes('alt')).toBe('Blue Paradise')
  })
})
