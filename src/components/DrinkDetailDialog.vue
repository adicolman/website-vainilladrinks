<script setup>
import { ref, watch, onBeforeUnmount, nextTick } from 'vue'
import QtyStepper from './QtyStepper.vue'
import { ui } from '../stores/ui'
import { useCarrito } from '../stores/cart'

const carrito = useCarrito()
const cantidad = ref(1)
const cerrarBtn = ref(null)

watch(
  () => ui.detalle,
  async (trago) => {
    if (trago) {
      cantidad.value = 1
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', alPulsarTecla)
      await nextTick()
      cerrarBtn.value?.focus()
    } else {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', alPulsarTecla)
    }
  }
)

function alPulsarTecla(e) {
  if (e.key === 'Escape') cerrar()
}

function cerrar() {
  ui.detalle = null
}

function agregar() {
  if (!ui.detalle) return
  carrito.agregar(ui.detalle, cantidad.value)
  ui.detalle = null
  ui.drawerAbierto = true
}

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', alPulsarTecla)
})
</script>

<template>
  <div
    v-if="ui.detalle"
    data-test="detalle-dialog"
    class="fixed inset-0 z-50 flex items-end justify-center lg:items-center"
  >
    <div
      data-test="fondo"
      class="absolute inset-0 bg-[#12396E]/40"
      aria-hidden="true"
      @click="cerrar"
    ></div>

    <div
      role="dialog"
      aria-modal="true"
      :aria-label="ui.detalle.nombre"
      class="relative flex max-h-[88vh] w-full flex-col overflow-y-auto rounded-t-[28px] bg-[#FFF9EE] shadow-2xl lg:h-[660px] lg:max-h-[calc(100vh-48px)] lg:w-[840px] lg:flex-row lg:overflow-y-auto lg:rounded-[28px]"
    >
      <!-- Mangito (solo móvil) -->
      <span
        class="absolute left-1/2 top-3 h-[5px] w-[66px] -translate-x-1/2 rounded-full bg-[#E3DDCE] lg:hidden"
        aria-hidden="true"
      ></span>

      <button
        ref="cerrarBtn"
        type="button"
        data-test="cerrar"
        aria-label="Cerrar detalle"
        class="absolute right-4 top-2.5 flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF9EE] text-[22px] font-medium text-[#12396E] transition hover:bg-[#F0EDDF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12396E] lg:top-5 lg:h-10 lg:w-10 lg:text-[23px]"
        @click="cerrar"
      >
        ×
      </button>

      <img
        :src="ui.detalle.foto"
        :alt="ui.detalle.nombre"
        class="mx-5 mt-[61px] block h-[200px] rounded-[20px] object-cover lg:mx-0 lg:mt-0 lg:h-full lg:w-[350px] lg:rounded-none"
      />

      <div class="dlg-cuerpo flex-1 px-5 pb-8 lg:px-[46px] lg:pb-0 lg:pt-[94px]">
        <p
          class="mt-[18px] text-[9px] font-bold uppercase tracking-wide text-[#12396E] lg:mt-0 lg:text-[11px]"
        >
          {{ ui.detalle.etiqueta ?? ui.detalle.categoria }}
        </p>

        <h2
          class="mt-3 text-[24px] font-extrabold leading-tight text-[#12396E] lg:mt-6 lg:text-[36px]"
        >
          {{ ui.detalle.nombre }}
        </h2>

        <p class="mt-1.5 text-[11px] text-[#12396E] lg:mt-3.5 lg:text-[14px]">
          {{ ui.detalle.descripcion }}
        </p>

        <!-- Precio: móvil = "$6.500 · ilustrativo", escritorio = precio + nota (discrepancia #4) -->
        <div class="mt-2.5 lg:mt-7">
          <p class="text-[14px] font-extrabold text-[#12396E] lg:hidden">
            {{ ui.detalle.precio }} · ilustrativo
          </p>
          <p class="hidden text-[24px] font-extrabold text-[#12396E] lg:block">
            {{ ui.detalle.precio }}
          </p>
          <p class="hidden text-[11px] text-[#546B85] lg:mt-1.5 lg:block">Precio ilustrativo</p>
        </div>

        <p class="dlg-cantidad mt-5 text-[11px] font-bold text-[#12396E] lg:mt-[59px] lg:text-[13px]">
          Cantidad
        </p>

        <div class="mt-2 lg:mt-3">
          <QtyStepper v-model:cantidad="cantidad" />
        </div>

        <button
          type="button"
          data-test="agregar"
          class="dlg-btn mt-6 flex h-[52px] w-full items-center justify-center rounded-full bg-[#12396E] text-[13px] font-bold text-white transition hover:bg-[#0d2c58] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12396E] lg:mt-16 lg:h-[56px] lg:w-[257px] lg:text-[14px]"
          @click="agregar"
        >
          Agregar al pedido
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Pantallas bajas (portátiles 1366×768 → ~670 px de alto útil): el panel de
   altura fija 660px tocaba los bordes de la pantalla y los huecos internos
   (pt-94, mt-59, mt-16) quedaban desproporcionados. Se limita la altura al
   viewport (siempre con margen) y se compacta el interior solo en pantallas
   cortas; en monitores altos no cambia nada (frame "Carta · Detalle abierto"). */
@media (min-width: 1024px) and (max-height: 820px) {
  .dlg-cuerpo {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding-top: 0;
  }

  .dlg-cantidad {
    margin-top: 36px;
  }

  .dlg-btn {
    margin-top: 44px;
  }
}
</style>
