"use client";

function decodeJsonLd(encoded: string | undefined): string | null {
  try {
    if (!encoded || encoded.startsWith("$")) return null;
    const binary = atob(encoded);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    const json = new TextDecoder().decode(bytes);
    JSON.parse(json);
    return json;
  } catch {
    return null;
  }
}

function readExportedJsonLd(id: string): string | null {
  if (typeof document === "undefined") return null;
  const node = document.getElementById(id);
  const text = node?.textContent?.trim();
  return text ? text : null;
}

/** Renders one JSON-LD script. The encoded prop keeps schema out of the RSC payload. */
export default function JsonLdScript({
  id,
  encoded,
}: {
  id: string;
  encoded?: string;
}) {
  // After the payload copy is replaced, hydrate from the script already in the HTML.
  const json = decodeJsonLd(encoded) ?? readExportedJsonLd(id) ?? "";
  return (
    <script
      id={id}
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
