'use client'

import { MotionConfig } from 'framer-motion'
import type { ReactNode } from 'react'

interface MotionProviderProps {
  children: ReactNode
}

/** Ensures all Framer Motion animations honor the user's reduced-motion OS preference. */
export function MotionProvider({ children }: MotionProviderProps) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
