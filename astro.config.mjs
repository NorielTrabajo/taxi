import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en', 'fr', 'ru'],
    routing: {
      prefixDefaultLocale: false
    }
  },
  site: 'https://taxivaradero.com', // Cambia por tu dominio real
  build: {
    inlineStylesheets: 'auto'
  },
  compressHTML: true
});