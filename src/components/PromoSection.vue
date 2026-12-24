<template>
  <section id="universo" class="bg-[#12396E] text-[#FFF9EE]">
    <div class="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:px-16 lg:py-0">
      <div class="relative lg:flex lg:h-[495px] lg:items-center">
        <div class="max-w-[720px] lg:py-0">
          <p class="text-[11px] font-bold uppercase tracking-wide text-[#F28CB3]">
            UNA NUEVA TENTACIÓN EN VAINILLA
          </p>

          <h2 class="mt-7 text-[38px] font-black leading-[1.1] sm:text-[48px] lg:text-[58px]">
            ALGO NUEVO<br />LLEGÓ PARA QUEDARSE.
          </h2>

          <p class="mt-9 text-[15px] leading-relaxed">
            Nuevos sabores, nuevas mezclas y una excusa más para disfrutar.<br />
            Porque siempre hay lugar para descubrir algo rico.
          </p>

          <router-link
            to="/tragos"
            class="mt-9 inline-block rounded-full bg-[#F28CB3] px-7 py-3.5 text-[12px] font-bold text-[#12396E] transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Conocé la novedad ↗
          </router-link>
        </div>

        <img
          src="/fotos/baileys-oreo.webp"
          alt="Baileys Oreo"
          class="mt-10 h-[260px] w-full rounded-[24px] object-cover lg:absolute lg:right-[5.3%] lg:mt-0 lg:h-[382px] lg:w-[460px]"
        />
      </div>
    </div>
  </section>
</template>
