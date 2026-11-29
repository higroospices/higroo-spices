import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const siteRoot = path.resolve("artifacts/higroo-spices/dist/public");
const appShell = await readFile(path.join(siteRoot, "index.html"), "utf8");

const pages = [
  {
    route: "retail",
    title: "Shop Kerala Green Cardamom & Malabar Black Pepper | Higroo Spices",
    description:
      "Shop premium Kerala green cardamom and Malabar black pepper in 100g to 1kg packs from Higroo Spices. Explore product details and order options.",
  },
  {
    route: "wholesale",
    title: "Wholesale Kerala Spices | Higroo Spices",
    description:
      "Source premium Kerala green cardamom and Malabar black pepper for your business. Contact Higroo Spices for bulk and wholesale enquiries.",
  },
  {
    route: "our-story",
    title: "Our Story | Higroo Spices, Sourced in Kerala",
    description:
      "Learn how Higroo Spices sources green cardamom from Kerala's Western Ghats and black pepper from the Malabar Coast.",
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
  const matcher = new RegExp(
    "<meta\\s+" + attribute + "=[\"']" + key + "[\"']\\s+content=[\"'][^\"']*[\"']\\s*\\/?\\s*>",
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
