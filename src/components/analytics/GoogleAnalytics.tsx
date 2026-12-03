import Script from 'next/script'

function resolveValidGaId(): string | null {
  const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim()
  if (!gaId || gaId.includes('XXXX') || gaId.includes('your-ga-id') || !/^G-[A-Z0-9]+$/i.test(gaId)) {
    return null
  }
  return gaId
}

/** Optional Google Analytics 4 loader: inactive with zero cookies until valid NEXT_PUBLIC_GA_ID is set. */
export function GoogleAnalytics() {
  const measurementId = resolveValidGaId()
  if (!measurementId) return null

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`}
        strategy="afterInteractive"
      />
      <Script id="aot-ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${measurementId}',{anonymize_ip:true});`}
      </Script>
    </>
  )
}
