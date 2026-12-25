<script setup>
import { tragos } from '../data/tragos'
import { ui } from '../stores/ui'

const novedad = tragos.find((t) => t.id === 'sex-on-the-beach')

function abrirNovedad() {
  if (novedad) ui.detalle = novedad
}
</script>

<template>
  <section id="universo" class="bg-[#12396E] text-[#FFF9EE]">
    <div class="mx-auto max-w-[1440px] px-6 py-16 sm:px-8 lg:px-16 lg:py-0">
      <div class="relative lg:flex lg:h-[495px] lg:items-center">
        <div class="max-w-[720px] lg:max-w-[820px]">
          <p class="text-[11px] font-bold uppercase tracking-wide text-[#F28CB3]">
            UNA NUEVA TENTACIÓN EN VAINILLA
          </p>

          <h2 class="mt-7 text-[33px] font-black leading-[1.1] sm:text-[48px] lg:text-[58px]">
            <span class="sm:hidden">UN SABOR QUE<br />VAS A QUERER<br />REPETIR</span>
            <span class="hidden sm:inline">UN SABOR QUE VAS<br />A QUERER REPETIR</span>
          </h2>

          <p class="mt-9 text-[15px] leading-relaxed">
            Nuevos sabores, nuevas mezclas y una excusa más para disfrutar.<br />
            Porque siempre hay lugar para descubrir algo rico.
          </p>

          <button
            type="button"
            class="mt-9 inline-block rounded-full bg-[#F28CB3] px-7 py-3.5 text-[12px] font-bold text-[#12396E] transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            @click="abrirNovedad"
          >
            Conocé la novedad ↗
          </button>
        </div>

        <img
          src="/fotos/nuevo-seccionfinal.webp"
          alt="Nuevo trago de Vainilla Drinks"
          class="mt-10 aspect-square w-full rounded-[24px] object-contain lg:absolute lg:right-[5.3%] lg:mt-0 lg:h-[382px] lg:w-[382px] lg:rounded-[24px]"
        />
      </div>
    </div>
  </section>
</template>
