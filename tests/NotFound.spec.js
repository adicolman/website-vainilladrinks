import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { RouterView } from 'vue-router'
import { router } from '../src/router'

describe('NotFoundPage', () => {
  it('en /no-existe muestra el 404 y enlaza a la portada', async () => {
    await router.push('/no-existe')
    await router.isReady()

    const w = mount(RouterView, { global: { plugins: [router] } })

    expect(w.text()).toContain('404')
    // "Volver al inicio" — único texto nuevo permitido (copy de UI neutro, plan Task 10)
    const enlace = w.get('a[href="/"]')
    expect(enlace.text()).toContain('Volver al inicio')
  })
})
