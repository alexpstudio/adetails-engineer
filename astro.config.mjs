import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { AstroPWAIntegration as AstroPWA } from '@vite-pwa/astro';

export default defineConfig({
  output: 'static',
  site: process.env.PUBLIC_SITE_URL || 'https://www.adetailsengineer.com.br',
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.endsWith('/obrigado/') && !page.endsWith('/offline/'),
    }),
    AstroPWA({
      registerType: 'prompt',
      includeAssets: ['favicon-32.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png'],
      manifest: {
        name: 'ADETAILS ENGINEER',
        short_name: 'ADETAILS',
        description: 'Engenharia industrial, projetos mecânicos, desenho técnico 2D/3D e NR-12.',
        lang: 'pt-BR',
        start_url: '/?utm_source=pwa',
        display: 'standalone',
        theme_color: '#0B2545',
        background_color: '#091B33',
        icons: [
          {
            src: '/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: '/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
        shortcuts: [
          {
            name: 'Solicitar orçamento',
            short_name: 'Orçamento',
            url: '/contato/',
          },
        ],
      },
      workbox: {
        navigateFallback: '/offline/',
        globPatterns: ['**/*.{css,js,html,svg,png,webp,woff2}'],
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.startsWith('/api/'),
            handler: 'NetworkOnly',
          },
          {
            urlPattern: ({ request }) => request.mode === 'navigate',
            handler: 'NetworkFirst',
            options: {
              cacheName: 'pages-cache',
              networkTimeoutSeconds: 4,
            },
          },
          {
            urlPattern: ({ url }) =>
              url.pathname.startsWith('/_astro/') ||
              /\.(?:png|jpg|webp|svg|woff2)$/i.test(url.pathname),
            handler: 'CacheFirst',
            options: {
              cacheName: 'assets-cache',
              expiration: {
                maxEntries: 80,
                maxAgeSeconds: 30 * 24 * 60 * 60,
              },
            },
          },
        ],
      },
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
});
