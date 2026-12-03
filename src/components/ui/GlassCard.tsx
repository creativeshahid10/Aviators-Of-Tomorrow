import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type GlowTone = 'none' | 'cyan' | 'gold' | 'emerald'
type SurfaceVariant = 'dark' | 'light'

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  interactive?: boolean
  glow?: GlowTone
  variant?: SurfaceVariant
}

const DARK_GLOW: Record<GlowTone, string> = {
  none: '',
  cyan: 'hover:border-cyan-400/60 hover:shadow-cyan-glow',
  gold: 'hover:border-amber-400/60 hover:shadow-gold-glow',
  emerald: 'hover:border-emerald-400/60',
}

const LIGHT_GLOW: Record<GlowTone, string> = {
  none: '',
  cyan: 'hover:border-sky-500/40 hover:shadow-md',
  gold: 'hover:border-amber-500/50 hover:shadow-md',
  emerald: 'hover:border-emerald-500/40 hover:shadow-md',
}

/**
 * Dual-surface card supporting both PixelSquad-inspired border-first light cards
 * and Cockpit Navy glassmorphic dark showcase blocks.
 */
export function GlassCard({
  children,
  className,
  interactive = false,
  glow = 'cyan',
  variant = 'dark',
  ...props
}: GlassCardProps) {
  const surfaceClasses =
    variant === 'light'
      ? 'rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm transition-all duration-300'
      : 'rounded-2xl border border-slate-700/50 bg-slate-900/60 p-6 text-white shadow-2xl backdrop-blur-xl transition-all duration-300'

  return (
    <div
      className={cn(
        surfaceClasses,
        interactive && 'hover:-translate-y-1',
        interactive && (variant === 'light' ? LIGHT_GLOW[glow] : DARK_GLOW[glow]),
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
