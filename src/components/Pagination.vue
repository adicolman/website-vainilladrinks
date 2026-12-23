<script setup>
defineProps({
  pagina: { type: Number, required: true },
  totalPaginas: { type: Number, required: true },
})
const emit = defineEmits(['cambiar'])
</script>

<template>
  <nav class="flex items-center justify-center gap-3 sm:gap-4" aria-label="Paginación">
    <button
      type="button"
      data-test="prev"
      :disabled="pagina <= 1"
      class="h-11 rounded-full px-4 text-[13px] font-bold text-[#12396E] transition hover:bg-[#F0EDDF] disabled:cursor-not-allowed disabled:opacity-35"
      aria-label="Página anterior"
      @click="emit('cambiar', pagina - 1)"
    >
      ← Anterior
    </button>

    <button
      v-for="p in totalPaginas"
      :key="p"
      type="button"
      :data-test="'page-' + p"
      :aria-current="p === pagina ? 'page' : undefined"
      :class="
        p === pagina
          ? 'flex h-14 w-14 items-center justify-center rounded-full bg-[#12396E] text-[13px] font-bold text-white'
          : 'flex h-14 w-14 items-center justify-center rounded-full text-[13px] font-bold text-[#12396E] transition hover:bg-[#F0EDDF]'
      "
      @click="emit('cambiar', p)"
    >
      {{ p }}
    </button>

    <button
      type="button"
      data-test="next"
      :disabled="pagina >= totalPaginas"
      class="h-11 rounded-full px-3 text-[13px] font-bold text-[#12396E] transition hover:bg-[#F0EDDF] disabled:cursor-not-allowed disabled:opacity-35"
      @click="emit('cambiar', pagina + 1)"
    >
      Siguiente →
    </button>
  </nav>
</template>
