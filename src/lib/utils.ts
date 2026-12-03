import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Merge Tailwind CSS class names safely without utility conflicts. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

/**
 * Normalize an Indian mobile number into strict E.164 format (+91XXXXXXXXXX).
 * Returns null if the number does not contain a valid 10-digit Indian mobile number.
 */
export function sanitizeIndianPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '')
  let tenDigits = ''

  if (digits.length === 10) {
    tenDigits = digits
  } else if (digits.length === 11 && digits.startsWith('0')) {
    tenDigits = digits.slice(1)
  } else if (digits.length === 12 && digits.startsWith('91')) {
    tenDigits = digits.slice(2)
  } else {
    return null
  }

  if (!/^[6-9]\d{9}$/.test(tenDigits)) {
    return null
  }

  return `+91${tenDigits}`
}

/** Format Indian Rupee values cleanly with Lakh/Crore grouping. */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

/** Build a direct WhatsApp chat URL with prefilled inquiry text. */
export function buildWhatsAppLink(phoneWithPlus: string, message: string): string {
  const numericPhone = phoneWithPlus.replace(/\D/g, '')
  return `https://wa.me/${numericPhone}?text=${encodeURIComponent(message)}`
}
