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
  <!-- max-w móvil: el frame wcnEO parte los chips 3+2 y el ancho fija ese corte -->
  <div
    class="flex max-w-[283px] flex-wrap gap-2 lg:max-w-none lg:gap-3"
    role="group"
    aria-label="Filtrar por categoría"
  >
    <button
      v-for="categoria in props.categorias"
      :key="categoria"
      type="button"
      :data-test="'chip-' + slug(categoria)"
      :aria-pressed="esActiva(categoria)"
      :class="[
        'flex h-11 items-center rounded-full px-5 text-[10px] font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12396E] lg:h-[50px] lg:px-6 lg:text-[13px]',
        esActiva(categoria)
          ? 'is-active bg-[#12396E] text-white'
          : 'bg-[#F0EDDF] text-[#12396E] hover:bg-[#E3DDCE]',
      ]"
      @click="emit('seleccionar', categoria)"
    >
      {{ categoria }}
    </button>
  </div>
</template>
