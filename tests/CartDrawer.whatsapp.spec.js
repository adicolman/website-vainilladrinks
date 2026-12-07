import { describe, it, expect, beforeEach, vi } from 'vitest'
import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import CartDrawer from '../src/components/CartDrawer.vue'
import { ui } from '../src/stores/ui'
import { useCarrito } from '../src/stores/cart'
import { router } from '../src/router'

// Test aparte (plan Task 9): con número configurado el CTA debe enlazar a wa.me.
vi.mock('../src/config', () => ({
  WHATSAPP_NUMBER: '5491100000000',
  MARCA: 'Vainilla Drinks',
}))

describe('CartDrawer con número de WhatsApp configurado', () => {
  beforeEach(() => {
    useCarrito().vaciar()
    ui.drawerAbierto = false
    ui.detalle = null
  })

  it('el CTA enlaza a wa.me con el mensaje codificado', async () => {
    const c = useCarrito()
    c.agregar({ id: 'vainilla-berry', nombre: 'Vainilla Berry' }, 2)
    ui.drawerAbierto = true
    const w = mount(CartDrawer, { global: { plugins: [router] } })
    await nextTick()

    const cta = w.get('[data-test="cta-whatsapp"]')
    expect(cta.attributes('href')).toMatch(/^https:\/\/wa\.me\/5491100000000\?text=/)
    expect(cta.attributes('aria-disabled')).toBeUndefined()
  })

  it('deshabilita el CTA cuando el carrito está vacío', async () => {
    ui.drawerAbierto = true
    const w = mount(CartDrawer, { global: { plugins: [router] } })
    await nextTick()

    const cta = w.get('[data-test="cta-whatsapp"]')
    expect(cta.attributes('aria-disabled')).toBe('true')
    expect(cta.attributes('href')).toBeUndefined()
  })
})
