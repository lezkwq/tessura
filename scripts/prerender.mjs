import { build, loadEnv } from "vite";
import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
const base = process.cwd(),
  env = loadEnv("production", base, "VITE_"),
  published = env.VITE_PUBLIC_SITE === "true";
await build({
  build: {
    ssr: "src/entry-server.tsx",
    outDir: "work/ssr",
    emptyOutDir: true,
    minify: false,
  },
  logLevel: "warn",
});
const { render, metadata } = await import(
  pathToFileURL(path.join(base, "work/ssr/entry-server.js"))
);
const template = await fs.readFile("dist/index.html", "utf8");
const { site, plans } = metadata;
const schema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Leandro Rosa",
  brand: { "@type": "Brand", name: "Tessura" },
  url: site.canonical + "/",
  telephone: "+" + site.destination,
  description: site.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gaspar",
    addressRegion: "SC",
    addressCountry: "BR",
  },
  areaServed: { "@type": "Country", name: "Brasil" },
  sameAs: [site.instagram, site.linkedin],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Sites da Tessura",
    itemListElement: plans.map((p, i) => ({
      "@type": "Offer",
      name: p.name + (i === 2 ? " a partir de" : ""),
      price: Number(p.price.replace(".", "")),
      priceCurrency: "BRL",
      itemOffered: { "@type": "Service", name: p.name },
    })),
  },
};
for (const [route, title, description] of [
  ["/", site.title, site.description],
  [
    "/privacidade/",
    "Privacidade | Leandro, da Tessura",
    "Como o formulário e os dados de navegação são tratados no site da Tessura.",
  ],
  [
    "/cookies/",
    "Cookies | Leandro, da Tessura",
    "Entenda os cookies e escolha se deseja permitir a medição de visitas e cliques.",
  ],
  [
    "/404/",
    "Página não encontrada | Tessura",
    "Volte à página principal ou fale com Leandro, da Tessura.",
  ],
]) {
  let html = template
    .replace("<!--app-html-->", render(route))
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(
      "<!--structured-data-->",
      route === "/"
        ? `<script type="application/ld+json">${JSON.stringify(schema)}</script>`
        : "",
    );
  const url = "https://www.tessura.com.br" + route;
  html = html
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]+/, `$1${url}`)
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]+/, `$1${url}`)
    .replace(
      /(<meta\s+(?:property="og:title"|name="twitter:title")\s+content=")[^"]+/g,
      `$1${title}`,
    );
  if (description)
    html = html.replace(
      /(<meta\s+(?:name="description"|property="og:description"|name="twitter:description")\s+content=")[^"]+/g,
      `$1${description}`,
    );
  if (published && route != "/404/")
    html = html.replace(
      'content="noindex, nofollow"',
      'content="index, follow"',
    );
  const target =
    route === "/"
      ? "dist/index.html"
      : route === "/404/"
        ? "dist/404.html"
        : `dist${route}index.html`;
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, html);
}
await fs.writeFile(
  "dist/robots.txt",
  published
    ? "User-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: GPTBot\nDisallow: /\n\nSitemap: https://www.tessura.com.br/sitemap.xml\n"
    : "User-agent: *\nDisallow: /\n\nUser-agent: OAI-SearchBot\nDisallow: /\n\nUser-agent: GPTBot\nDisallow: /\n",
);
await fs.writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${["/", "/privacidade/", "/cookies/"].map((r) => `<url><loc>https://www.tessura.com.br${r}</loc></url>`).join("")}</urlset>`,
);
console.log(
  `Pré-renderizadas: início, privacidade, cookies e 404. Indexação: ${published ? "ativada" : "bloqueada na prévia"}.`,
);
