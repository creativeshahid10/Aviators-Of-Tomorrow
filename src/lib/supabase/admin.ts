import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import type { Database } from '@/types/aviation'

/**
 * Stateless server-only Supabase client for public API inserts or admin webhooks.
 * Never import this file from any 'use client' module.
 */
export function createStatelessServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY &&
    !process.env.SUPABASE_SERVICE_ROLE_KEY.includes('your-supabase-service-role-key')
      ? process.env.SUPABASE_SERVICE_ROLE_KEY
      : process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (
    !url ||
    !key ||
    url.includes('your-project-ref') ||
    key.includes('your-supabase-anon-key')
  ) {
    return null
  }

  return createSupabaseClient<Database>(url, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  })
}
