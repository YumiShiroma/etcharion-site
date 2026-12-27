import type { APIRoute } from "astro";

const site = "https://etcharion.tech";
const routes = ["", "download/", "docs/", "legal/", "support/"];

export const GET: APIRoute = () => {
  const urls = routes.flatMap((route) =>
    (["en", "ru"] as const).map((lang) => {
      const loc = lang === "en" ? `${site}/${route}` : `${site}/ru/${route}`;
      const altEn = `${site}/${route}`;
      const altRu = `${site}/ru/${route}`;
      const priority = route === "" ? "1.0" : "0.7";
      return [
        "  <url>",
        `    <loc>${loc}</loc>`,
        `    <xhtml:link rel="alternate" hreflang="en" href="${altEn}"/>`,
        `    <xhtml:link rel="alternate" hreflang="ru" href="${altRu}"/>`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${altEn}"/>`,
        `    <priority>${priority}</priority>`,
        "  </url>",
      ].join("\n");
    }),
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
