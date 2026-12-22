<script setup>
import { computed } from 'vue'
import { motion } from 'motion-v'
import { heroVariants, revealTransition } from '../animations/variants.js'

const props = defineProps({
  as: { type: String, default: 'div' },
  delay: { type: Number, default: 0 },
  initial: { type: Boolean, default: true },
})

const tag = computed(() => motion[props.as] || motion.div)
const reducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
</script>

<template>
  <component
    :is="tag"
    :initial="initial && !reducedMotion ? heroVariants.hidden : false"
    :animate="heroVariants.visible"
    :transition="reducedMotion ? { duration: 0 } : revealTransition(delay)"
  >
    <slot />
  </component>
</template>
