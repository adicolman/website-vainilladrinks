import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SiteHeader from '../src/components/SiteHeader.vue'
import { router } from '../src/router'

describe('SiteHeader', () => {
  it('muestra nav y enlaces', async () => {
    const w = mount(SiteHeader, { global: { plugins: [router] } })
    expect(w.text()).toContain('Inicio')
    expect(w.text()).toContain('Nuestra carta')
    expect(w.text()).not.toContain('El universo Vainilla')
    expect(w.text()).toContain('Encontrá tu favorito')
    expect(w.get('a[href="/tragos"]').exists()).toBe(true)
    expect(w.get('a[href="/"]').exists()).toBe(true)
  })

  it('muestra el contador del carrito y emite abrir-carrito', async () => {
    const w = mount(SiteHeader, { global: { plugins: [router] } })
    const btn = w.get('[data-test="cart-button"]')
    expect(btn.exists()).toBe(true)
    await btn.trigger('click')
    expect(w.emitted('abrir-carrito')).toHaveLength(1)
  })

  it('el contador refleja la cantidad total del carrito', async () => {
    const { useCarrito } = await import('../src/stores/cart')
    useCarrito().vaciar()
    const w1 = mount(SiteHeader, { global: { plugins: [router] } })
    expect(w1.get('[data-test="cart-count"]').text()).toBe('0')

    useCarrito().agregar({ id: 'vainilla-berry', nombre: 'Vainilla Berry' }, 2)
    const w2 = mount(SiteHeader, { global: { plugins: [router] } })
    expect(w2.get('[data-test="cart-count"]').text()).toBe('2')
    useCarrito().vaciar()
  })
})
