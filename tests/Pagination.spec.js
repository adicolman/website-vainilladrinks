import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Pagination from '../src/components/Pagination.vue'

describe('Pagination', () => {
  it('muestra las páginas disponibles', () => {
    const w = mount(Pagination, { props: { pagina: 1, totalPaginas: 2 } })
    expect(w.findAll('button').map((b) => b.text())).toEqual([
      '← Anterior',
      '1',
      '2',
      'Siguiente →',
    ])
  })

  it('emite la página elegida', async () => {
    const w = mount(Pagination, { props: { pagina: 1, totalPaginas: 2 } })
    await w.get('[data-test="page-2"]').trigger('click')
    expect(w.emitted('cambiar')[0]).toEqual([2])
  })

  it('con una sola página no permite avanzar ni retroceder', () => {
    const w = mount(Pagination, { props: { pagina: 1, totalPaginas: 1 } })
    expect(w.get('[data-test="page-1"]').attributes('aria-current')).toBe('page')
    expect(w.get('[data-test="prev"]').attributes('disabled')).toBeDefined()
    expect(w.get('[data-test="next"]').attributes('disabled')).toBeDefined()
  })
})
