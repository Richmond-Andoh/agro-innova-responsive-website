'use client'

import { animate, useReducedMotion, type AnimationPlaybackControls } from 'motion/react'
import { useEffect, useRef, type ReactNode } from 'react'
import { revealTransition, revealVariants } from '@/lib/motion'

type RevealTag = 'div' | 'article' | 'figure' | 'img' | 'a' | 'span'

type RevealProps = {
  as?: RevealTag
  delay?: number
  className?: string
  children?: ReactNode
  href?: string
  target?: string
  rel?: string
  src?: string
  alt?: string
  loading?: 'lazy' | 'eager'
  role?: string
  'aria-label'?: string
}

export default function Reveal({
  as = 'div',
  delay = 0,
  className,
  children,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (reduceMotion) {
      el.style.opacity = ''
      el.style.transform = ''
      return
    }

    const delaySeconds = delay / 1000
    let controls: AnimationPlaybackControls | undefined
    let visible = false

    el.style.opacity = String(revealVariants.hidden.opacity)
    el.style.transform = `translateY(${revealVariants.hidden.y}px)`

    const play = (nextVisible: boolean) => {
      if (visible === nextVisible) return
      visible = nextVisible
      controls?.stop()
      el.classList.toggle('is-visible', nextVisible)
      controls = animate(
        el,
        nextVisible
          ? {
              ...revealVariants.visible,
              scale: el.matches('.motion-image:hover') ? 1.025 : 1,
            }
          : { ...revealVariants.hidden, scale: 1 },
        revealTransition(nextVisible ? delaySeconds : 0),
      )
    }

    const onImageHover = (scale: number) => {
      if (!visible || !el.classList.contains('motion-image')) return
      controls?.stop()
      controls = animate(
        el,
        { ...revealVariants.visible, scale },
        { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
      )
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
        rootMargin: `-${viewportInset}px 0px -${viewportInset}px 0px`,
      },
    )

    observer.observe(el)
    el.addEventListener('pointerenter', onPointerEnter)
    el.addEventListener('pointerleave', onPointerLeave)

    return () => {
      observer.disconnect()
      controls?.stop()
      el.removeEventListener('pointerenter', onPointerEnter)
      el.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [delay, reduceMotion])

  const Tag = as as 'div'

  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement>} className={className} {...rest}>
      {children}
    </Tag>
  )
}
