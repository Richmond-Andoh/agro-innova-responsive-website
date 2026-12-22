export const motionEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

export const revealVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
}

export const heroVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
}

export function revealTransition(delay = 0) {
  return { duration: 0.72, delay, ease: motionEase }
}
