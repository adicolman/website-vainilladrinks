<script setup>
import { ref } from 'vue'
import HeroBanner from '../components/HeroBanner.vue'
import BrandTicker from '../components/BrandTicker.vue'
import PromoSection from '../components/PromoSection.vue'
import DrinkCard from '../components/DrinkCard.vue'
import { tragos } from '../data/tragos'
import { ui } from '../stores/ui'

// La portada muestra solo los primeros 6 tragos; los otros dos son la
// página 2 de /tragos.
const destacados = tragos.slice(0, 6)
const grid = ref(null)
</script>

<template>
  <div>
    <HeroBanner />
    <BrandTicker />

    <section id="carta" class="bg-[#FFF9EE]">
      <div class="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-16 lg:py-20">
        <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p class="text-[10px] font-bold uppercase tracking-wide text-[#12396E] lg:text-[11px]">
              LA CARTA
            </p>
            <!-- Móvil: heading + "Ver toda →" (qh0Of). Escritorio: heading + párrafo (MtgAv). -->
            <div class="mt-5 flex items-center justify-between gap-3">
              <h2 class="text-[26px] font-extrabold leading-tight text-[#12396E] lg:text-[54px]">
                ¿Cuál es tu mood hoy?
              </h2>
              <router-link
                to="/tragos"
                class="flex h-11 shrink-0 items-center rounded-full bg-[#F0EDDF] px-5 text-[10px] font-bold text-[#12396E] transition hover:bg-[#E3DDCE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12396E] lg:hidden"
              >
                Ver toda →
              </router-link>
            </div>
          </div>
          <p class="hidden max-w-[340px] text-[15px] leading-relaxed text-[#12396E] lg:block lg:pt-3 lg:text-right">
            Frutales, cremosos, clásicos o sin alcohol.<br />
            Hay un Vainilla para cada plan.
          </p>
        </div>

        <!-- En móvil la portada muestra 2 destacados (qh0Of); en escritorio, 6 (MtgAv). -->
        <div
          ref="grid"
          class="mt-10 grid max-w-[978px] grid-cols-2 gap-5 lg:grid-cols-3 lg:gap-6"
        >
          <DrinkCard
            v-for="(trago, i) in destacados"
            :key="trago.id"
            :trago="trago"
            variante="portada"
            :class="i > 1 ? 'max-lg:hidden' : ''"
            @select="ui.detalle = $event"
          />
        </div>
      </div>
    </section>

    <PromoSection />
  </div>
</template>
