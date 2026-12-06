import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import FilterChips from '../src/components/FilterChips.vue'

describe('FilterChips', () => {
  it('renderiza todos los chips en orden', () => {
    const w = mount(FilterChips, {
      props: { categorias: ['Todos', 'De autor', 'Clásicos', 'Frozen', 'Sin alcohol'], activa: 'Todos' },
    })
    expect(w.findAll('button').map((b) => b.text())).toEqual([
      'Todos',
      'De autor',
      'Clásicos',
      'Frozen',
      'Sin alcohol',
    ])
  })

  it('emite la categoría elegida', async () => {
    const w = mount(FilterChips, {
      props: { categorias: ['Todos', 'Frozen'], activa: 'Todos' },
    })
    await w.findAll('button')[1].trigger('click')
    expect(w.emitted('seleccionar')).toHaveLength(1)
    expect(w.emitted('seleccionar')[0]).toEqual(['Frozen'])
  })

  it('marca la categoría activa y expone data-test por slug', () => {
    const w = mount(FilterChips, {
      props: { categorias: ['Todos', 'Clásicos'], activa: 'Clásicos' },
    })
    expect(w.get('[data-test="chip-clasicos"]').classes()).toContain('is-active')
    expect(w.get('[data-test="chip-todos"]').classes()).not.toContain('is-active')
    expect(w.get('[data-test="chip-clasicos"]').attributes('aria-pressed')).toBe('true')
  })
})
