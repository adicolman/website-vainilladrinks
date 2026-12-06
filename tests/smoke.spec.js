import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '../src/App.vue'
import { router } from '../src/router'

describe('smoke', () => {
  it('la app monta y la ruta / renderiza la portada', async () => {
    router.push('/')
    await router.isReady()
    const wrapper = mount(App, { global: { plugins: [router] } })
    expect(wrapper.text()).toContain('Portada (placeholder)')
  })
})
