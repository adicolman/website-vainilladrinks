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
    class="flex flex-col overflow-hidden rounded-[28px] shadow-sm"
    :style="{ backgroundColor: trago.color }"
  >
    <img
      :src="trago.foto"
      :alt="trago.nombre"
      :class="esPortada ? 'aspect-[310/282]' : 'aspect-[416/360]'"
      class="w-full object-cover"
      loading="lazy"
    />
    <div class="flex flex-1 flex-col p-5">
      <p
        :class="esPortada ? 'text-[9px]' : 'text-[10px]'"
        class="font-extrabold uppercase tracking-wider text-[#12396E]"
      >
        {{ etiqueta }}
      </p>
      <h3
        :class="esPortada ? 'mt-1.5 text-[23px]' : 'mt-2 text-[27px]'"
        class="font-extrabold leading-tight text-[#12396E]"
      >
        {{ trago.nombre }}
      </h3>
      <p
        :class="esPortada ? 'mt-1.5 text-[11px]' : 'mt-2 text-[12px]'"
        class="text-[#12396E]/80"
      >
        {{ trago.descripcion }}
      </p>
      <div class="mt-auto flex items-center justify-between gap-3 pt-5">
        <span
          :class="esPortada ? 'text-[18px]' : 'text-[20px]'"
          class="font-extrabold text-[#12396E]"
        >
          {{ trago.precio }}
        </span>
        <button
          type="button"
          class="rounded-full bg-[#FFF9EE] px-5 py-2.5 text-[12px] font-bold text-[#12396E] shadow-sm transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12396E]"
          @click="emit('select', trago)"
        >
          Ver trago ↗
        </button>
      </div>
    </div>
  </article>
</template>
