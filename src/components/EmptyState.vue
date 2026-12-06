<script setup>
defineEmits(['limpiar'])
</script>

<template>
  <div class="flex flex-col items-center px-4 py-16 text-center lg:py-24">
    <div
      class="flex h-[108px] w-[108px] items-center justify-center rounded-full bg-[#F0EDDF]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.7"
        class="h-12 w-12 text-[#12396E]"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
        />
      </svg>
    </div>

    <h2 class="mt-9 text-[30px] font-extrabold text-[#12396E]">No encontramos tragos</h2>

    <p class="mt-4 text-[14px] text-[#536A82]">
      Probá con otra búsqueda o cambiá los filtros.
    </p>

    <button
      type="button"
      data-test="limpiar"
      class="mt-7 rounded-full bg-[#12396E] px-8 py-3.5 text-[13px] font-bold text-white transition hover:bg-[#0d2c58] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12396E]"
      @click="$emit('limpiar')"
    >
      Limpiar filtros
    </button>
  </div>
</template>
