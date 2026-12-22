<script setup>
import CountUp from './CountUp.vue'
import MotionItem from './MotionItem.vue'

const heroStats = [
  { value: '25,000+', label: 'Farmers supported' },
  { value: '11', label: 'Regions of Ghana' },
  { value: '70+', label: 'Team members' },
]
</script>

<template>
  <section
    id="home"
    class="hero-bg relative flex min-h-[650px] items-center overflow-hidden py-[94px] text-white to680:min-h-[620px] to680:py-[68px]"
  >
    <div class="container-site relative z-[1]">
      <div class="hero-copy max-w-[720px] pb-[115px] pt-[100px] to680:pb-[90px] to680:pt-[85px]">
        <MotionItem as="div" :delay="0.05" class="eyebrow hero-eyebrow-line">
          Integrated agribusiness · Ghana
        </MotionItem>
        <h1 class="mb-6 text-[clamp(42px,6vw,72px)]">
          <MotionItem as="span" :delay="0.16" class="block">Growing opportunity.</MotionItem>
          <MotionItem as="span" :delay="0.29" class="block text-gold">
            Transforming agriculture.
          </MotionItem>
        </h1>
        <MotionItem
          as="p"
          :delay="0.42"
          class="mb-8 max-w-[590px] text-[17px] text-[#e1eae3] to680:text-[15px]"
        >
          We connect agricultural financing, smallholder production, processing and structured
          markets through technology and practical partnerships—building stronger food systems for
          Ghana and West Africa.
        </MotionItem>
        <div class="flex flex-wrap gap-3">
          <MotionItem as="a" :delay="0.55" class="btn btn-light" href="#business">
            Explore our work&nbsp; ↗
          </MotionItem>
          <MotionItem
            as="a"
            :delay="0.66"
            class="btn border-[rgba(255,255,255,.55)] text-white"
            href="#contact"
          >
            Talk to our team
          </MotionItem>
        </div>
        <div class="hero-stats mt-[55px] flex flex-wrap gap-7 text-[12px] text-[#d4e1d7]">
          <MotionItem
            as="div"
            v-for="(stat, index) in heroStats"
            :key="stat.label"
            :delay="0.78 + index * 0.1"
            class="hero-stat"
          >
            <strong
              class="block font-display text-[21px] font-black leading-[normal] text-white"
              ><CountUp :value="stat.value" :delay="800 + index * 100"
            /></strong
            >{{ stat.label }}
          </MotionItem>
        </div>
      </div>

    </div>
  </section>
</template>
