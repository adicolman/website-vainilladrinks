import { describe, it, expect, beforeEach } from 'vitest'
import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import DrinkDetailDialog from '../src/components/DrinkDetailDialog.vue'
import { ui } from '../src/stores/ui'
import { useCarrito } from '../src/stores/cart'
import { tragos } from '../src/data/tragos'
import { router } from '../src/router'

describe('DrinkDetailDialog', () => {
  beforeEach(() => {
    useCarrito().vaciar()
    ui.detalle = null
    ui.drawerAbierto = false
    ui.aviso = null
  })

  it('muestra el trago, agrega al carrito y abre el drawer', async () => {
    const w = mount(DrinkDetailDialog, { global: { plugins: [router] } })
    ui.detalle = tragos[0]
    await nextTick()

    expect(w.text()).toContain('Baileys Helado')
    expect(w.text()).toContain('FROZEN')
    expect(w.text()).toContain('Baileys · helado de chocolate · crema')
    expect(w.text()).toContain('$8.500')
    expect(w.text()).not.toContain('ilustrativo')
    expect(w.text()).toContain('Cantidad')
    expect(w.text()).toContain('Agregar al pedido')

    await w.get('[data-test="agregar"]').trigger('click')
    expect(useCarrito().items[0]).toMatchObject({ id: 'baileys-helado', cantidad: 1 })
    expect(ui.detalle).toBeNull()
    expect(ui.drawerAbierto).toBe(true)
  })

  it('en móvil agrega sin abrir el carrito y muestra un aviso', async () => {
    const innerWidthOriginal = window.innerWidth
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 390 })
    try {
      const w = mount(DrinkDetailDialog, { global: { plugins: [router] } })
      ui.detalle = tragos[0]
      await nextTick()

      await w.get('[data-test="agregar"]').trigger('click')

      expect(useCarrito().items[0]).toMatchObject({ id: 'baileys-helado', cantidad: 1 })
      expect(ui.detalle).toBeNull()
      expect(ui.drawerAbierto).toBe(false)
      expect(ui.aviso.texto).toContain('Baileys Helado')
      expect(ui.aviso.texto).toContain('se sumó a tu pedido')
    } finally {
      Object.defineProperty(window, 'innerWidth', { configurable: true, value: innerWidthOriginal })
    }
  })

  it('no renderiza nada sin trago seleccionado', () => {
    const w = mount(DrinkDetailDialog, { global: { plugins: [router] } })
    expect(w.find('[data-test="detalle-dialog"]').exists()).toBe(false)
  })

  it('cierra con el botón × sin abrir el drawer', async () => {
    const w = mount(DrinkDetailDialog, { global: { plugins: [router] } })
    ui.detalle = tragos[1]
    await nextTick()

    await w.get('[data-test="cerrar"]').trigger('click')
    expect(ui.detalle).toBeNull()
    expect(ui.drawerAbierto).toBe(false)
    expect(useCarrito().items).toHaveLength(0)
  })

  it('cierra con ESC y con clic en el fondo', async () => {
    const w = mount(DrinkDetailDialog, { global: { plugins: [router] } })

    ui.detalle = tragos[0]
    await nextTick()
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await nextTick()
    expect(ui.detalle).toBeNull()

    ui.detalle = tragos[0]
    await nextTick()
    await w.get('[data-test="fondo"]').trigger('click')
    expect(ui.detalle).toBeNull()
  })

  it('la cantidad vuelve a 1 al abrir otro trago', async () => {
    const w = mount(DrinkDetailDialog, { global: { plugins: [router] } })
    ui.detalle = tragos[0]
    await nextTick()

    await w.get('[data-test="mas"]').trigger('click')
    await w.get('[data-test="mas"]').trigger('click')
    expect(w.get('[data-test="valor"]').text()).toBe('3')

    ui.detalle = null
    await nextTick()
    ui.detalle = tragos[1]
    await nextTick()
    expect(w.get('[data-test="valor"]').text()).toBe('1')
  })
})
