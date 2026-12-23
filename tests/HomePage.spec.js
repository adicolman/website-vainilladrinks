import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '../src/App.vue'
import DrinkCard from '../src/components/DrinkCard.vue'
import { router } from '../src/router'

describe('HomePage', () => {
  it('renderiza hero, 6 tarjetas, promo y footer verbatim', async () => {
    router.push('/')
    await router.isReady()
    const w = mount(App, { global: { plugins: [router] } })

    // hero
    expect(w.text()).toContain('HECHOS PARA DISFRUTAR. HECHOS PARA VOS.')
    expect(w.text()).toContain('UN SORBO.')
    expect(w.text()).toContain('OTRA ONDA.')
    expect(w.text()).toContain('Tragos que sorprenden, sabores que se quedan.')
    expect(w.text()).toContain('Elegí el tuyo y poné el resto del mundo en pausa.')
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
    expect(w.text()).toContain('EL UNIVERSO VAINILLA')
    expect(w.text()).toContain('ACÁ EL PLAN')
    expect(w.text()).toContain('ES DISFRUTAR.')
    expect(w.text()).toContain('Descubrí tu próximo favorito')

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

  it('el hero tiene la foto temporal', async () => {
    router.push('/')
    await router.isReady()
    const w = mount(App, { global: { plugins: [router] } })
    expect(w.get('img[alt="Vainilla Berry"]').exists()).toBe(true)
  })
})
