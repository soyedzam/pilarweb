// @ts-check
import { defineConfig } from 'astro/config';

// PILAR Empresarial · build estático para Cloudflare Pages
// Designed by Soul Lens · Powered by Xplorers Startups
export default defineConfig({
  site: 'https://pilarempresarial.mx',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'directory' },
  compressHTML: true,
});
