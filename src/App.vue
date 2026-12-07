<script setup>
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import DrinkDetailDialog from './components/DrinkDetailDialog.vue'
import { ui } from './stores/ui'

// El drawer del carrito se renderiza en la Task 9; el estado ya se abre aquí.
function abrirCarrito() {
  ui.drawerAbierto = true
}
</script>

<template>
  <div class="flex min-h-screen flex-col bg-[#FFF9EE]">
    <SiteHeader @abrir-carrito="abrirCarrito" />
    <main class="flex-1">
      <router-view />
    </main>
    <SiteFooter />
    <DrinkDetailDialog />
  </div>
</template>
