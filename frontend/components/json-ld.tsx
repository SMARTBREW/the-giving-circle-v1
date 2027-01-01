import JsonLdScript from "@/components/json-ld-script";

function encodeJsonLd(data: object): string {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return Buffer.from(json, "utf8").toString("base64");
}

function schemaId(json: string): string {
  let hash = 2166136261;
  for (let i = 0; i < json.length; i++) {
    hash ^= json.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `jsonld-${(hash >>> 0).toString(16)}`;
}

/**
 * JSON-LD in the initial HTML so crawlers see it without running JavaScript.
 * The schema is encoded before it reaches the client script. After export,
 * strip-schema-payload.py replaces that encoded copy in the RSC payload so
 * validators do not count every type twice.
 */
export default function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <JsonLdScript id={schemaId(json)} encoded={encodeJsonLd(data)} />;
}
