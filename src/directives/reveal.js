import { animate } from 'motion-v'
import { revealVariants, revealTransition } from '../animations/variants.js'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function resolveDelay(binding) {
  const v = binding.value
  if (typeof v === 'number') return v
  if (v && typeof v === 'object' && typeof v.delay === 'number') return v.delay
  return 0
}

export const vReveal = {
  mounted(el, binding) {
    if (prefersReducedMotion()) return

    const delay = resolveDelay(binding) / 1000
    let controls
    let visible = false
    el.style.opacity = String(revealVariants.hidden.opacity)
    el.style.transform = `translateY(${revealVariants.hidden.y}px)`

    const play = (nextVisible) => {
      if (visible === nextVisible) return
      visible = nextVisible
      controls?.stop()
      el.classList.toggle('is-visible', nextVisible)
      controls = animate(
        el,
        nextVisible
          ? { ...revealVariants.visible, scale: el.matches('.motion-image:hover') ? 1.025 : 1 }
          : { ...revealVariants.hidden, scale: 1 },
        revealTransition(nextVisible ? delay : 0),
      )
    }

    const onImageHover = (scale) => {
      if (!visible || !el.classList.contains('motion-image')) return
      controls?.stop()
      controls = animate(el, { ...revealVariants.visible, scale }, { duration: 0.42, ease: [0.22, 1, 0.36, 1] })
    }
    const onPointerEnter = () => onImageHover(1.025)
    const onPointerLeave = () => onImageHover(1)
    const viewportInset = Math.round(window.innerHeight * 0.12)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          play(entry.isIntersecting)
        }
      },
      {
        threshold: 0,
        // Reveal while the element crosses the central 76% of the viewport,
        // then fade it out as it leaves that area in either direction.
        rootMargin: `-${viewportInset}px 0px -${viewportInset}px 0px`,
      },
    )
    observer.observe(el)
    el.addEventListener('pointerenter', onPointerEnter)
    el.addEventListener('pointerleave', onPointerLeave)
    el._revealObserver = observer
    el._revealAnimation = () => controls?.stop()
    el._revealHoverCleanup = () => {
      el.removeEventListener('pointerenter', onPointerEnter)
      el.removeEventListener('pointerleave', onPointerLeave)
    }
  },
  unmounted(el) {
    el._revealObserver?.disconnect()
    el._revealAnimation?.()
    el._revealHoverCleanup?.()
  },
}
