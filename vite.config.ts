import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import fs from "node:fs";
import { launchPages } from "./src/content/launch";
import { ABOUT_SEO } from "./src/content/aboutSeo";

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

// The About page's canonical address, link preview (Open Graph) and
// structured data (JSON-LD), written into its built HTML from
// src/content/aboutSeo.ts. The title and description are read from
// about/index.html itself, so they are written once.
//
// A canonical address must be the live site's own. The Vercel project's
// production address is a *.vercel.app name until a domain is attached, so
// it is not used here: the canonical, og:url, og:image and the JSON-LD are
// written only once SITE_URL is set to the production address (or the
// project has its own domain). Until then the page gets the Open Graph
// tags that need no address, and the build says what is missing.
const canonicalBase = process.env.SITE_URL || !/\.vercel\.app$/.test(siteUrl) ? siteUrl : "";

/** Stops the build when a fact in aboutSeo.ts differs from its owner. */
const sameAsOwner = (file: string, text: string, what: string) => {
  const owner = fs.readFileSync(path.resolve(__dirname, file), "utf8");
  if (!owner.includes(text)) {
    throw new Error(
      `About page structured data: ${what} ("${text}") is not in ${file}. ` +
        `Bring src/content/aboutSeo.ts in step with ${file}.`,
    );
  }
};

const aboutSeo = () => ({
  name: "komo-about-seo",
  apply: "build" as const,
  transformIndexHtml(html: string, ctx: { filename: string }) {
    const file = path.relative(__dirname, ctx.filename).split(path.sep).join("/");
    if (offline || `/${file.replace(/index\.html$/, "")}` !== ABOUT_SEO.path) return html;

    const decode = (text: string) =>
      text
        .replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"')
        .replace(/\s+/g, " ")
        .trim();
    const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "");
    const description = decode(
      html.match(/<meta\s+name="description"\s+content="([\s\S]*?)"\s*\/>/)?.[1] ?? "",
    );
    if (!title || !description) {
      throw new Error("About page: about/index.html needs its <title> and meta description.");
    }

    const meta = (attrs: Record<string, string>) => ({
      tag: "meta",
      attrs,
      injectTo: "head" as const,
    });
    const tags: {
      tag: string;
      attrs: Record<string, string>;
      children?: string;
      injectTo: "head";
    }[] = [
      meta({ property: "og:type", content: "website" }),
      meta({ property: "og:site_name", content: ABOUT_SEO.siteName }),
      meta({ property: "og:locale", content: ABOUT_SEO.locale }),
      meta({ property: "og:title", content: title }),
      meta({ property: "og:description", content: description }),
      meta({ name: "twitter:card", content: "summary_large_image" }),
    ];

    if (!canonicalBase) {
      console.warn(
        "\nAbout page: canonical, og:url, og:image and structured data not written: " +
          "set SITE_URL to the site\u2019s production address.",
      );
      return { html, tags };
    }

    const { organization, outlets, shareImage } = ABOUT_SEO;
    sameAsOwner("src/content/footer.ts", organization.slogan, "the brand line");
    const openOutlets = outlets.filter((outlet) => pagePaths.has(outlet.path));
    for (const outlet of openOutlets) {
      sameAsOwner(
        "src/content/outlets.ts",
        `${outlet.streetAddress}, Singapore ${outlet.postalCode}.`,
        `${outlet.name}\u2019s address`,
      );
      if (outlet.telephone) {
        sameAsOwner(
          "src/content/contact.ts",
          `"${outlet.telephone.replace(/^\+/, "")}"`,
          `${outlet.name}\u2019s telephone`,
        );
      }
    }

    const url = `${canonicalBase}${ABOUT_SEO.path}`;
    const image = `${canonicalBase}${shareImage.path}`;
    const organizationId = `${canonicalBase}/#organization`;
    const graph = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": organizationId,
          name: organization.name,
          alternateName: organization.alternateName,
          url: `${canonicalBase}/`,
          description: organization.description,
          slogan: organization.slogan,
          logo: {
            "@type": "ImageObject",
            url: `${canonicalBase}${organization.logo.path}`,
            width: organization.logo.width,
            height: organization.logo.height,
          },
          areaServed: { "@type": "Country", name: "Singapore" },
        },
        {
          "@type": "AboutPage",
          "@id": `${url}#webpage`,
          url,
          name: title,
          description,
          inLanguage: ABOUT_SEO.language,
          about: { "@id": organizationId },
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: image,
            width: shareImage.width,
            height: shareImage.height,
          },
        },
        ...openOutlets.map((outlet) => ({
          "@type": "HealthAndBeautyBusiness",
          "@id": `${canonicalBase}${outlet.path}#business`,
          name: outlet.name,
          url: `${canonicalBase}${outlet.path}`,
          image: `${canonicalBase}${outlet.image}`,
          ...(outlet.telephone ? { telephone: outlet.telephone } : {}),
          address: {
            "@type": "PostalAddress",
            streetAddress: outlet.streetAddress,
            addressLocality: "Singapore",
            postalCode: outlet.postalCode,
            addressCountry: "SG",
          },
          hasMap: outlet.map,
          parentOrganization: { "@id": organizationId },
        })),
      ],
    };

    tags.push(
      { tag: "link", attrs: { rel: "canonical", href: url }, injectTo: "head" },
      meta({ property: "og:url", content: url }),
      meta({ property: "og:image", content: image }),
      meta({ property: "og:image:width", content: String(shareImage.width) }),
      meta({ property: "og:image:height", content: String(shareImage.height) }),
      meta({ property: "og:image:alt", content: shareImage.alt }),
      {
        tag: "script",
        attrs: { type: "application/ld+json" },
        // "<" escaped, so no text here can close the script element.
        children: JSON.stringify(graph).replace(/</g, "\\u003c"),
        injectTo: "head",
      },
    );
    return { html, tags };
  },
});

// Vite config — https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), sitemap(), alternates(), aboutSeo()],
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
