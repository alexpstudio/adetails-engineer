import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  output: 'static',
  site: process.env.PUBLIC_SITE_URL || 'https://www.adetailsengineer.com.br',
  integrations: [react()],
  build: {
    inlineStylesheets: 'auto',
  },
});
