<script setup>
const year = new Date().getFullYear()

const exploreLinks = [
  { label: 'About Agro Innova', href: '#about' },
  { label: 'Our business', href: '#business' },
  { label: 'Digital innovation', href: '#technology' },
  { label: 'Our impact', href: '#impact' },
]
</script>

<template>
  <footer class="bg-forest-ink pb-[22px] pt-[55px] text-[#d9e3dc]">
    <div class="container-site">
      <div
        class="grid grid-cols-[1.3fr_1fr_1fr] gap-[50px] pb-10 to680:grid-cols-1 to680:gap-7"
      >
        <div v-reveal>
          <a class="mb-[18px] flex items-center" href="#home" aria-label="Agro Innova home">
            <img
              src="/agroinnova-logo-white.png"
              alt="Agro Innova Limited — Digitalizing Agriculture in Africa"
              width="1233"
              height="208"
              class="h-[clamp(26px,4vw,40px)] w-auto to680:h-[34px]"
            />
          </a>
          <p class="text-[12px] text-[#aebfb3]">
            Digitalizing agriculture and connecting farmers to opportunity through technology,
            integrated value chains and strategic partnerships.
          </p>
        </div>

        <div v-reveal="{ delay: 100 }">
          <h4 class="mb-[18px] text-[14px] tracking-normal text-white">Explore</h4>
          <div class="grid gap-[9px]">
            <a
              v-for="link in exploreLinks"
              :key="link.href"
              :href="link.href"
              class="footer-link text-[12px] text-[#aebfb3]"
              >{{ link.label }}</a
            >
          </div>
        </div>

        <div v-reveal="{ delay: 200 }">
          <h4 class="mb-[18px] text-[14px] tracking-normal text-white">Contact</h4>
          <div class="grid gap-[9px] text-[#aebfb3]">
            <a class="text-[12px] text-[#aebfb3]" href="https://www.agroinnovagh.com"
              >www.agroinnovagh.com</a
            >
            <span>No. 31 Ogbojo Koo Street</span>
            <span>Ogbojo, East Legon, Accra, Ghana</span>
          </div>
        </div>
      </div>

      <div
        v-reveal="{ delay: 300 }"
        class="flex flex-wrap justify-between gap-3 border-t border-white/[.13] pt-[18px] text-[11px] text-[#8fa398]"
      >
        <span>© {{ year }} Agro Innova Limited. All rights reserved.</span>
        <span>Digitalizing Agriculture, Connecting Farmers to Opportunity.</span>
      </div>
    </div>
  </footer>
</template>
