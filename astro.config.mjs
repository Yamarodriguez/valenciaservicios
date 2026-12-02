import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.valenciaservicios.com',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
