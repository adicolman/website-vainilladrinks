<script setup>
import { computed, ref, watch, onBeforeUnmount, nextTick } from 'vue'
import QtyStepper from './QtyStepper.vue'
import { ui } from '../stores/ui'
import { useCarrito } from '../stores/cart'
import { tragos } from '../data/tragos'
import { WHATSAPP_NUMBER } from '../config'
import { armarMensaje, armarUrlWhatsApp } from '../utils/whatsapp'

const carrito = useCarrito()
const cerrarBtn = ref(null)

// El store guarda solo id/nombre/cantidad; foto y precio se resuelven
// del catálogo. Un id desconocido (localStorage viejo) se muestra sin foto.
const items = computed(() =>
  carrito.items.map((i) => {
    const trago = tragos.find((t) => t.id === i.id)
    return { ...i, foto: trago?.foto ?? '', precio: trago?.precio ?? '' }
  })
)

// Contador de la maqueta ("2 tragos seleccionados"): cuenta tragos (filas),
// no unidades. El singular es la forma mínima del plural verbatim.
const resumen = computed(() => {
  const n = carrito.items.length
  return n === 1 ? '1 trago seleccionado' : `${n} tragos seleccionados`
})

// CTA deshabilitado sin número configurado o sin ítems que consultar:
// nunca un enlace roto (Review Focus #3).
const url = computed(() =>
  carrito.items.length === 0
    ? null
    : armarUrlWhatsApp(WHATSAPP_NUMBER, armarMensaje(carrito.items))
)
const deshabilitado = computed(() => url.value === null)

watch(
  () => ui.drawerAbierto,
  async (abierto) => {
    if (abierto) {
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
  ui.drawerAbierto = false
}

function cambiar(id, cantidad) {
  carrito.setCantidad(id, cantidad)
}

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', alPulsarTecla)
})
</script>

