'use client'

import Link from 'next/link'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface BaseProps {
  children: ReactNode
  className?: string
  size?: 'md' | 'lg'
  fullWidth?: boolean
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never
  }

type LinkProps = BaseProps & {
  href: string
  target?: string
  rel?: string
  onClick?: () => void
}

export type GoldCtaButtonProps = ButtonProps | LinkProps

const SIZE_CLASSES = {
  md: 'min-h-[48px] px-5 py-3 text-sm',
  lg: 'min-h-[48px] px-7 py-3.5 text-base',
} as const

/**
 * High-intent Captain Gold CTA button with light-sweep shimmer and
 * WCAG AAA dark text contrast on gold gradient.
 */
export function GoldCtaButton(props: GoldCtaButtonProps) {
  const { children, className, size = 'md', fullWidth = false } = props

  const sharedClasses = cn(
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-aviation-gold via-aviation-gold-bright to-aviation-gold-deep font-bold text-slate-950 shadow-lg shadow-aviation-gold/25 transition-all duration-300 hover:scale-[1.02] hover:shadow-aviation-gold/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-aviation-gold/70 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60',
    SIZE_CLASSES[size],
    fullWidth && 'w-full',
    className
  )

  const content = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full motion-reduce:hidden"
      />
    </>
  )

  if ('href' in props && typeof props.href === 'string') {
    const { href, target, rel, onClick } = props
    return (
      <Link href={href} target={target} rel={rel} onClick={onClick} className={sharedClasses}>
        {content}
      </Link>
    )
  }

  const buttonProps = { ...(props as ButtonProps) }
  delete buttonProps.children
  delete buttonProps.className
  delete buttonProps.size
  delete buttonProps.fullWidth
  const { type = 'button', ...restButtonProps } = buttonProps

  return (
    <button type={type} className={sharedClasses} {...restButtonProps}>
      {content}
    </button>
  )
}
