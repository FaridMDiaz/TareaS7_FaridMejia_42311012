export default defineNuxtConfig({
  nitro: {
    compatibilityDate: '2026-03-08',
  },

  modules: ['vuetify-nuxt-module'],
  css: ['@mdi/font/css/materialdesignicons.min.css'],

  routeRules: {
    '/dashboard/**': { ssr: false }
  }
})