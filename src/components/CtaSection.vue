<template>
  <section
    id="contact"
    class="premium-cta bg-[linear-gradient(110deg,#123b2b,#245c3e)] py-[70px] text-white"
  >
    <div
      class="container-site flex items-center justify-between gap-[30px] to680:flex-col to680:items-start"
    >
      <div v-reveal>
        <div class="eyebrow">Let's grow together</div>
        <h2 class="max-w-[650px] text-[clamp(28px,4vw,42px)]">
          Partner with us to build stronger agricultural value chains.
        </h2>
        <p class="m-0 text-[#dce8df]">
          Connect with Agro Innova to explore farmer programmes, market partnerships and investment
          opportunities.
        </p>
      </div>
      <a
        v-reveal="{ delay: 150 }"
        class="btn btn-light"
        href="https://www.agroinnovagh.com"
        target="_blank"
        rel="noopener"
        >Visit our website ↗</a
      >
    </div>
  </section>
</template>
