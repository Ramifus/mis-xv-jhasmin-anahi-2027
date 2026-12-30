// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
// WhatsApp necesita la dirección completa de la miniatura. Vercel la da sola al publicar.
const dominio = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: dominio ? `https://${dominio}` : undefined,
  vite: {
    plugins: [tailwindcss()]
  }
});
