import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import fs from "node:fs";
import { launchPages } from "./src/content/launch";

// The offline export (`pnpm export:offline`) builds the homepage alone, so
// its script comes out as one file that can be inlined into one .html.
const offline = process.env.KOMO_OFFLINE === "true";

// Launch visibility (src/content/launch.ts): a public build holds only the
// pages open in the current launch phase. `pnpm build:all` (or the dev
// server) has every built page, for private review.
const showAll = process.env.VITE_SHOW_ALL_PAGES === "true";
const pages = launchPages(showAll);

// sitemap.xml for a public build: the public pages only. The site's address
// comes from SITE_URL, or from Vercel's production domain. Without either
// (a local build) no sitemap is written; a private build never has one.
const siteUrl = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "")
).replace(/\/$/, "");

const sitemap = () => ({
  name: "komo-sitemap",
  apply: "build" as const,
  closeBundle() {
    if (offline || showAll) return;
    if (!siteUrl) {
      console.warn("\nsitemap.xml not written: set SITE_URL to the site\u2019s address.");
      return;
    }
    const urls = pages.map((page) => `  <url><loc>${siteUrl}${page.path}</loc></url>`).join("\n");
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
    const out = path.resolve(__dirname, "dist");
    if (fs.existsSync(out)) fs.writeFileSync(path.join(out, "sitemap.xml"), xml);
  },
});

// The Chinese site (src/content/i18n.ts): each page with a twin under /zh/
// tells search engines about the other language (hreflang). Written into
// the built HTML only when the site's address is known (as the sitemap).
const pagePaths = new Set(pages.map((page) => page.path));
const alternates = () => ({
  name: "komo-hreflang",
  apply: "build" as const,
  transformIndexHtml(html: string, ctx: { filename: string }) {
    if (!siteUrl || offline) return html;
    const file = path.relative(__dirname, ctx.filename).split(path.sep).join("/");
    const here = `/${file.replace(/index\.html$/, "")}`;
    const en = here.startsWith("/zh/") ? here.slice(3) : here;
    const zh = `/zh${en}`;
    if (!pagePaths.has(en) || !pagePaths.has(zh)) return html;
    const links = [
      `<link rel="alternate" hreflang="en" href="${siteUrl}${en}" />`,
      `<link rel="alternate" hreflang="zh-Hans" href="${siteUrl}${zh}" />`,
      `<link rel="alternate" hreflang="x-default" href="${siteUrl}${en}" />`,
    ].join("\n    ");
    return html.replace("</head>", `    ${links}\n  </head>`);
  },
});

// Vite config — https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), sitemap(), alternates()],
  // One HTML file per page and no fallback to the homepage: an address
  // with no page answers 404 here, as it does on the live site.
  appType: "mpa",
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // One HTML entry per page (the homepage, then each further page in its
  // own folder, so /locations/ is served as locations/index.html). The
  // list of pages, and which of them are public, is src/content/launch.ts.
  // The policy drafts (privacy/, website-terms/, booking-terms/) are never
  // build inputs: the dev server alone serves them.
  build: {
    rollupOptions: {
      input: offline
        ? { main: path.resolve(__dirname, "index.html") }
        : Object.fromEntries(pages.map((page) => [page.key, path.resolve(__dirname, page.entry!)])),
    },
  },
  // Listens on the local network too, as before, so phones on the same
  // Wi-Fi can open the dev server.
  server: {
    host: true,
    port: parseInt(process.env.PORT || "8443"),
    strictPort: true,
  },
  preview: {
    host: true,
    port: parseInt(process.env.PORT || "8443"),
  },
});
