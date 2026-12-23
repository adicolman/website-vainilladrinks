<script setup>
// Ticker de marca: se duplica la lista para que el bucle sea continuo.
const frases = [
  'SABORES SIN VUELTAS',
  'TU NUEVO FAVORITO',
  'MUCHO MÁS QUE UN TRAGO',
  'VAINILLA DRINKS',
]
const bloque = [...frases, ...frases]
</script>

<template>
  <div class="overflow-hidden bg-[#12396E] py-5" role="region" aria-label="Vainilla Drinks">
    <div class="flex w-max animate-[vainilla-ticker_56s_linear_infinite] gap-20 motion-reduce:animate-none">
      <span
        v-for="(f, i) in bloque"
        :key="i"
        class="flex shrink-0 items-center gap-20 text-[13px] font-bold uppercase tracking-wide text-white"
      >
        {{ f }}
        <span class="text-[19px] font-bold text-[#FFF9EE]" aria-hidden="true">✦</span>
      </span>
    </div>
  </div>
</template>
