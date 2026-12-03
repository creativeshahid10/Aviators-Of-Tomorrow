import { forwardRef, useId, type InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface FlatInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  hint?: string
  error?: string
  surface?: 'dark' | 'light'
}

/**
 * Clean Flat UI input field supporting light & dark surfaces with >= 48px touch height,
 * WCAG AAA contrast, and sharp cyan focus rings.
 */
export const FlatInput = forwardRef<HTMLInputElement, FlatInputProps>(function FlatInput(
  { label, hint, error, id, className, surface = 'dark', ...props },
  ref
) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`

  const isLight = surface === 'light'

  return (
    <div className="w-full space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          className={cn(
            'block text-sm font-semibold',
            isLight ? 'text-slate-900' : 'text-slate-100'
          )}
        >
          {label}
        </label>
      ) : null}

      <input
        ref={ref}
        id={inputId}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error || hint ? messageId : undefined}
        className={cn(
          'min-h-[48px] w-full rounded-xl border px-4 py-3 text-base transition-all duration-200 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:cursor-not-allowed disabled:opacity-60',
          isLight
            ? 'border-slate-300 bg-white text-slate-900 placeholder-slate-500'
            : 'border-slate-600 bg-slate-900/90 text-white placeholder-slate-300',
          error && 'border-rose-500 focus:ring-rose-500',
          className
        )}
        {...props}
      />

      {error ? (
        <p
          id={messageId}
          role="alert"
          className={cn('text-xs font-semibold', isLight ? 'text-rose-700' : 'text-rose-300')}
        >
          {error}
        </p>
      ) : hint ? (
        <p id={messageId} className={cn('text-xs', isLight ? 'text-slate-600' : 'text-slate-300')}>
          {hint}
        </p>
      ) : null}
    </div>
  )
})
