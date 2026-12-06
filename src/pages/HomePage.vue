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
      <div class="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:px-16 lg:py-20">
        <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p class="text-[12px] font-bold uppercase tracking-wide text-[#12396E]">LA CARTA</p>
            <h2 class="mt-5 text-[34px] font-black leading-tight text-[#12396E] lg:text-[44px]">
              ¿Cuál es tu mood hoy?
            </h2>
          </div>
          <p class="max-w-[340px] text-[14px] leading-relaxed text-[#12396E] lg:pt-3 lg:text-right">
            Frutales, cremosos, clásicos o sin alcohol.<br />
            Hay un Vainilla para cada plan.
          </p>
        </div>

        <div
          ref="grid"
          class="mt-10 grid max-w-[978px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <DrinkCard
            v-for="trago in destacados"
            :key="trago.id"
            :trago="trago"
            variante="portada"
            @select="ui.detalle = $event"
          />
        </div>
      </div>
    </section>

    <PromoSection />
  </div>
</template>
