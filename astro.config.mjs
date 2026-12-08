import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://orechou.com',
  output: 'static',
  trailingSlash: 'always',
  image: { service: { entrypoint: 'astro/assets/services/sharp' } },
  // Keep even small font shards out of the shared CSS; browsers fetch only the
  // active language and Unicode ranges, rather than downloading unused fonts.
  vite: { build: { assetsInlineLimit: (file) => file.endsWith('.woff2') ? false : undefined } },
});
