<script setup>
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import DrinkDetailDialog from './components/DrinkDetailDialog.vue'
import CartDrawer from './components/CartDrawer.vue'
import ToastAviso from './components/ToastAviso.vue'
import { ui } from './stores/ui'

function abrirCarrito() {
  ui.aviso = null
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
    <CartDrawer />
    <ToastAviso />
  </div>
</template>
