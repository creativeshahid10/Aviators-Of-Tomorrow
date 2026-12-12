const WINDOW_MS = 60_000
const MAX_REQUESTS_PER_WINDOW = 15
const hits = new Map<string, { count: number; resetAt: number }>()

/**
 * Lightweight in-memory per-IP rate limiter for public API endpoints.
 * Returns `true` if the request is allowed, `false` if rate-limited.
 */
export function checkRateLimit(req: Request, keyPrefix: string): boolean {
  const now = Date.now()
  if (hits.size > 500) {
    for (const [k, v] of hits.entries()) {
      if (v.resetAt <= now) hits.delete(k)
    }
  }

  const forwarded = req.headers.get('x-forwarded-for')
  const ip = forwarded ? forwarded.split(',')[0].trim() : 'local'
  const key = `${keyPrefix}:${ip}`
  const existing = hits.get(key)

  if (!existing || existing.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS })
    return true
  }

  if (existing.count >= MAX_REQUESTS_PER_WINDOW) {
    return false
  }

  existing.count += 1
  return true
}
