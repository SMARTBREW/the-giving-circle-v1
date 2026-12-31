"use client";

/**
 * JSON-LD in the initial HTML so crawlers see it without running JavaScript.
 * Client wrapper: Next.js would otherwise copy a server-rendered script into
 * the RSC flight payload, and schema validators would count every type twice.
 */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
