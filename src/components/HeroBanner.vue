<template>
  <section id="inicio" class="relative overflow-hidden bg-[#FFF9EE]">
    <!-- Foto: mitad derecha en escritorio -->
    <div class="absolute inset-y-0 right-0 hidden w-1/2 lg:block">
      <img src="/fotos/hero.jpg" alt="" class="h-full w-full object-cover" />
    </div>
    <!-- Fusión crema → foto -->
    <div
      class="pointer-events-none absolute inset-y-0 left-[41.7%] hidden w-[18.1%] bg-gradient-to-r from-[#FFF9EE] to-transparent lg:block"
      aria-hidden="true"
    ></div>

    <div class="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16">
      <div class="py-12 lg:flex lg:h-[650px] lg:items-center lg:py-0">
        <div class="max-w-[640px]">
          <p class="text-[12px] font-bold uppercase tracking-wide text-[#12396E]">
            HECHOS PARA DISFRUTAR. HECHOS PARA VOS.
          </p>

          <h1 class="mt-6 text-[52px] font-black leading-[1.02] text-[#12396E] sm:text-[72px] lg:text-[96px]">
            UN SORBO.<br />OTRA ONDA.
          </h1>

          <p class="mt-10 text-[15px] leading-relaxed text-[#12396E] lg:text-[16px]">
            Tragos que sorprenden, sabores que se quedan.<br />
            Elegí el tuyo y poné el resto del mundo en pausa.
          </p>

          <a
            href="#carta"
            class="mt-9 inline-block rounded-full bg-[#12396E] px-8 py-3.5 text-[13px] font-bold text-white transition hover:bg-[#0d2c58] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12396E]"
          >
            Explorar la carta <span class="ml-2">↓</span>
          </a>

          <p class="mt-8 text-[11px] font-bold text-[#12396E]">
            Fruta de verdad&nbsp; / &nbsp;Mezclas con personalidad
          </p>

          <!-- Insignia (escritorio: flotante sobre la foto) -->
          <div
            class="mt-8 flex h-[132px] w-[180px] items-center justify-center rounded-[50%] bg-[#12396E] text-center text-[20px] font-extrabold leading-tight text-white lg:absolute lg:left-[81.25%] lg:top-[66.8%] lg:mt-0"
          >
            <span>100%<br />BUENA ONDA</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Foto en móvil: bloque debajo del texto -->
    <img src="/fotos/hero.jpg" alt="" class="h-[280px] w-full object-cover lg:hidden" />
  </section>
</template>
