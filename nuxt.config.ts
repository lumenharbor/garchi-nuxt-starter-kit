import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  // Set these in .env as NUXT_GARCHI_API_KEY and so on, not here, so they stay out of git.
  runtimeConfig: {
    GARCHI_API_URL: "https://garchi.co.uk/api/v2",
    GARCHI_API_KEY: "",
    GARCHI_PREVIEW_TOKEN: "",
    GARCHI_SPACE_UID: "",
  },
  css: ["~/assets/css/main.css"],

  vite: {
    plugins: [tailwindcss()],
  },
  components: {
    dirs: [
      {
        path: "~/components/garchi",
        global: true,
      },
      "~/components",
    ],
  },
  experimental: {
    componentIslands: true,
  },
});
