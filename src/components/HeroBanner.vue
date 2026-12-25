<template>
  <section id="inicio" class="relative min-h-[80vh] overflow-hidden bg-[#FFF9EE]">
    <!-- Foto de fondo a pantalla completa (otra imagen en móvil) -->
    <picture>
      <source media="(min-width: 1024px)" srcset="/fotos/hero-navidad.webp" />
      <img
        src="/fotos/hero-navidad-movil.webp"
        alt=""
        class="absolute inset-0 h-full w-full object-cover object-center"
      />
    </picture>

    <div
      class="relative z-10 mx-auto max-w-[1440px] pl-4 pr-5 sm:pl-6 sm:pr-8 lg:mx-0 lg:max-w-none lg:pl-40 lg:pr-16"
    >
      <div class="pt-9 lg:flex lg:h-[80vh] lg:items-center lg:py-0">
        <div>
          <p class="text-[9px] font-bold uppercase tracking-wide text-[#12396E] lg:text-[12px]">
            HECHOS PARA DISFRUTAR. HECHOS PARA VOS.
          </p>

          <h1
            class="hero-titulo mt-6 text-[32px] font-black leading-[1.02] text-[#12396E] sm:text-[60px] lg:text-[80px]"
          >
            UN BRINDIS.<br />MIL MOMENTOS.
          </h1>

          <p
            class="mt-4 max-w-[520px] text-[14px] leading-relaxed text-[#12396E] lg:mt-10 lg:text-[16px]"
          >
            Tragos que sorprenden, sabores que se quedan y momentos que merecen un brindis.
            Estas fiestas, disfrutá a tu manera.
          </p>

          <a
            href="#carta"
            class="mt-5 inline-block rounded-full bg-[#12396E] px-8 py-3.5 text-[13px] font-bold text-white transition hover:bg-[#0d2c58] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12396E] lg:mt-9"
          >
            Explorar la carta <span class="ml-2">↓</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Pantallas bajas (portátiles 1366×768 → ~670 px de alto útil): el título de
   80px ocupa demasiado alto —37% del hero de 80vh— y se ve desproporcionado.
   En escritorio con pantalla corta baja a 60px; en monitores altos se mantiene
   el título de 80px. */
@media (min-width: 1024px) and (max-height: 820px) {
  .hero-titulo {
    font-size: 60px;
  }
}
</style>
