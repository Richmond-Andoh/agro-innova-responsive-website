<script setup>
import { MotionConfig } from 'motion-v'
import TheTopBar from './components/TheTopBar.vue'
import TheHeader from './components/TheHeader.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import StatsBar from './components/StatsBar.vue'
import ServicesSection from './components/ServicesSection.vue'
import ProcessingSection from './components/ProcessingSection.vue'
import TechnologySection from './components/TechnologySection.vue'
import FinanceSection from './components/FinanceSection.vue'
import ImpactSection from './components/ImpactSection.vue'
import ReelsSection from './components/ReelsSection.vue'
import PartnersSection from './components/PartnersSection.vue'
import CtaSection from './components/CtaSection.vue'
import TheFooter from './components/TheFooter.vue'
</script>

<template>
  <MotionConfig reduced-motion="user">
    <TheTopBar />
    <TheHeader />
    <main>
      <HeroSection />
      <AboutSection />
      <StatsBar />
      <ServicesSection />
      <ProcessingSection />
      <TechnologySection />
      <FinanceSection />
      <ImpactSection />
      <ReelsSection />
      <PartnersSection />
      <CtaSection />
    </main>
    <TheFooter />
  </MotionConfig>
</template>
