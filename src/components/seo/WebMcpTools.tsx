'use client'

import { useEffect } from 'react'

type ModelContextNavigator = Navigator & {
  modelContext?: {
    registerTool?: (tool: {
      name: string
      description: string
      inputSchema: Record<string, unknown>
      execute: (input: Record<string, unknown>) => Promise<unknown>
    }) => void
  }
}

/** Registers lightweight WebMCP discovery tools when browser agents expose navigator.modelContext. */
export function WebMcpTools() {
  useEffect(() => {
    const nav = navigator as ModelContextNavigator
    if (!nav?.modelContext?.registerTool) return

    try {
      nav.modelContext.registerTool({
        name: 'get_pilot_programs',
        description:
          'Returns Aviators Of Tomorrow DGCA CPL Ground School, ATPL, Airline Prep, and scholarship summary.',
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        execute: async () => ({
          institution: 'Aviators Of Tomorrow Pvt. Ltd.',
          location: 'D-406, Ramphal Chowk, Sector 7 Dwarka, New Delhi 110077',
          phone: '+91 93106 70588',
          baseFeeInr: 290000,
          scholarshipRangeInr: '40000-70000',
          programsUrl: 'https://aviatorsoftomorrow.com/programs',
        }),
      })
    } catch {
      // Ignore duplicate registration across client-side navigations.
    }
  }, [])

  return null
}
