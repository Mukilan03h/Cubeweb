import data from "@/content/pages.json";

export type DocEntry = {
  kind: "service" | "product" | "industry" | "solution";
  eyebrow: string;
  title: string;
  subtitle: string;
  hero: string | null;
  body: string;
};

const pages = data as Record<string, DocEntry>;

export function getPage(route: string): DocEntry | undefined {
  return pages[route];
}

export function routesFor(prefix: string): string[] {
  return Object.keys(pages)
    .filter((k) => k.startsWith(prefix + "/"))
    .map((k) => k.slice(prefix.length + 1));
}
