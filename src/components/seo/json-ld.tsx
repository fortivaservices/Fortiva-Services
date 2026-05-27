interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Structured data script. Uses suppressHydrationWarning because React 19
 * strips non-JavaScript script types on the client, which would otherwise
 * mismatch the server-rendered type="application/ld+json".
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
      suppressHydrationWarning
    />
  );
}
