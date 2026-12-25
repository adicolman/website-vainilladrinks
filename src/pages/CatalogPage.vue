<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { tragos, categorias } from '../data/tragos'
import { filtrarPorCategoria, paginar, totalPaginas } from '../utils/catalogo'
import FilterChips from '../components/FilterChips.vue'
import Pagination from '../components/Pagination.vue'
import EmptyState from '../components/EmptyState.vue'
import DrinkCard from '../components/DrinkCard.vue'
import { ui } from '../stores/ui'

const route = useRoute()
const router = useRouter()

const POR_PAGINA = 6
const pagina = ref(1)

/** Slug del chip tal como viaja en el query string ('clasicos', 'sin-alcohol'). */
function slug(categoria) {
  return String(categoria)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, '-')
}

const categoria = computed(() =>
  typeof route.query.categoria === 'string' && route.query.categoria
    ? route.query.categoria
    : 'Todos'
)

const filtrados = computed(() => filtrarPorCategoria(tragos, categoria.value))
const total = computed(() => totalPaginas(filtrados.value.length, POR_PAGINA))
const visibles = computed(() => paginar(filtrados.value, pagina.value, POR_PAGINA))
const sinResultados = computed(() => filtrados.value.length === 0)

// Review Focus #1: cambiar de filtro siempre vuelve a la página 1, y si la
// página actual queda fuera de rango también (evita la grilla en blanco).
watch(categoria, () => {
  pagina.value = 1
})
watch(total, (t) => {
  if (pagina.value > t) pagina.value = 1
})

function seleccionar(categoriaElegida) {
  const query = categoriaElegida === 'Todos' ? {} : { categoria: slug(categoriaElegida) }
  router.push({ path: '/tragos', query })
}

function limpiar() {
  router.push({ path: '/tragos' })
}

function cambiarPagina(p) {
  if (p >= 1 && p <= total.value) pagina.value = p
}
</script>

<template>
  <section class="bg-white">
    <div class="mx-auto max-w-[1440px] px-6 py-14 sm:px-8 lg:px-16 lg:py-20">
      <div>
        <p class="text-[10px] font-bold uppercase tracking-wide text-[#12396E] lg:text-[11px]">
          LA CARTA
        </p>
        <!-- Móvil: título y párrafo apilados. Escritorio: párrafo a la altura del título. -->
        <div class="mt-5 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <h1 class="text-[27px] font-extrabold leading-tight text-[#12396E] lg:text-[54px]">
            ¿Cuál es tu mood hoy?
          </h1>
          <p class="max-w-[340px] text-[11px] leading-relaxed text-[#12396E] lg:text-[15px] lg:text-right">
            Frutales, cremosos, clásicos o sin alcohol.<br />
            Hay un Vainilla para cada plan.
          </p>
        </div>
      </div>

      <div class="mt-10">
        <FilterChips :categorias="categorias" :activa="categoria" @seleccionar="seleccionar" />
      </div>

      <p class="mt-9 text-[10px] text-[#12396E] lg:text-[12px]">
        {{ filtrados.length }} tragos para descubrir
      </p>

      <template v-if="sinResultados">
        <EmptyState @limpiar="limpiar" />
      </template>

      <template v-else>
        <div class="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6">
          <DrinkCard
            v-for="trago in visibles"
            :key="trago.id"
            :trago="trago"
            variante="carta"
            @select="ui.detalle = $event"
          />
        </div>

        <div class="mt-14 pb-6">
          <Pagination :pagina="pagina" :total-paginas="total" @cambiar="cambiarPagina" />
        </div>
      </template>
    </div>
  </section>
</template>
