// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://squizo117.github.io',
  base: '/diconsa-iquinuapa-landing',
  vite: {
    plugins: [tailwindcss()]
  }
});