<script setup>
import { computed, ref } from 'vue'

const files = [
  '1TbZoOMneAWamW_O1FklNTjbSl4hqf7da',
  '1FB8UnA-f6DM0v3pj3RzZZRkUuPqC4Z-Q',
  '1jyHb0Rn19q7P6Evh1YGJEzPWyAOzvD3w',
  '17gd022d44PX66W26BF_2tTa0KbiYF7nI',
  '1O7Jj4wGPvf7liGuIW3yrkgLZaH5NbcIS',
  '16nbtZ24ZHGIe3kg1iIuZXPyyb4xhPEKo',
  '1er_FCP_FqNdUQiprCU1AdNIAevUA0p5W',
  '1fHrm5pSlkVwugrKOaelLDO7eVc_uh8be',
  '1kkp691OJt58LEcRabHONwvpK6h0xs4O7',
  '1ZkeXp1caBhi5VhMomQEdcUmctkvoYrSD',
  '1W9_Xjr9ymeSaBQgobMxufNgrvLanFopO',
  '1dCCguJpULOL4cMQuYBlsPIPZp_Ed7sJM',
]

const reels = files.map((id, index) => ({
  id,
  number: String(index + 1).padStart(2, '0'),
  preview: `https://drive.google.com/thumbnail?id=${id}&sz=w900`,
  embed: `https://drive.google.com/file/d/${id}/preview`,
}))

const track = ref(null)
const activeIndex = ref(0)
const playingVideo = ref(null)
const failedPreviews = ref({})
const canGoBack = computed(() => activeIndex.value > 0)
const canGoForward = computed(() => activeIndex.value < reels.length - 1)

function goTo(index) {
  const target = Math.max(0, Math.min(index, reels.length - 1))
  const card = track.value?.children[target]
  if (!card) return
  activeIndex.value = target
  card.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    block: 'nearest',
    inline: 'start',
  })
}

function updateActiveIndex() {
  if (!track.value) return
  const trackLeft = track.value.getBoundingClientRect().left
  const cards = [...track.value.children]
  const visibleIndex = cards.findIndex((card) => card.getBoundingClientRect().right > trackLeft + 16)
  if (visibleIndex >= 0) activeIndex.value = visibleIndex
}

function markPreviewFailed(id) {
  failedPreviews.value = { ...failedPreviews.value, [id]: true }
}
</script>

<template>
  <section id="reels" class="section reels-section overflow-hidden bg-cream">
    <div class="container-site">
      <div class="mb-[28px] flex items-end justify-between gap-5" v-reveal>
        <div>
          <div class="mb-[10px] text-[11px] font-extrabold uppercase tracking-[.15em] text-forest-mid">
            Agro Innova stories
          </div>
          <h2 class="mb-2 text-[clamp(30px,4vw,42px)] text-forest">Reels</h2>
          <p class="m-0 text-[15px] text-muted">Real life impact stories from smallholder farmers.</p>
        </div>

        <div class="flex shrink-0 gap-2 pb-1">
          <button
            type="button"
            class="reels-arrow"
            aria-label="Previous reels"
            :disabled="!canGoBack"
            @click="goTo(activeIndex - 1)"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            class="reels-arrow"
            aria-label="Next reels"
            :disabled="!canGoForward"
            @click="goTo(activeIndex + 1)"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <div
        ref="track"
        class="reels-track"
        aria-label="Farmer impact videos"
        @scroll.passive="updateActiveIndex"
      >
        <article v-for="reel in reels" :key="reel.id" v-reveal class="reel-card">
          <iframe
            v-if="playingVideo === reel.id"
            class="reel-frame"
            :src="reel.embed"
            :title="`Agro Innova farmer impact reel ${reel.number}`"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowfullscreen
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
          />
          <button
            v-else
            type="button"
            class="reel-poster"
            :aria-label="`Play Agro Innova reel ${reel.number}`"
            @click="playingVideo = reel.id"
          >
            <img
              v-if="!failedPreviews[reel.id]"
              class="reel-poster-image"
              :src="reel.preview"
              :alt="`Preview of Agro Innova farmer impact reel ${reel.number}`"
              loading="lazy"
              @error="markPreviewFailed(reel.id)"
            />
            <span class="reel-poster-fallback" aria-hidden="true"></span>
            <span class="reel-top-label">AGRO INNOVA</span>
            <span class="reel-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5.8c0-.8.9-1.3 1.6-.9l9.1 5.2a1 1 0 0 1 0 1.8l-9.1 5.2a1 1 0 0 1-1.6-.9V5.8Z" />
              </svg>
            </span>
            <span class="reel-caption">Play reel</span>
            <span class="reel-number">{{ reel.number }} / 12</span>
          </button>
        </article>
      </div>

      <div class="reels-progress" aria-hidden="true">
        <span :style="{ transform: `scaleX(${(activeIndex + 1) / reels.length})` }"></span>
      </div>
    </div>
  </section>
</template>
