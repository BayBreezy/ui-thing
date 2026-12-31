import * as SEO from "./app/utils/seo";
import { TYPESET_FONTS } from "./app/utils/typeset/fonts";

export default defineNuxtConfig({
  extends: ["@baybreezy/docd"],
  devtools: { enabled: true },
  nitro: {
    experimental: { asyncContext: true },
    prerender: {
      // Render the docs and changelog to HTML at build time by following their links. `PUBLIC_URL`
      // and `GA_ID` are therefore baked in when the app is built.
      crawlLinks: true,
      routes: ["/", "/changelog"],
      // These depend on the query string, the visitor or the request, so they stay server rendered.
      ignore: [
        "/api",
        "/mcp",
        "/block-renderer",
        "/typeset",
        "/preview",
        "/colors",
        // Demos on these pages show the current date, which prerendering would freeze.
        "/apex-charts/funnel",
        "/apex-charts/heatmap",
        "/apex-charts/slope",
        "/apex-charts/treemaps",
        "/components/datefield",
        "/components/datepicker",
        "/components/timeline",
        "/examples/cards",
        "/forms/form-builder",
        "/forms/veedatefield",
      ],
    },
  },
  experimental: {
    // Build the route table once instead of once per request. Nothing here calls
    // `router.addRoute()`; add routes with the `pages:extend` hook.
    staticRoutes: true,
    // `staticRoutes` turns this on, but the docs catch-all page matches every path, so it can't work.
    early404: false,
  },
  sourcemap: { server: false, client: false },
  modules: [
    "@yuta-inoue-ph/nuxt-vcalendar",
    "@vee-validate/nuxt",
    "@nuxt/eslint",
    "nuxt-swiper",
    "v-wave/nuxt",
  ],
  mcp: {
    name: "UI Thing MCP",
    version: "0.1.0",
  },
  gtag: {
    id: process.env.GA_ID,
  },

  css: [
    "~/assets/css/tippy.css",
    "~/assets/css/quill.css",
    "~/assets/css/full-calendar.css",
    "~/assets/css/tailwind.css",
  ],
  icon: {
    // Keep icons out of the entry JavaScript (about 360 KB with every scanned icon). They come from
    // the `@iconify-json/*` packages through the app's own icon endpoint.
    clientBundle: { scan: false },
    // Prerendering renders many pages at once, and the first read of a large icon set can take more
    // than the default 2 seconds. A timeout leaves the icon out of the HTML.
    fetchTimeout: 15000,
  },
  llms: {
    domain: process.env.PUBLIC_URL || "https://uithing.com",
    description: SEO.SITE_DESCRIPTION,
    title: SEO.SITE_TITLE,
    sections: [
      {
        title: "API Endpoints",
        description: "Documentation for all API endpoints",
        links: [
          {
            title: "Get Components",
            href: "/api/components",
            description:
              "Retrieve a list of UI components. A search query parameter can be provided to filter components by name, value, or docsPath.",
          },
          {
            title: "Get Component by Name",
            href: "/api/components/{name}",
            description:
              "Retrieve detailed information about a specific UI component by its name. The name parameter is required and should match the component's name or value. To get the list of available components, use the /api/components endpoint.",
          },
          {
            title: "Get Blocks",
            href: "/api/blocks",
            description:
              "Retrieve a list of UI blocks. A search query parameter can be provided to filter blocks by name, fileName, category, or path.",
          },
          {
            title: "Get Block by Name",
            href: "/api/blocks/{name}",
            description:
              "Retrieve detailed information about a specific UI block by its name. The name parameter is required and should match the block's name or fileName. To get the list of available blocks, use the /api/blocks endpoint.",
          },
          {
            title: "Get Block Categories",
            href: "/api/blocks/categories",
            description: "Retrieve a list of unique block categories available in the system.",
          },
          {
            title: "Get Blocks by Category",
            href: "/api/blocks/categories/{name}",
            description:
              "Retrieve a list of UI blocks that belong to a specific category. The name parameter is required and should match the desired block category. To get the list of available categories, use the /api/blocks/categories endpoint.",
          },
          {
            title: "Get Changelog Entries",
            href: "/api/changelog",
            description:
              "Retrieve changelog entries sorted by date (newest first). Supports search, category, tag, breaking, limit, and offset query parameters.",
          },
          {
            title: "Get Changelog Entry by Slug",
            href: "/api/changelog/{slug}",
            description: "Retrieve a single changelog entry by its slug.",
          },
          {
            title: "Get Changelog Categories",
            href: "/api/changelog/categories",
            description: "Retrieve the list of changelog categories with entry counts.",
          },
        ],
      },
    ],
    full: {
      title: "Complete Documentation for UI Thing",
      description: "The complete documentation including all content",
    },
  },
  content: {
    experimental: {
      sqliteConnector: "native",
    },
  },

  fonts: {
    // Typeset applies these through inline `font-family` styles at runtime, so
    // @nuxt/fonts' static CSS scan never sees them. `global: true` forces each
    // one into the global stylesheet regardless of detected usage, so every
    // option in the typeset font picker has @font-face rules available.
    families: TYPESET_FONTS.map((font) => ({ name: font.family, global: true })),
  },

  vcalendar: {
    calendarOptions: {
      masks: {
        weekdays: "WW",
      },
    },
  },

  app: {
    rootAttrs: {
      class: "bg-background",
    },
    head: {
      title: SEO.SITE_TITLE,
      titleTemplate: `%s | ${SEO.SITE_NAME}`,
    },
  },

  routeRules: {
    "/getting-started": { redirect: "/getting-started/introduction" },
    "/getting-started/changelog": { redirect: "/changelog" },
    "/magic/**": { redirect: "https://inspira-ui.com" },
    "/prose/**": { redirect: "https://docd.uithing.com/prose/callout" },
    "/goodies": { redirect: "/goodies/border-beam" },
    "/ai-elements": { redirect: "/ai-elements/overview" },
    "/examples": { redirect: "/examples/cards" },
    "/blocks": { redirect: "/blocks/app-empty-state" },
    "/block-renderer": { static: true },
  },

  site: {
    url: SEO.SITE_URL,
    name: SEO.SITE_NAME,
    description: SEO.SITE_DESCRIPTION,
    defaultLocale: SEO.SITE_LANG,
    identity: { type: "Person" },
    indexable: true,
    twitter: SEO.SITE_TWITTER_CREATOR,
  },
  compatibilityDate: "latest",
  $development: {
    vite: {
      optimizeDeps: {
        include: [
          "@baybreezy/file-extension-icon",
          "@iconify/utils",
          "@vueuse/integrations/useFuse.js",
          "lodash-es",
          "mermaid",
          "nuxt-studio > slugify", // CJS
          "swiper/element/bundle",
          "tailwind-variants",
          "vaul-vue",
        ],
      },
    },
  },
});
