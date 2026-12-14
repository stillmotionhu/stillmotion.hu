// https://nuxt.com/docs/api/configuration/nuxt-config
const TITLE: string = "stillmotion – Brand-, portré- és rendezvényfotózás";
const DESCRIPTION: string =
  "Brand, portré és rendezvény fotózás az ország egész területén.";
const KEYWORDS: string =
  "brand, portré, rendezvény, gastro, gasztró, fotó, videó, film, tartalomgyártás";
const THUMBNAIL: string = "";

export default defineNuxtConfig({
  modules: ["@nuxt/fonts", "@nuxt/eslint"],
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  ssr: false,
  typescript: {
    typeCheck: true,
  },
  fonts: {
    families: [
      {
        name: "Jost",
        weights: ["400 700"],
        provider: "google",
        global: true,
      },
      {
        name: "Playfair Display",
        weights: ["400 700"],
        provider: "google",
        global: true,
      },
    ],
  },
  css: [
    "~/assets/css/normalize.css",
    "~/assets/css/variables.css",
    "~/assets/css/main.css",
  ],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: "@use '~/assets/css/_breakpoints.scss' as *;",
        },
      },
    },
  },
  app: {
    rootAttrs: {
      id: "stillmotionAppRoot",
      class: "app__wrapper",
    },
    head: {
      title: TITLE,
      htmlAttrs: {
        lang: "hu",
      },
      viewport:
        "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no",
      meta: [
        {
          name: "description",
          content: DESCRIPTION,
        },
        {
          name: "keywords",
          content: KEYWORDS,
        },
        {
          property: "og:title",
          content: TITLE,
        },
        {
          property: "og:description",
          content: DESCRIPTION,
        },
        {
          property: "og:image",
          content: THUMBNAIL,
        },
        {
          property: "og:type",
          content: "website",
        },
        {
          name: "twitter:card",
          content: "summary_large_image",
        },
        {
          name: "twitter:title",
          content: TITLE,
        },
        {
          name: "twitter:description",
          content: DESCRIPTION,
        },
        {
          name: "twitter:image",
          content: THUMBNAIL,
        },
        {
          name: "robots",
          content: "index, follow",
        },
      ],
    },
  },
});
