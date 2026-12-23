<script setup>
import { WHATSAPP_NUMBER, MARCA } from '../config'
import { armarUrlWhatsApp } from '../utils/whatsapp'

// Mensaje de contacto genérico (no el del carrito).
const urlEsc = armarUrlWhatsApp(
  WHATSAPP_NUMBER,
  `¡Hola, ${MARCA}! 🍹 Quisiera hacer una consulta.`
)
</script>

<template>
  <footer class="bg-[#FFF9EE] text-[#12396E]">
    <div class="mx-auto max-w-[1440px] px-4 pb-8 pt-12 sm:px-8 lg:px-16">
      <div class="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
        <img
          src="/vainilladrinks-logo.png"
          alt="Vainilla Drinks"
          class="h-[120px] w-auto shrink-0 self-start"
        />

        <p class="text-[28px] font-extrabold leading-[1.1] lg:text-[35px]">
          NOS VEMOS EN<br />EL PRÓXIMO SORBO.
        </p>

        <div class="grid grid-cols-2 gap-8 lg:ml-auto lg:gap-14">
          <div>
            <h2 class="text-[10px] font-bold uppercase tracking-wider">EXPLORÁ</h2>
            <ul class="mt-4 space-y-3 text-[12px]">
              <li>
                <router-link to="/tragos" class="transition hover:opacity-70">Nuestra carta</router-link>
              </li>
              <li>
                <router-link :to="{ path: '/', hash: '#universo' }" class="transition hover:opacity-70">
                  El universo Vainilla
                </router-link>
              </li>
            </ul>
          </div>

          <div>
            <h2 class="text-[10px] font-bold uppercase tracking-wider">SEGUÍ LA BUENA ONDA</h2>
            <ul class="mt-4 space-y-3 text-[12px]">
              <li>
                <a
                  href="https://www.instagram.com/vainilladrinks/"
                  target="_blank"
                  rel="noopener"
                  class="transition hover:opacity-70"
                >
                  Instagram ↗
                </a>
              </li>
              <li>
                <a
                  :href="urlEsc"
                  target="_blank"
                  rel="noopener"
                  class="transition hover:opacity-70"
                >
                  Escribinos ↗
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <hr class="my-6 border-0 border-t border-[#E3DDCE]" />

      <div class="flex flex-col gap-2 text-[9px] sm:flex-row sm:items-center sm:justify-between">
        <p>© Vainilla Drinks · Hecho con buena onda.</p>
        <p>Carta · Sabores y precios.</p>
      </div>
    </div>
  </footer>
</template>
