<script setup>
const steps = [
  {
    number: '01',
    title: 'Farmer coordination',
    text: 'Production support and harvest planning across our farmer network.',
  },
  {
    number: '02',
    title: 'Hygienic processing',
    text: 'Internal processing and packaging to serve commercial and household customers.',
  },
  {
    number: '03',
    title: 'Market distribution',
    text: 'Supply to grocery retailers, restaurants, butcheries, schools and local cold stores.',
  },
]
</script>

<template>
  <section class="section">
    <div
      class="container-site grid grid-cols-2 items-center gap-[58px] to900:gap-[35px] to680:grid-cols-1 to680:gap-[35px]"
    >
      <div>
        <div v-reveal>
          <div
            class="mb-[13px] text-[11px] font-extrabold uppercase tracking-[.15em] text-forest-mid"
          >
            Poultry processing
          </div>
          <h2 class="max-w-[700px] text-[clamp(30px,4vw,46px)] text-forest">
            From the farm to the customer—with care at every step.
          </h2>
          <p class="max-w-[680px] text-[15px] text-muted">
            Agro Innova coordinates the collection of mature broilers, processing, packaging and
            distribution of freshly processed Ghanaian chicken to a growing customer base.
          </p>
        </div>

        <div class="mt-[27px] grid gap-[18px]">
          <div
            v-for="(step, index) in steps"
            :key="step.number"
            v-reveal="{ delay: 200 + index * 90 }"
            class="process-step flex gap-[15px]"
          >
            <span
              class="grid h-[38px] flex-[0_0_38px] place-items-center rounded-full bg-[#edf3e8] font-extrabold text-forest"
              >{{ step.number }}</span
            >
            <div>
              <h3 class="mb-[5px] text-[16px] text-forest">{{ step.title }}</h3>
              <p class="mb-0 text-[13px] text-muted">{{ step.text }}</p>
            </div>
          </div>
        </div>
      </div>

      <img
        v-reveal="{ delay: 120 }"
        class="motion-image premium-image h-[470px] w-full rounded-card object-cover to680:h-[330px]"
        src="https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=1100&q=85"
        alt="Fresh poultry product prepared for food distribution"
      />
    </div>
  </section>
</template>
