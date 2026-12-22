<script setup>
const steps = [
  {
    number: '1',
    title: 'Financing through inputs',
    text: 'Participating financial institutions provide production inputs to eligible farmers.',
  },
  {
    number: '2',
    title: 'Guidance and monitoring',
    text: 'Agro Innova supports and monitors production through the broiler cycle.',
  },
  {
    number: '3',
    title: 'Harvest and repayment',
    text: 'Agro Innova coordinates marketing and facilitates repayment under agreed terms, with insurance helping mitigate eligible risks.',
  },
]
</script>

<template>
  <section class="section">
    <div
      class="container-site grid grid-cols-2 items-center gap-[58px] to900:gap-[35px] to680:grid-cols-1 to680:gap-[35px]"
    >
      <figure
        v-reveal
        class="finance-image premium-image relative m-0 h-[470px] overflow-hidden rounded-card to680:h-[330px]"
      >
        <img
          class="h-full w-full object-cover"
          src="/access-finance-poultry.webp"
          alt="Smallholder farmers feeding chickens at their poultry farm"
          loading="lazy"
        />
      </figure>

      <div>
        <div v-reveal="{ delay: 100 }">
          <div
            class="mb-[13px] text-[11px] font-extrabold uppercase tracking-[.15em] text-forest-mid"
          >
            Access to finance
          </div>
          <h2 class="max-w-[700px] text-[clamp(30px,4vw,46px)] text-forest">
            AkokoSika: helping unlock finance for smallholder poultry farmers.
          </h2>
          <p class="max-w-[680px] text-[15px] text-muted">
            AkokoSika brings together Agro Innova, financial institutions and smallholder poultry
            farmers in a coordinated production and market arrangement.
          </p>
        </div>

        <div class="mt-[27px] grid gap-[18px]">
          <div
            v-for="(step, index) in steps"
            :key="step.number"
            v-reveal="{ delay: 220 + index * 90 }"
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
    </div>
  </section>
</template>
