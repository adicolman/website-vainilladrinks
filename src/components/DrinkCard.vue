<script setup>
import { computed } from 'vue'

const props = defineProps({
  trago: { type: Object, required: true },
  // 'carta' (página /tragos, tarjeta grande) | 'portada' (grid de la home).
  variante: { type: String, default: 'carta' },
})
const emit = defineEmits(['select'])

const esPortada = computed(() => props.variante === 'portada')

// La maqueta escribe "CLÁSICO" (singular) en la tarjeta mientras el chip de
// filtro dice "Clásicos": `etiqueta` es el texto verbatim de la tarjeta.
const etiqueta = computed(
  () => props.trago.etiqueta ?? String(props.trago.categoria ?? '').toUpperCase()
)
</script>

<template>
  <article
    class="flex flex-col overflow-hidden rounded-[20px] shadow-sm lg:rounded-[28px]"
    :style="{ backgroundColor: trago.color }"
  >
    <img
      :src="trago.foto"
      :alt="trago.nombre"
      :class="esPortada ? 'aspect-[310/282]' : 'aspect-[173/142] lg:aspect-[416/360]'"
      class="w-full object-cover"
      loading="lazy"
    />
    <div class="flex flex-1 flex-col p-2.5 lg:p-5">
      <p
        :class="esPortada ? 'text-[8px] lg:text-[9px]' : 'text-[8px] lg:text-[10px]'"
        class="font-extrabold uppercase tracking-wider text-[#12396E]"
      >
        {{ etiqueta }}
      </p>
      <h3
        :class="
          esPortada
            ? 'mt-0.5 text-[14px] lg:mt-1.5 lg:text-[23px]'
            : 'mt-0.5 text-[14px] lg:mt-2 lg:text-[27px]'
        "
        class="font-extrabold leading-tight text-[#12396E]"
      >
        {{ trago.nombre }}
      </h3>
      <p
        :class="
          esPortada
            ? 'mt-1 text-[8px] lg:mt-1.5 lg:text-[11px]'
            : 'mt-1 text-[8px] lg:mt-2 lg:text-[12px]'
        "
        class="text-[#12396E]/80"
      >
        {{ trago.descripcion }}
      </p>
      <div class="mt-auto flex items-center justify-between gap-2 pt-2.5 lg:gap-3 lg:pt-5">
        <span
          :class="esPortada ? 'text-[13px] lg:text-[18px]' : 'text-[13px] lg:text-[20px]'"
          class="font-extrabold text-[#12396E]"
        >
          {{ trago.precio }}
        </span>
        <button
          type="button"
          class="rounded-full bg-[#FFF9EE] px-3 py-2 text-[9px] font-bold text-[#12396E] shadow-sm transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12396E] lg:px-5 lg:py-2.5 lg:text-[12px]"
          @click="emit('select', trago)"
        >
          Ver trago ↗
        </button>
      </div>
    </div>
  </article>
</template>
