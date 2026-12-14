// https://nuxt.com/docs/api/configuration/nuxt-config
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
      viewport:
        "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no",
    },
  },
});
