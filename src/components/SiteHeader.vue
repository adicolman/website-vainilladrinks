<script setup>
import { useCarrito } from '../stores/cart'

defineEmits(['abrir-carrito'])
const carrito = useCarrito()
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
        <router-link
          to="/"
          class="text-[13px] font-bold text-[#12396E] transition hover:opacity-70"
          active-class="font-bold"
        >
          Inicio
        </router-link>
        <router-link
          to="/tragos"
          class="text-[13px] font-medium text-[#12396E] transition hover:opacity-70"
        >
          Nuestra carta
        </router-link>
        <router-link
          :to="{ path: '/', hash: '#universo' }"
          class="text-[13px] font-medium text-[#12396E] transition hover:opacity-70"
        >
          El universo Vainilla
        </router-link>
      </nav>

      <div class="ml-auto flex items-center gap-3">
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

        <router-link
          to="/tragos"
          class="hidden rounded-full bg-[#12396E] px-6 py-3.5 text-[13px] font-bold text-white transition hover:bg-[#0d2c58] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12396E] sm:inline-block"
        >
          Encontrá tu favorito ↗
        </router-link>
      </div>
    </div>
  </header>
</template>
