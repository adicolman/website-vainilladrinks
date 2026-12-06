import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // transformAssetUrls desactivado: los assets se sirven desde public/ con
  // rutas absolutas (/fotos/..., /vainilladrinks-logo.png) sin que Vite
  // intente resolverlas como módulos (fallaba en el entorno de tests).
  plugins: [vue({ template: { transformAssetUrls: false } }), tailwindcss()],
  test: {
    environment: 'jsdom',
  },
})
