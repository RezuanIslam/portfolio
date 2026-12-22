import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://rezuanislam.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
});
