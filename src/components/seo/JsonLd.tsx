interface JsonLdProps {
  data: object | object[]
}

/** Renders structured Schema.org JSON-LD safely in Server Components. */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
