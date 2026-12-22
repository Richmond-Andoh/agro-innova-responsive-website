<script setup>
const checklist = [
  'Farmer-centred financing',
  'Technical production support',
  'Processing and value addition',
  'Digital farm management',
]
</script>

<template>
  <section id="about" class="section">
    <div
      class="container-site grid grid-cols-2 items-center gap-[68px] to900:gap-[35px] to680:grid-cols-1 to680:gap-[35px]"
    >
      <div class="relative" v-reveal>
        <img
          class="motion-image premium-image h-[470px] w-full rounded-card object-cover to680:h-[330px]"
          src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=1100&q=85"
          alt="Healthy poultry flock in a well-managed poultry house"
        />
        <div
          class="about-image-tag absolute bottom-[25px] right-[-18px] rounded-2xl bg-gold px-[23px] py-[19px] font-display font-extrabold text-forest shadow-soft to680:bottom-[12px] to680:right-[10px]"
        >
          Established 2017<br /><small>Accra, Ghana</small>
        </div>
      </div>

      <div v-reveal="{ delay: 140 }">
        <div class="mb-[13px] text-[11px] font-extrabold uppercase tracking-[.15em] text-forest-mid">
          Who we are
        </div>
        <h2 class="max-w-[700px] text-[clamp(30px,4vw,46px)] text-forest">
          An integrated partner for the agricultural value chain.
        </h2>
        <p class="text-muted">
          Agro Innova Limited is a technology-enabled agribusiness company working to remove
          barriers that hold smallholder farmers back. We combine input financing, production
          support, aggregation, processing and market access to make agriculture more productive and
          commercially viable.
        </p>
        <p class="text-muted">
          Our work is rooted in poultry, with growing operations in maize and soybean production. We
          partner with farmers from the beginning of a production cycle through harvest and market
          delivery.
        </p>

        <div class="mb-[30px] mt-[25px] grid grid-cols-2 gap-3 to680:grid-cols-1">
          <div
            v-for="item in checklist"
            :key="item"
            class="flex items-start gap-[9px] text-[13px] font-bold"
          >
            <b class="text-forest-mid">✓</b>{{ item }}
          </div>
        </div>

        <a class="btn btn-primary" href="#contact">Connect with Agro Innova ↗</a>
      </div>
    </div>
  </section>
</template>
