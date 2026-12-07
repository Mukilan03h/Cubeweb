// Helpers for the new UI, which lives under /v2 so the original site stays as it is.

export const BASE = "/v2";

/** Map an internal site path to its /v2 equivalent. External links, assets and anchors pass through. */
export function to(href: string): string {
  if (!href.startsWith("/") || href.startsWith(BASE + "/") || href === BASE) return href;
  if (/^\/(img|images|brand|spline)\//.test(href)) return href;
  if (href === "/") return BASE;
  if (href.startsWith("/#")) return BASE + href.slice(1);
  return BASE + href;
}

/** Rewrite internal links inside rendered HTML (markdown bodies) to the /v2 pages. */
export function rewriteLinks(html: string): string {
  return html.replace(/href="(\/[^"]*)"/g, (_, h: string) => `href="${to(h)}"`);
}
