import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '../src/App.vue'
import DrinkCard from '../src/components/DrinkCard.vue'
import { router } from '../src/router'
import { ui } from '../src/stores/ui'

describe('HomePage', () => {
  it('renderiza hero, 6 tarjetas, promo y footer verbatim', async () => {
    router.push('/')
    await router.isReady()
    const w = mount(App, { global: { plugins: [router] } })

    // hero
    expect(w.text()).toContain('HECHOS PARA DISFRUTAR. HECHOS PARA VOS.')
    expect(w.text()).toContain('UN BRINDIS.')
    expect(w.text()).toContain('MIL MOMENTOS.')
    expect(w.text()).toContain(
      'Tragos que sorprenden, sabores que se quedan y momentos que merecen un brindis.'
    )
    expect(w.text()).toContain('Estas fiestas, disfrutá a tu manera.')
    expect(w.text()).toContain('Explorar la carta')
    // Sin "Fruta de verdad / Mezclas con personalidad" ni el círculo "100% BUENA ONDA"
    // (decisión del usuario: se sacaron de la home).
    expect(w.text()).not.toContain('Fruta de verdad')
    expect(w.text()).not.toContain('100%')

    // sección carta
    expect(w.text()).toContain('LA CARTA')
    expect(w.text()).toContain('¿Cuál es tu mood hoy?')
    expect(w.text()).toContain('Frutales, cremosos, clásicos o sin alcohol.')
    expect(w.text()).toContain('Hay un Vainilla para cada plan.')

    // promo
    expect(w.text()).toContain('UNA NUEVA TENTACIÓN EN VAINILLA')
    expect(w.text()).toContain('UN SABOR QUE VAS')
    expect(w.text()).toContain('A QUERER REPETIR')
    expect(w.text()).toContain('Nuevos sabores, nuevas mezclas y una excusa más para disfrutar.')
    expect(w.text()).toContain('Porque siempre hay lugar para descubrir algo rico.')
    expect(w.text()).toContain('Conocé la novedad')

    // footer
    expect(w.text()).toContain('NOS VEMOS EN')
    expect(w.text()).toContain('EL PRÓXIMO SORBO.')
    expect(w.text()).toContain('© Vainilla Drinks · Hecho con buena onda.')
    expect(w.text()).toContain('Carta · Sabores y precios.')

    // solo los primeros 6 tragos (los otros dos son de la página 2 de /tragos)
    expect(w.findAllComponents(DrinkCard)).toHaveLength(6)
    expect(w.text()).not.toContain('Cookies & Cream')
    expect(w.text()).not.toContain('Limonada rosa')
  })

  it('Conocé la novedad abre el detalle de Sex on the Beach', async () => {
    router.push('/')
    await router.isReady()
    const w = mount(App, { global: { plugins: [router] } })
    const boton = w.findAll('button').find((b) => b.text().includes('Conocé la novedad'))
    await boton.trigger('click')
    expect(ui.detalle?.id).toBe('sex-on-the-beach')
    ui.detalle = null
  })

  it('el hero usa la imagen de navidad para móvil y escritorio', async () => {
    router.push('/')
    await router.isReady()
    const w = mount(App, { global: { plugins: [router] } })
    expect(w.get('#inicio img').attributes('src')).toBe('/fotos/hero-navidad-movil.webp')
    expect(w.get('#inicio source').attributes('srcset')).toBe('/fotos/hero-navidad.webp')
  })
})
