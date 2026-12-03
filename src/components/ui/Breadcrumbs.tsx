import { ChevronRight, Home } from 'lucide-react'
import Link from 'next/link'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildBreadcrumbSchema } from '@/lib/seo/schema'
import { cn } from '@/lib/utils'
import type { BreadcrumbItem } from '@/types/aviation'

interface BreadcrumbsProps {
  items: BreadcrumbItem[]
  className?: string
  includeSchema?: boolean
  tone?: 'dark' | 'light'
}

/** Accessible breadcrumb trail paired optionally with BreadcrumbList JSON-LD. */
export function Breadcrumbs({
  items,
  className,
  includeSchema = true,
  tone = 'light',
}: BreadcrumbsProps) {
  if (items.length === 0) return null
  const isLight = tone === 'light'

  return (
    <>
      {includeSchema ? <JsonLd data={buildBreadcrumbSchema(items)} /> : null}
      <nav aria-label="Breadcrumb" className={cn('hidden w-full overflow-x-auto md:block', className)}>
        <ol
          className={cn(
            'flex min-h-[48px] items-center gap-1.5 whitespace-nowrap text-sm',
            isLight ? 'text-slate-700' : 'text-slate-200'
          )}
        >
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1

            return (
              <li key={item.path} className="inline-flex items-center gap-1.5">
                {idx > 0 ? (
                  <ChevronRight
                    className={cn('h-4 w-4 shrink-0', isLight ? 'text-slate-500' : 'text-slate-300')}
                    aria-hidden="true"
                  />
                ) : null}

                {isLast ? (
                  <span
                    aria-current="page"
                    className={cn(
                      'px-1 py-2 font-bold',
                      isLight ? 'text-sky-800' : 'text-amber-300'
                    )}
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.path}
                    className={cn(
                      'inline-flex min-h-[48px] items-center gap-1.5 rounded-lg px-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500',
                      isLight
                        ? 'text-slate-700 hover:text-sky-800'
                        : 'text-slate-200 hover:text-sky-300'
                    )}
                  >
                    {idx === 0 ? <Home className="h-4 w-4 shrink-0" aria-hidden="true" /> : null}
                    <span>{item.name}</span>
                  </Link>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}
