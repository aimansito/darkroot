import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'

// TODO: cambiar por el dominio real cuando se decida.
export const SITE_URL = 'https://darkroot.dev'

// https://astro.build
export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'never',
  build: { format: 'directory' },
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes('/app'),
    }),
  ],
  vite: {
    // El SPA original sigue usando su propio vite.config.js vía `npm run dev:spa`.
    ssr: { noExternal: ['clsx'] },
  },
})
