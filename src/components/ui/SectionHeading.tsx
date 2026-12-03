import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  as?: 'h1' | 'h2' | 'h3'
  tone?: 'light' | 'dark'
  children?: ReactNode
  className?: string
}

/** Standardized AEO-friendly section heading supporting light canvas and dark cockpit sections. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as = 'h2',
  tone = 'dark',
  children,
  className,
}: SectionHeadingProps) {
  const HeadingTag = as
  const isLight = tone === 'light'

  return (
    <div
      className={cn(
        'space-y-3',
        align === 'center' && 'mx-auto max-w-3xl text-center',
        className
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            'inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider',
            isLight
              ? 'border-sky-200 bg-sky-50 text-sky-800'
              : 'border-sky-400/40 bg-sky-500/15 text-sky-300'
          )}
        >
          {eyebrow}
        </p>
      ) : null}

      <HeadingTag
        className={cn(
          'text-2xl font-extrabold tracking-tight sm:text-4xl',
          isLight ? 'text-cockpit-navy' : 'text-white'
        )}
      >
        {title}
      </HeadingTag>

      {description ? (
        <p
          className={cn(
            'max-w-3xl text-base leading-relaxed sm:text-lg',
            align === 'center' && 'mx-auto',
            isLight ? 'text-slate-700' : 'text-slate-200'
          )}
        >
          {description}
        </p>
      ) : null}

      {children}
    </div>
  )
}
