'use client'

import { motion, useReducedMotion } from 'motion/react'
import type { ElementType, ReactNode } from 'react'
import { heroVariants, revealTransition } from '@/lib/motion'

type MotionItemProps = {
  as?: 'div' | 'span' | 'p' | 'a'
  delay?: number
  initial?: boolean
  className?: string
  href?: string
  children?: ReactNode
}

const motionTags = {
  div: motion.div,
  span: motion.span,
  p: motion.p,
  a: motion.a,
}

export default function MotionItem({
  as = 'div',
  delay = 0,
  initial = true,
  className,
  href,
  children,
}: MotionItemProps) {
  const reduceMotion = useReducedMotion()
  const Component = motionTags[as] as ElementType
  const shouldAnimateIn = initial && !reduceMotion

  return (
    <Component
      initial={shouldAnimateIn ? heroVariants.hidden : false}
      animate={heroVariants.visible}
      transition={reduceMotion ? { duration: 0 } : revealTransition(delay)}
      className={className}
      href={href}
    >
      {children}
    </Component>
  )
}
