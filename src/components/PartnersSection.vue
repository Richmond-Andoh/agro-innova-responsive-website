<script setup>
const partners = [
  'GIZ',
  'MEST Africa',
  'Kosmos Innovation Center',
  'Mastercard Foundation',
  'USAID',
  'CrossBoundary',
  'AV Ventures',
  'ComCashew',
  'FNB',
  'GNAPF',
  'Melcom Ghana',
  'Jobberman',
]
</script>

<template>
  <section class="section partners-section bg-cream">
    <div class="container-site">
      <div class="partners-heading" v-reveal>
        <div>
          <div class="mb-[13px] text-[11px] font-extrabold uppercase tracking-[.15em] text-forest-mid">
            Working together
          </div>
          <h2 class="mb-0 max-w-[650px] text-[clamp(30px,4vw,46px)] text-forest">
            Partnerships that move agriculture forward.
          </h2>
        </div>
        <p class="mb-1 max-w-[430px] text-[15px] text-muted">
          We value collaboration across the agricultural, financial, development and innovation
          ecosystems.
        </p>
      </div>

      <div class="partners-grid" role="list" aria-label="Agro Innova partners">
        <div
          v-for="(partner, index) in partners"
          :key="partner"
          v-reveal="{ delay: index * 55 }"
          class="partner-card"
          role="listitem"
        >
          <span class="partner-wordmark">{{ partner }}</span>
          <span class="partner-accent" aria-hidden="true"></span>
        </div>
      </div>
    </div>
  </section>
</template>
