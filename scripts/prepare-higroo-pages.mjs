import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const siteRoot = path.resolve("artifacts/higroo-spices/dist/public");
const appShell = await readFile(path.join(siteRoot, "index.html"), "utf8");

const pages = [
  {
    route: "retail",
    title: "Shop Kerala Green Cardamom & Malabar Black Pepper | Higroo Spices",
    description:
      "Shop green cardamom and Malabar black pepper from Higroo Spices, Kerala. Browse retail packs and prices, or ask us about our cardamom tea blend.",
    fallback: "Shop green cardamom and Malabar black pepper retail packs from Higroo Spices, Kerala, India. Prices and pack sizes are listed on the page. Contact us through WhatsApp for cardamom tea blend availability.",
  },
  {
    route: "wholesale",
    title: "Wholesale Kerala Spices | Higroo Spices",
    description:
      "Higroo Spices supplies green cardamom and Malabar black pepper to wholesale and export buyers. Share product, quantity and destination for a quote.",
    fallback: "Higroo Spices supplies green cardamom and Malabar black pepper for wholesale and export. Send your product, quantity and destination to request a quote. Packaging begins after you approve the price; dispatch is arranged through VRL or our own delivery as suitable.",
  },
  {
    route: "our-story",
    title: "Our Story | Higroo Spices, Sourced in Kerala",
    description:
      "Learn about Higroo Spices, a Kerala-based seller of green cardamom, Malabar black pepper and cardamom tea for retail, wholesale and export.",
    fallback: "Higroo Spices is based in Kerala, India. Our range includes green cardamom and Malabar black pepper for retail, wholesale and export buyers, plus a cardamom tea blend for retail. We discuss product, quantity, price and destination with customers before preparing an order.",
  },
  {
    route: "orders",
    title: "Your Orders | Higroo Spices",
    description: "Review your Higroo Spices orders.",
    robots: "noindex, follow",
  },
  {
    route: "track",
    title: "Track Your Order | Higroo Spices",
    description: "Track an existing Higroo Spices order.",
    robots: "noindex, follow",
  },
];

function replaceMeta(html, attribute, key, content) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const matcher = new RegExp(
    "<meta\\s+" + attribute + "=[\"']" + escapedKey + "[\"']\\s+content=[\"'][^\"']*[\"']\\s*\\/?\\s*>",
    "i",
  );
  const tag = "<meta " + attribute + "=\"" + key + "\" content=\"" + content + "\" />";
  return matcher.test(html)
    ? html.replace(matcher, tag)
    : html.replace("</head>", "    " + tag + "\n  </head>");
}

function pageHtml(page) {
  const canonical = "https://higroospices.github.io/higroo-spices/" + page.route + "/";
  let html = appShell.replace(/<title>[^<]*<\/title>/i, "<title>" + page.title + "</title>");
  html = replaceMeta(html, "name", "description", page.description);
  html = replaceMeta(html, "name", "robots", page.robots ?? "index, follow");
  html = replaceMeta(html, "property", "og:title", page.title);
  html = replaceMeta(html, "property", "og:description", page.description);
  html = replaceMeta(html, "property", "og:url", canonical);
  html = replaceMeta(html, "name", "twitter:title", page.title);
  html = replaceMeta(html, "name", "twitter:description", page.description);
  if (page.fallback) {
    const safeFallback = page.fallback.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    html = html.replace("<div id=\"root\"></div>", "<div id=\"root\"></div>\n    <noscript><main><h1>" + page.title + "</h1><p>" + safeFallback + "</p><p><a href=\"https://wa.me/919562286869\">Contact Higroo Spices on WhatsApp</a></p></main></noscript>");
  }
  const canonicalTag = "    <link rel=\"canonical\" href=\"" + canonical + "\" />";
  if (/<link\s+rel=["']canonical["'][^>]*>/i.test(html)) {
    html = html.replace(/<link\s+rel=["']canonical["'][^>]*>/i, canonicalTag);
  } else {
    html = html.replace("</head>", canonicalTag + "\n  </head>");
  }
  return html;
}

await writeFile(path.join(siteRoot, "404.html"), appShell);

for (const page of pages) {
  const pageDir = path.join(siteRoot, page.route);
  await mkdir(pageDir, { recursive: true });
  await writeFile(path.join(pageDir, "index.html"), pageHtml(page));
}
