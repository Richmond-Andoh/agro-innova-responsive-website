<script setup>
const apps = [
  {
    pill: 'Poultry and livestock',
    title: 'AkokoTakra',
    text: 'A farm management app for recording stocking, feed, expenses, mortality and sales, with summary financial reporting to help farmers understand their business performance.',
  },
  {
    pill: 'Climate-smart crop farming',
    title: 'FBS Innova',
    text: 'A crop production app covering more than 20 crops and vegetables, with production calendars, local weather information, farm accounting and multilingual support.',
  },
]
</script>

<template>
  <section id="technology" class="section bg-[#f7f8f4]">
    <div class="container-site">
      <div v-reveal>
        <div
          class="mb-[13px] text-[11px] font-extrabold uppercase tracking-[.15em] text-forest-mid"
        >
          Digital innovation
        </div>
        <h2 class="max-w-[700px] text-[clamp(30px,4vw,46px)] text-forest">
          Putting practical farm intelligence in farmers’ hands.
        </h2>
        <p class="max-w-[680px] text-[15px] text-muted">
          Our digital tools help farmers record activities, understand farm performance and make
          better-informed production decisions.
        </p>
      </div>

      <div class="mt-[38px] grid grid-cols-2 gap-5 to680:grid-cols-1">
        <article
          v-for="(app, index) in apps"
          :key="app.title"
          v-reveal="{ delay: index * 120 }"
          class="app-card premium-app-card relative min-h-[270px] overflow-hidden rounded-card p-8 text-white"
          :class="
            index === 1
              ? 'bg-[linear-gradient(135deg,#6b7e2f,#34451e)]'
              : 'bg-[linear-gradient(135deg,#164b34,#0d2e21)]'
          "
        >
          <span
            class="mb-7 inline-block rounded-[50px] border border-white/30 px-[11px] py-[6px] text-[10px] uppercase tracking-[.12em]"
            >{{ app.pill }}</span
          >
          <h3 class="text-[25px]">{{ app.title }}</h3>
          <p class="max-w-[440px] text-[13px] text-[#e2eadd]">{{ app.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
