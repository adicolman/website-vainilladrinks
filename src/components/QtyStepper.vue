<script setup>
const props = defineProps({
  cantidad: { type: Number, required: true },
  min: { type: Number, default: 1 },
  max: { type: Number, default: 20 },
})
const emit = defineEmits(['update:cantidad'])

function bajar() {
  if (props.cantidad > props.min) emit('update:cantidad', props.cantidad - 1)
}

function subir() {
  if (props.cantidad < props.max) emit('update:cantidad', props.cantidad + 1)
}
</script>

<template>
  <div
    class="inline-flex items-center gap-2 rounded-full bg-[#F0EDDF] px-2 py-1.5"
    role="group"
    aria-label="Cantidad"
  >
    <button
      type="button"
      data-test="menos"
      class="flex h-9 w-9 items-center justify-center rounded-full text-lg font-bold text-[#12396E] transition hover:bg-[#E3DDCE] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12396E]"
      :disabled="cantidad <= min"
      aria-label="Restar una unidad"
      @click="bajar"
    >
      −
    </button>
    <span
      data-test="valor"
      class="min-w-[2ch] text-center text-base font-extrabold tabular-nums text-[#12396E]"
      aria-live="polite"
    >
      {{ cantidad }}
    </span>
    <button
      type="button"
      data-test="mas"
      class="flex h-9 w-9 items-center justify-center rounded-full text-lg font-bold text-[#12396E] transition hover:bg-[#E3DDCE] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12396E]"
      :disabled="cantidad >= max"
      aria-label="Sumar una unidad"
      @click="subir"
    >
      +
    </button>
  </div>
</template>
