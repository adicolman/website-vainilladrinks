<script setup>
import { onBeforeUnmount, watch } from 'vue'
import { ui } from '../stores/ui'

let timer

watch(
  () => ui.aviso,
  (aviso) => {
    clearTimeout(timer)
    if (!aviso) return
    timer = setTimeout(() => {
      ui.aviso = null
    }, 3000)
  }
)

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <Transition name="aviso">
    <div
      v-if="ui.aviso"
      data-test="aviso-agregado"
      role="status"
      aria-live="polite"
      class="aviso fixed bottom-6 z-40 flex max-w-[calc(100vw-32px)] items-center gap-2 rounded-full bg-[#12396E] px-5 py-3 text-[12px] font-bold text-[#FFF9EE] shadow-[0_10px_30px_rgba(18,57,110,0.28)] lg:hidden"
    >
      <span aria-hidden="true">✓</span>
      <span>{{ ui.aviso.texto }}</span>
    </div>
  </Transition>
</template>

<style scoped>
.aviso {
  left: 50%;
  transform: translateX(-50%);
}

.aviso-enter-active,
.aviso-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.aviso-enter-from,
.aviso-leave-to {
  opacity: 0;
  transform: translate(-50%, 8px);
}
</style>
