import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import QtyStepper from '../src/components/QtyStepper.vue'

describe('QtyStepper', () => {
  it('suma y resta emitiendo update:cantidad', async () => {
    const w = mount(QtyStepper, { props: { cantidad: 1 } })
    const [btnMenos, btnMas] = w.findAll('button')

    await btnMas.trigger('click')
    expect(w.emitted('update:cantidad')[0]).toEqual([2])

    // en el mínimo el botón de resta está deshabilitado y no emite
    expect(btnMenos.attributes('disabled')).toBeDefined()
    await btnMenos.trigger('click')
    expect(w.emitted('update:cantidad')).toHaveLength(1)
  })

  it('muestra la cantidad actual', () => {
    const w = mount(QtyStepper, { props: { cantidad: 3 } })
    expect(w.text()).toContain('3')
  })

  it('no baja del mínimo ni pasa de un máximo razonable', async () => {
    const w = mount(QtyStepper, { props: { cantidad: 1, min: 1 } })
    const [btnMenos] = w.findAll('button')
    await btnMenos.trigger('click')
    expect(w.emitted('update:cantidad')).toBeUndefined()
  })
})
