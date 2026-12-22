<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  value: { type: String, required: true },
  duration: { type: Number, default: 1700 },
  delay: { type: Number, default: 0 },
  showProgress: { type: Boolean, default: false },
  progressPosition: { type: String, default: 'bottom' },
})

const root = ref(null)
let raf = null
let timer = null
let observer = null

const reduced =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const match = String(props.value).match(/^([0-9][0-9,]*)(.*)$/)
const target = match ? parseInt(match[1].replace(/,/g, ''), 10) : null
const suffix = match ? match[2] : ''

const format = (n) => (target === null ? props.value : n.toLocaleString('en-US') + suffix)

const display = ref(target === null || reduced ? props.value : format(0))
const progress = ref(target === null || reduced ? 1 : 0)

function animate() {
  if (target === null) return
  const start = performance.now()
  const step = (now) => {
    const t = Math.min(1, (now - start) / props.duration)
    const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
    display.value = format(Math.round(target * eased))
    progress.value = eased
    if (t < 1) {
      raf = requestAnimationFrame(step)
    } else {
      display.value = format(target)
    }
  }
  raf = requestAnimationFrame(step)
}

onMounted(() => {
  if (target === null || reduced) return
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          observer.disconnect()
          timer = setTimeout(animate, props.delay)
        }
      }
    },
    { threshold: 0.4 },
  )
  observer.observe(root.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  clearTimeout(timer)
  if (raf) cancelAnimationFrame(raf)
})
</script>

<template>
  <span ref="root" class="count-up">
    <span
      v-if="showProgress && progressPosition === 'top'"
      class="count-up-track"
      aria-hidden="true"
    >
      <span class="count-up-progress" :style="{ transform: `scaleX(${progress})` }" />
    </span>
    <span>{{ display }}</span>
    <span v-if="showProgress && progressPosition !== 'top'" class="count-up-track" aria-hidden="true">
      <span class="count-up-progress" :style="{ transform: `scaleX(${progress})` }" />
    </span>
  </span>
</template>
