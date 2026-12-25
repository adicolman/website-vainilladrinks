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
      class="card-media w-full object-cover"
      loading="lazy"
    />
    <div class="card-body flex flex-1 flex-col p-3.5 lg:p-5">
      <p
        :class="esPortada ? 'text-[9px] lg:text-[10px]' : 'text-[9px] lg:text-[11px]'"
        class="font-extrabold uppercase tracking-wider text-[#12396E]"
      >
        {{ etiqueta }}
      </p>
      <h3
        class="card-titulo font-extrabold leading-tight text-[#12396E]"
        :class="
          esPortada
            ? 'mt-1 text-[14px] lg:mt-1.5 lg:text-[23px]'
            : 'mt-1 text-[14px] lg:mt-2 lg:text-[27px]'
        "
      >
        {{ trago.nombre }}
      </h3>
      <p
        :class="
          esPortada
            ? 'mt-1.5 text-[9px] lg:mt-1.5 lg:text-[12px]'
            : 'mt-1.5 text-[9px] lg:mt-2 lg:text-[13px]'
        "
        class="text-[#12396E]/80"
      >
        {{ trago.descripcion }}
      </p>
      <div
        class="card-fila mt-auto flex flex-col items-start gap-3.5 pt-3.5 lg:flex-row lg:items-center lg:justify-between lg:gap-3 lg:pt-5"
      >
        <span
          class="card-precio font-extrabold text-[#12396E]"
          :class="esPortada ? 'text-[13px] lg:text-[18px]' : 'text-[13px] lg:text-[20px]'"
        >
          {{ trago.precio }}
        </span>
        <button
          type="button"
          class="card-btn rounded-full bg-[#FFF9EE] px-3 py-2 text-[9px] font-bold text-[#12396E] shadow-sm transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12396E] lg:px-5 lg:py-2.5 lg:text-[12px]"
          @click="emit('select', trago)"
        >
          Ver trago ↗
        </button>
      </div>
    </div>
  </article>
</template>

<style scoped>
/* Pantallas bajas (portátiles 1366×768 → ~670 px de alto útil): las cards de
   524 px ocupaban casi todo el alto de la pantalla y apenas cabía una fila.
   En escritorio con pantalla corta se achica la foto y los textos para que
   entre más contenido; en monitores altos no cambia nada. */
@media (min-width: 1024px) and (max-height: 820px) {
  .card-media {
    aspect-ratio: 416 / 280;
  }

  .card-body {
    padding: 16px;
  }

  .card-titulo {
    font-size: 23px;
    margin-top: 6px;
  }

  .card-fila {
    padding-top: 12px;
  }

  .card-precio {
    font-size: 17px;
  }

  .card-btn {
    padding: 8px 16px;
    font-size: 11px;
  }
}
</style>