<template>
  <div v-if="ui.drawerAbierto" data-test="cart-drawer" class="fixed inset-0 z-50">
    <div
      data-test="fondo"
      class="absolute inset-0 bg-[#12396E]/40"
      aria-hidden="true"
      @click="cerrar"
    ></div>

    <!-- Móvil: bottom-sheet · Escritorio: panel derecho bajo el header (frames QsOfj / SzYS0) -->
    <aside
      role="dialog"
      aria-modal="true"
      aria-label="Tu pedido"
      class="absolute inset-x-0 bottom-0 flex h-[630px] max-h-[82vh] flex-col rounded-t-[28px] bg-[#FFF9EE] shadow-[0_-12px_40px_rgba(18,57,110,0.16)] lg:bottom-0 lg:left-auto lg:right-0 lg:top-[104px] lg:h-auto lg:max-h-none lg:w-[500px] lg:rounded-none lg:rounded-tl-[28px] lg:shadow-[-16px_0_48px_rgba(18,57,110,0.16)]"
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
        aria-label="Cerrar el pedido"
        class="absolute right-4 top-6 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#F0EDDF] text-[22px] font-medium text-[#12396E] transition hover:bg-[#E3DDCE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12396E] lg:right-[28px] lg:top-[30px] lg:h-10 lg:w-10 lg:text-[23px]"
        @click="cerrar"
      >
        ×
      </button>

      <!-- Encabezado -->
      <div
        class="cart-head relative px-5 pt-9 lg:border-b lg:border-[#E3DDCE] lg:px-8 lg:pb-5 lg:pt-[38px]"
      >
        <h2 class="text-[24px] font-extrabold leading-tight text-[#12396E] lg:text-[30px]">
          Tu pedido
        </h2>
        <p class="mt-[3px] text-[12px] text-[#546B85] lg:mt-1.5 lg:text-[13px]">
          {{ resumen }}
        </p>
      </div>

      <!-- Ítems -->
      <ul class="flex-1 overflow-y-auto px-5 lg:px-8">
        <li
          v-for="item in items"
          :key="item.id"
          class="cart-fila flex items-start gap-[14px] border-b border-[#E3DDCE] pb-[7px] pt-5 last-of-type:border-b-0 lg:items-center lg:gap-5 lg:pb-5 lg:pt-[34px]"
        >
          <img
            v-if="item.foto"
            :src="item.foto"
            :alt="item.nombre"
            class="cart-foto h-[74px] w-[74px] shrink-0 rounded-[16px] object-cover lg:h-[118px] lg:w-[118px] lg:rounded-[20px]"
          />
          <div class="flex-1">
            <p class="mt-[2px] text-[15px] font-extrabold leading-tight text-[#12396E] lg:mt-0 lg:text-[19px]">
              {{ item.nombre }}
            </p>
            <p v-if="item.precio" class="mt-1 text-[11px] text-[#546B85] lg:text-[13px]">
              {{ item.precio }} · ilustrativo
            </p>
            <div class="mt-2 flex items-center lg:mt-4">
              <QtyStepper
                :cantidad="item.cantidad"
                @update:cantidad="cambiar(item.id, $event)"
              />
              <!-- Móvil: pill a la derecha · Escritorio: texto al lado del stepper (SzYS0) -->
              <button
                type="button"
                data-test="quitar"
                class="ml-auto mr-5 flex h-11 items-center rounded-full bg-[#F0EDDF] px-5 text-[12px] font-bold text-[#12396E] transition hover:bg-[#E3DDCE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12396E] lg:ml-[30px] lg:mr-0 lg:h-auto lg:bg-transparent lg:px-0 lg:font-semibold lg:hover:bg-transparent lg:hover:opacity-70"
                @click="carrito.quitar(item.id)"
              >
                Quitar
              </button>
            </div>
          </div>
        </li>

        <!-- Aviso superior: después de los ítems (discrepancia #3) -->
        <p class="mt-4 text-[11px] leading-relaxed text-[#546B85] lg:hidden">
          No es una compra confirmada. Te respondemos por WhatsApp para coordinar tu pedido.
        </p>
        <p class="hidden text-[12px] leading-relaxed text-[#546B85] lg:mt-7 lg:block">
          Revisá los tragos y las cantidades que elegiste. Cuando esté todo listo, envianos
          tu consulta por WhatsApp y coordinamos los detalles.
        </p>
      </ul>

      <!-- CTA + aviso inferior -->
      <div class="cart-pie px-5 pb-7 lg:border-t lg:border-[#E3DDCE] lg:px-8 lg:pb-[68px] lg:pt-4">
        <a
          data-test="cta-whatsapp"
          :href="url ?? undefined"
          :aria-disabled="deshabilitado ? 'true' : undefined"
          class="flex h-[52px] w-full items-center justify-center rounded-full text-[13px] font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12396E] lg:h-[58px] lg:text-[14px]"
          :class="
            deshabilitado
              ? 'cursor-not-allowed bg-[#12396E]/35 text-white/80'
              : 'bg-[#12396E] text-white hover:bg-[#0d2c58]'
          "
        >
          Consultar por WhatsApp
        </a>

        <p class="mt-4 text-center text-[11px] leading-relaxed text-[#546B85] lg:hidden">
          Revisá los tragos y las cantidades que elegiste. Cuando esté todo listo, envianos
          tu consulta por WhatsApp y coordinamos los detalles.
        </p>
        <p class="hidden text-[12px] leading-relaxed text-[#546B85] lg:mt-3 lg:block">
          No es una compra confirmada. Te respondemos por WhatsApp para coordinar tu pedido.
        </p>
      </div>
    </aside>
  </div>
</template>

<style scoped>
/* Pantallas bajas (portátiles 1366×768 → ~670 px de alto útil con las barras
   del navegador): el drawer de escritorio ancla top:104px → bottom:0 y el
   encabezado fijo + el pie generoso dejaban a la lista con menos de 1,5 filas,
   rebanadas justo contra el CTA (se veía como si el botón encimara el ítem).
   En escritorio con pantalla corta se compacta el panel para que entren
   ~2,5 filas completas; en monitores altos no cambia nada (frame SzYS0). */
@media (min-width: 1024px) and (max-height: 820px) {
  .cart-head {
    padding-top: 26px;
    padding-bottom: 14px;
  }

  .cart-fila {
    padding-top: 18px;
    padding-bottom: 14px;
  }

  .cart-foto {
    height: 84px;
    width: 84px;
    border-radius: 16px;
  }

  .cart-pie {
    padding-top: 14px;
    padding-bottom: 26px;
  }
}
</style>
