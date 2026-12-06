<script setup>
const props = defineProps({
  categorias: { type: Array, required: true },
  activa: { type: String, default: 'Todos' },
})
const emit = defineEmits(['seleccionar'])

// 'Clásicos' → 'clasicos' para que el valor quepita limpio en el query string.
function slug(categoria) {
  return String(categoria)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, '-')
}

// La categoría activa llega como slug desde la URL ('clasicos') mientras que
// los chips muestran el texto del catálogo ('Clásicos'): se comparan por slug.
function esActiva(categoria) {
  return slug(categoria) === slug(props.activa)
}
</script>

<template>
  <div class="flex flex-wrap gap-3" role="group" aria-label="Filtrar por categoría">
    <button
      v-for="categoria in props.categorias"
      :key="categoria"
      type="button"
      :data-test="'chip-' + slug(categoria)"
      :aria-pressed="esActiva(categoria)"
      :class="[
        'rounded-full px-6 py-3.5 text-[13px] font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12396E]',
        esActiva(categoria)
          ? 'is-active bg-[#12396E] text-white'
          : 'bg-transparent text-[#12396E] hover:bg-[#F0EDDF]',
      ]"
      @click="emit('seleccionar', categoria)"
    >
      {{ categoria }}
    </button>
  </div>
</template>
