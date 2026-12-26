/* The favicon, drawn from the design tokens so it recolours with the brand. Prerendered at build. */
import { color } from "@/lib/tokens";

export const dynamic = "force-static";

export function GET() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="${color.inverse}"/><path d="M19 18h26l9 12-22 22-22-22z" fill="${color.accent}"/><path d="M10 30h44M26 18l-4 12 10 22M38 18l4 12-10 22" fill="none" stroke="${color.inverse}" stroke-width="2.4" stroke-linejoin="round"/></svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
}
