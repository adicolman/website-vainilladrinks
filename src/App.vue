<script setup>
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'

// El drawer del carrito se conecta en la Task 9; por ahora el header
// emite y este manejador queda listo para recibirlo.
function abrirCarrito() {
  /* conectado en Task 9 */
}
</script>

<template>
  <div class="flex min-h-screen flex-col bg-[#FFF9EE]">
    <SiteHeader @abrir-carrito="abrirCarrito" />
    <main class="flex-1">
      <router-view />
    </main>
    <SiteFooter />
  </div>
</template>
