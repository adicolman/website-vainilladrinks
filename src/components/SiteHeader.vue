<script setup>
import { ref, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useCarrito } from '../stores/cart'

defineEmits(['abrir-carrito'])
const carrito = useCarrito()
const route = useRoute()

// Menú hamburguesa (frame qh0Of): los mismos 3 links de la nav desktop.
const menuAbierto = ref(false)

function toggleMenu() {
  menuAbierto.value = !menuAbierto.value
}

function cerrarMenu() {
  menuAbierto.value = false
}

function alPulsarTecla(e) {
  if (e.key === 'Escape') cerrarMenu()
}

// Distintivo de página activa: subrayado rosa marcado + bold. Hover: subrayado
// fino que crece de forma animada. El color sale del logo (medido del PNG).
function claseLink(destino, enMenu = false) {
  const activo = route.path === destino
  return ['nav-link', activo ? 'nav-link-active' : '', enMenu ? 'nav-link-menu' : '']
}

window.addEventListener('keydown', alPulsarTecla)
onBeforeUnmount(() => window.removeEventListener('keydown', alPulsarTecla))
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-[#E3DDCE]/60 bg-[#FFF9EE]/95 backdrop-blur">
    <div class="mx-auto flex h-[104px] max-w-[1440px] items-center gap-6 px-4 sm:px-8 lg:px-16">
      <router-link to="/" class="shrink-0" aria-label="Vainilla Drinks — inicio">
        <img
          src="/vainilladrinks-logo.png"
          alt="Vainilla Drinks"
          class="h-[72px] w-auto lg:h-[88px]"
        />
      </router-link>

      <nav
        class="hidden flex-1 items-center gap-9 md:flex"
        aria-label="Navegación principal"
      >
        <router-link to="/" :class="claseLink('/')" class="text-[13px] text-[#12396E]">
          Inicio
        </router-link>
        <router-link to="/tragos" :class="claseLink('/tragos')" class="text-[13px] text-[#12396E]">
          Nuestra carta
        </router-link>
      </nav>

      <div class="ml-auto flex items-center gap-3">
        <router-link
          to="/tragos"
          class="hidden rounded-full bg-[#12396E] px-6 py-3.5 text-[13px] font-bold text-white transition hover:bg-[#0d2c58] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12396E] lg:inline-block"
        >
          Encontrá tu favorito ↗
        </router-link>

        <!-- CTA móvil del frame qh0Of -->
        <router-link
          to="/tragos"
          class="rounded-full bg-[#12396E] px-5 py-3 text-[12px] font-bold text-white transition hover:bg-[#0d2c58] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12396E] lg:hidden"
        >
          Ver carta
        </router-link>

        <!-- Carrito: a la derecha del botón -->
        <button
          type="button"
          data-test="cart-button"
          class="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#E3DDCE] bg-[#FFF9EE] text-[#12396E] transition hover:bg-[#F0EDDF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12396E]"
          aria-label="Ver el pedido"
          @click="$emit('abrir-carrito')"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-5 w-5" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
          </svg>
          <span
            data-test="cart-count"
            class="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#12396E] px-1 text-[11px] font-bold tabular-nums text-white"
          >
            {{ carrito.cantidadTotal }}
          </span>
        </button>

        <!-- Hamburguesa (solo móvil): abre los 3 links de la nav -->
        <button
          type="button"
          class="flex h-11 w-11 items-center justify-center rounded-full text-[#12396E] transition hover:bg-[#F0EDDF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12396E] lg:hidden"
          aria-label="Abrir menú"
          :aria-expanded="menuAbierto"
          @click="toggleMenu"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-6 w-6" aria-hidden="true">
            <path stroke-linecap="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Panel del menú móvil -->
    <nav
      v-if="menuAbierto"
      class="border-t border-[#E3DDCE]/60 bg-[#FFF9EE] px-5 py-4 lg:hidden"
      aria-label="Menú móvil"
    >
      <router-link
        to="/"
        :class="claseLink('/')"
        class="block py-2.5 text-[15px] text-[#12396E]"
        @click="cerrarMenu"
      >
        Inicio
      </router-link>
      <router-link
        to="/tragos"
        :class="claseLink('/tragos')"
        class="block py-2.5 text-[15px] text-[#12396E]"
        @click="cerrarMenu"
      >
        Nuestra carta
      </router-link>
    </nav>
  </header>
</template>

<style scoped>
/* Links de nav: hover con subrayado que crece de forma animada y
   distintivo de página activa. El rosa (#FD87B9) está medido del logo. */
.nav-link {
  position: relative;
  font-weight: 500;
}

.nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -6px;
  width: 0;
  height: 1px;
  background-color: #fd87b9;
  transition:
    width 0.35s ease,
    height 0.3s ease;
}

.nav-link:hover::after {
  width: 100%;
}

.nav-link-active {
  font-weight: 700;
}

.nav-link-active::after {
  width: 100%;
  height: 3px;
}

/* En el menú móvil el link es bloque con padding: el subrayado va bajo el texto */
.nav-link-menu::after {
  bottom: 8px;
}
</style>
