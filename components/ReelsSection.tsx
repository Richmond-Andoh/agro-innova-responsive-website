'use client'

import { useRef, useState } from 'react'
import Reveal from './Reveal'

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

export default function ReelsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [playingVideo, setPlayingVideo] = useState<string | null>(null)
  const [failedPreviews, setFailedPreviews] = useState<Record<string, boolean>>({})

  const canGoBack = activeIndex > 0
  const canGoForward = activeIndex < reels.length - 1

  const goTo = (index: number) => {
    const target = Math.max(0, Math.min(index, reels.length - 1))
    const card = trackRef.current?.children[target] as HTMLElement | undefined
    if (!card) return
    setActiveIndex(target)
    card.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'start',
    })
  }

  const updateActiveIndex = () => {
    if (!trackRef.current) return
    const trackLeft = trackRef.current.getBoundingClientRect().left
    const cards = Array.from(trackRef.current.children) as HTMLElement[]
    const visibleIndex = cards.findIndex((card) => card.getBoundingClientRect().right > trackLeft + 16)
    if (visibleIndex >= 0) setActiveIndex(visibleIndex)
  }

  const markPreviewFailed = (id: string) => {
    setFailedPreviews((current) => ({ ...current, [id]: true }))
  }

  return (
    <section id="reels" className="section reels-section overflow-hidden bg-cream">
      <div className="container-site">
        <Reveal className="mb-[28px] flex items-end justify-between gap-5">
          <div>
            <div className="mb-[10px] text-[11px] font-extrabold uppercase tracking-[.15em] text-forest-mid">
              Agro Innova stories
            </div>
            <h2 className="mb-2 text-[clamp(30px,4vw,42px)] text-forest">Reels</h2>
            <p className="m-0 text-[15px] text-muted">
              Real life impact stories from smallholder farmers.
            </p>
          </div>

          <div className="flex shrink-0 gap-2 pb-1">
            <button
              type="button"
              className="reels-arrow"
              aria-label="Previous reels"
              disabled={!canGoBack}
              onClick={() => goTo(activeIndex - 1)}
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              className="reels-arrow"
              aria-label="Next reels"
              disabled={!canGoForward}
              onClick={() => goTo(activeIndex + 1)}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </Reveal>

        <div
          ref={trackRef}
          className="reels-track"
          aria-label="Farmer impact videos"
          onScroll={updateActiveIndex}
        >
          {reels.map((reel) => (
            <Reveal as="article" key={reel.id} className="reel-card">
              {playingVideo === reel.id ? (
                <iframe
                  className="reel-frame"
                  src={reel.embed}
                  title={`Agro Innova farmer impact reel ${reel.number}`}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              ) : (
                <button
                  type="button"
                  className="reel-poster"
                  aria-label={`Play Agro Innova reel ${reel.number}`}
                  onClick={() => setPlayingVideo(reel.id)}
                >
                  {!failedPreviews[reel.id] && (
                    <img
                      className="reel-poster-image"
                      src={reel.preview}
                      alt={`Preview of Agro Innova farmer impact reel ${reel.number}`}
                      loading="lazy"
                      onError={() => markPreviewFailed(reel.id)}
                    />
                  )}
                  <span className="reel-poster-fallback" aria-hidden="true"></span>
                  <span className="reel-top-label">AGRO INNOVA</span>
                  <span className="reel-play" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5.8c0-.8.9-1.3 1.6-.9l9.1 5.2a1 1 0 0 1 0 1.8l-9.1 5.2a1 1 0 0 1-1.6-.9V5.8Z" />
                    </svg>
                  </span>
                  <span className="reel-caption">Play reel</span>
                  <span className="reel-number">{reel.number} / 12</span>
                </button>
              )}
            </Reveal>
          ))}
        </div>

        <div className="reels-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${(activeIndex + 1) / reels.length})` }}></span>
        </div>
      </div>
    </section>
  )
}
