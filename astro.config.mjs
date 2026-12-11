import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://unitedstatespestservice.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
