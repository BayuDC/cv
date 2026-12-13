import tailwindcss from '@tailwindcss/vite';

const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {};
const vercelSiteUrl = env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
  : env.VERCEL_URL
    ? `https://${env.VERCEL_URL}`
    : '';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxt/fonts', '@nuxt/eslint'],
  runtimeConfig: {
    public: {
      siteUrl: env.NUXT_PUBLIC_SITE_URL || vercelSiteUrl,
    },
  },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: {
    families: [
      {
        name: 'Inter Tight',
        weights: ['400 800'],
      },
      {
        name: 'Inter',
        weights: ['400 700'],
      },
      {
        name: 'JetBrains Mono',
        weights: ['400 600'],
      },
    ],
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
        'data-theme': 'dark-editorial',
      },
      title: 'Bayu Dwi Cahyono',
      meta: [
        { name: 'theme-color', content: '#0e0f12' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
    },
  },
  routeRules: {
    '/': { prerender: true },
  },
});
