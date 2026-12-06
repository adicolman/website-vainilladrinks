<script setup>
import { computed } from 'vue'

const props = defineProps({
  trago: { type: Object, required: true },
})
const emit = defineEmits(['select'])

// La maqueta escribe "CLÁSICO" (singular) en la tarjeta mientras el chip de
// filtro dice "Clásicos": `etiqueta` es el texto verbatim de la tarjeta.
const etiqueta = computed(
  () => props.trago.etiqueta ?? String(props.trago.categoria ?? '').toUpperCase()
)
</script>

<template>
  <article
    class="flex flex-col overflow-hidden rounded-[28px] shadow-sm"
    :style="{ backgroundColor: trago.color }"
  >
    <img
      :src="trago.foto"
      :alt="trago.nombre"
      class="aspect-[310/282] w-full object-cover"
      loading="lazy"
    />
    <div class="flex flex-1 flex-col p-5">
      <p class="text-[11px] font-extrabold uppercase tracking-wider text-[#12396E]">
        {{ etiqueta }}
      </p>
      <h3 class="mt-1.5 text-xl font-extrabold leading-tight text-[#12396E]">
        {{ trago.nombre }}
      </h3>
      <p class="mt-1.5 text-sm text-[#12396E]/80">{{ trago.descripcion }}</p>
      <div class="mt-auto flex items-center justify-between gap-3 pt-5">
        <span class="text-lg font-extrabold text-[#12396E]">{{ trago.precio }}</span>
        <button
          type="button"
          class="rounded-full bg-[#FFF9EE] px-5 py-2.5 text-sm font-bold text-[#12396E] shadow-sm transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12396E]"
          @click="emit('select', trago)"
        >
          Ver trago ↗
        </button>
      </div>
    </div>
  </article>
</template>
