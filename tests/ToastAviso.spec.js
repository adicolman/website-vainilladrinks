import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import ToastAviso from '../src/components/ToastAviso.vue'
import { ui } from '../src/stores/ui'

describe('ToastAviso', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    ui.aviso = null
  })

  afterEach(() => {
    ui.aviso = null
    vi.useRealTimers()
  })

  it('muestra el aviso y lo oculta a los 3 segundos', async () => {
    const w = mount(ToastAviso)
    ui.aviso = { id: 1, texto: 'Baileys Helado se sumó a tu pedido' }
    await nextTick()

    const aviso = w.get('[data-test="aviso-agregado"]')
    expect(aviso.text()).toContain('Baileys Helado se sumó a tu pedido')
    expect(aviso.attributes('role')).toBe('status')

    vi.advanceTimersByTime(3000)
    await nextTick()
    expect(ui.aviso).toBeNull()
    expect(w.find('[data-test="aviso-agregado"]').exists()).toBe(false)
  })
})
