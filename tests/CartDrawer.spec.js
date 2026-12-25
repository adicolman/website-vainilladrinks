import { describe, it, expect, beforeEach, vi } from 'vitest'
import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import CartDrawer from '../src/components/CartDrawer.vue'
import { ui } from '../src/stores/ui'
import { useCarrito } from '../src/stores/cart'
import { router } from '../src/router'

// Con número vacío, el CTA debe quedar deshabilitado (regla de seguridad
// independiente del número real que haya en src/config.js).
vi.mock('../src/config', () => ({
  WHATSAPP_NUMBER: '',
  MARCA: 'Vainilla Drinks',
}))

describe('CartDrawer', () => {
  beforeEach(() => {
    useCarrito().vaciar()
    ui.drawerAbierto = false
    ui.detalle = null
  })

  it('renderiza ítems, permite quitar y gatea el CTA (Review Focus #3)', async () => {
    const c = useCarrito()
    c.agregar({ id: 'baileys-helado', nombre: 'Baileys Helado' }, 2)
    ui.drawerAbierto = true
    const w = mount(CartDrawer, { global: { plugins: [router] } })
    await nextTick()

    expect(w.text()).toContain('Baileys Helado')
    expect(w.text()).toContain('$8.500')
    expect(w.text()).not.toContain('ilustrativo')
    expect(w.text()).toContain('No es una compra confirmada.')
    expect(w.text()).toContain('Consultar por WhatsApp')

    const cta = w.get('[data-test="cta-whatsapp"]')
    expect(cta.attributes('aria-disabled')).toBe('true')
    expect(cta.attributes('href')).toBeUndefined()

    await w.get('[data-test="quitar"]').trigger('click')
    expect(c.items).toEqual([])
  })

  it('muestra el encabezado verbatim del frame SzYS0', async () => {
    const c = useCarrito()
    c.agregar({ id: 'baileys-helado', nombre: 'Baileys Helado' }, 1)
    c.agregar({ id: 'daikiri-frutal', nombre: 'Daikiri frutal' }, 2)
    ui.drawerAbierto = true
    const w = mount(CartDrawer, { global: { plugins: [router] } })
    await nextTick()

    expect(w.text()).toContain('Tu pedido')
    // El frame dice "2 tragos seleccionados" con filas de cantidades 1 y 2:
    // cuenta tragos (filas), no unidades.
    expect(w.text()).toContain('2 tragos seleccionados')
  })

  it('muestra los avisos de escritorio y móvil (discrepancia #3)', async () => {
    const c = useCarrito()
    c.agregar({ id: 'baileys-helado', nombre: 'Baileys Helado' }, 1)
    ui.drawerAbierto = true
    const w = mount(CartDrawer, { global: { plugins: [router] } })
    await nextTick()

    expect(w.text()).toContain(
      'Revisá los tragos y las cantidades que elegiste. Cuando esté todo listo, envianos'
    )
    expect(w.text()).toContain('No es una compra confirmada.')
  })

  it('el stepper de un ítem ajusta su cantidad en el store', async () => {
    const c = useCarrito()
    c.agregar({ id: 'baileys-helado', nombre: 'Baileys Helado' }, 1)
    ui.drawerAbierto = true
    const w = mount(CartDrawer, { global: { plugins: [router] } })
    await nextTick()

    await w.get('[data-test="mas"]').trigger('click')
    expect(c.items[0].cantidad).toBe(2)

    await w.get('[data-test="menos"]').trigger('click')
    expect(c.items[0].cantidad).toBe(1)
  })

  it('no renderiza nada con el drawer cerrado', () => {
    const w = mount(CartDrawer, { global: { plugins: [router] } })
    expect(w.find('[data-test="cart-drawer"]').exists()).toBe(false)
  })

  it('cierra con × y con clic en el fondo', async () => {
    const c = useCarrito()
    c.agregar({ id: 'baileys-helado', nombre: 'Baileys Helado' }, 1)
    ui.drawerAbierto = true
    const w = mount(CartDrawer, { global: { plugins: [router] } })
    await nextTick()

    await w.get('[data-test="cerrar"]').trigger('click')
    expect(ui.drawerAbierto).toBe(false)

    ui.drawerAbierto = true
    await nextTick()
    await w.get('[data-test="fondo"]').trigger('click')
    expect(ui.drawerAbierto).toBe(false)
  })
})
