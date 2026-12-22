'use client'

import { useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

type CountUpProps = {
  value: string
  duration?: number
  delay?: number
  showProgress?: boolean
  progressPosition?: 'top' | 'bottom'
}

function parseValue(value: string) {
  const match = String(value).match(/^([0-9][0-9,]*)(.*)$/)
  if (!match) return { target: null as number | null, suffix: '' }
  return {
    target: parseInt(match[1].replace(/,/g, ''), 10),
    suffix: match[2],
  }
}

export default function CountUp({
  value,
  duration = 1700,
  delay = 0,
  showProgress = false,
  progressPosition = 'bottom',
}: CountUpProps) {
  const rootRef = useRef<HTMLSpanElement | null>(null)
  const reduceMotion = useReducedMotion()
  const { target, suffix } = parseValue(value)
  const format = (n: number) => (target === null ? value : n.toLocaleString('en-US') + suffix)

  const [display, setDisplay] = useState(() => (target === null ? value : format(0)))
  const [progress, setProgress] = useState(() => (target === null ? 1 : 0))

  useEffect(() => {
    if (target === null) return

    if (reduceMotion) {
      setDisplay(value)
      setProgress(1)
      return
    }

    setDisplay(format(0))
    setProgress(0)

    let raf = 0
    let timer: ReturnType<typeof setTimeout> | undefined

    const runAnimation = () => {
      const start = performance.now()
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration)
        const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
        setDisplay(format(Math.round(target * eased)))
        setProgress(eased)
        if (t < 1) {
          raf = requestAnimationFrame(step)
        } else {
          setDisplay(format(target))
        }
      }
      raf = requestAnimationFrame(step)
    }

    if (!('IntersectionObserver' in window)) {
      timer = setTimeout(runAnimation, delay)
      return () => clearTimeout(timer)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.disconnect()
            timer = setTimeout(runAnimation, delay)
          }
        }
      },
      { threshold: 0.4 },
    )

    if (rootRef.current) observer.observe(rootRef.current)

    return () => {
      observer.disconnect()
      clearTimeout(timer)
      if (raf) cancelAnimationFrame(raf)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration, delay, reduceMotion])

  return (
    <span ref={rootRef} className="count-up">
      {showProgress && progressPosition === 'top' && (
        <span className="count-up-track" aria-hidden="true">
          <span className="count-up-progress" style={{ transform: `scaleX(${progress})` }} />
        </span>
      )}
      <span>{display}</span>
      {showProgress && progressPosition !== 'top' && (
        <span className="count-up-track" aria-hidden="true">
          <span className="count-up-progress" style={{ transform: `scaleX(${progress})` }} />
        </span>
      )}
    </span>
  )
}
