<script setup>
import CountUp from './CountUp.vue'

const stats = [
  { value: '25,000+', label: 'Smallholder farmers supported' },
  { value: '11', label: 'Regions of operation' },
  { value: '68%', label: 'Women and youth among farmers reached' },
  { value: '30%+', label: 'Reported annual business growth' },
]

</script>

<template>
  <div class="stats-band bg-forest py-[60px] text-white">
    <div
      class="container-site grid grid-cols-4 gap-[22px] to900:grid-cols-2 to680:gap-x-3 to680:gap-y-[18px]"
    >
      <div
        v-for="(stat, index) in stats"
        :key="stat.label"
        v-reveal="{ delay: index * 90 }"
        class="border-r border-white/[.18] py-2 pr-5 last:border-r-0 to680:pr-2 to900:[&:nth-child(2)]:border-r-0"
      >
        <strong
          class="block font-display text-[clamp(27px,3vw,39px)] font-black leading-[normal] tracking-[-.05em] text-gold"
          ><CountUp :value="stat.value" :delay="index * 90"
        /></strong>
        <span class="text-[12px] text-[#d7e4da]">{{ stat.label }}</span>
      </div>
    </div>
  </div>
</template>
